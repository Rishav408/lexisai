import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '@lexisai/db';
import { authenticate } from '../middleware/authenticate';
import { tenantResolver } from '../middleware/tenantResolver';
import { strictRateLimiter } from '../middleware/rateLimiter';
import { ragStream } from '@lexisai/ai';
import { buildAssistantPrompt } from '@lexisai/ai';
import type { StreamChunk, Citation } from '@lexisai/types';

export const assistantRouter = Router();

const chatSchema = z.object({
  threadId: z.string().cuid(),
  message: z.string().min(1).max(32_000),
  model: z.string().optional().default('gpt-4o'),
  vaultId: z.string().cuid().optional(),
  useRag: z.boolean().optional().default(true),
});

/**
 * POST /api/assistant/chat
 *
 * Streams a chat completion using SSE.
 * Saves the full message + citations to DB after streaming completes.
 */
assistantRouter.post(
  '/chat',
  authenticate,
  tenantResolver,
  strictRateLimiter,
  async (req, res, next) => {
    try {
      const parsed = chatSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(422).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid request body', details: parsed.error.flatten() } });
        return;
      }

      const { threadId, message, model, vaultId, useRag } = parsed.data;
      const firmId = req.firm!.id;
      const userId = req.firm!.userId;

      // Verify thread belongs to this firm
      const thread = await prisma.thread.findFirst({
        where: { id: threadId, firmId },
      });

      if (!thread) {
        res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Thread not found' } });
        return;
      }

      // Save user message
      await prisma.message.create({
        data: { threadId, role: 'USER', content: message, citations: [] },
      });

      // Set SSE headers
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.setHeader('X-Accel-Buffering', 'no');
      res.flushHeaders();

      const sendChunk = (chunk: StreamChunk): void => {
        res.write(`data: ${JSON.stringify(chunk)}\n\n`);
      };

      let fullContent = '';
      let citations: Citation[] = [];

      const systemPrompt = buildAssistantPrompt();

      if (useRag && vaultId) {
        // RAG mode: retrieve context, stream response
        const { stream, citations: ragCitations } = await ragStream(
          message,
          firmId,
          systemPrompt,
          vaultId,
          model,
        );

        citations = ragCitations;

        // Send citations first
        sendChunk({ type: 'citation', citations });

        for await (const chunk of stream) {
          const token = chunk.choices[0]?.delta?.content ?? '';
          if (token) {
            fullContent += token;
            sendChunk({ type: 'token', content: token });
          }
        }
      } else {
        // Direct mode: no RAG
        const { openai } = await import('../lib/openai');

        const stream = await openai.chat.completions.create({
          model,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: message },
          ],
          stream: true,
          temperature: 0.2,
        });

        for await (const chunk of stream) {
          const token = chunk.choices[0]?.delta?.content ?? '';
          if (token) {
            fullContent += token;
            sendChunk({ type: 'token', content: token });
          }
        }
      }

      // Save assistant message
      const savedMessage = await prisma.message.create({
        data: {
          threadId,
          role: 'ASSISTANT',
          content: fullContent,
          citations: citations as unknown as Parameters<typeof prisma.message.create>[0]['data']['citations'],
          tokens: Math.ceil(fullContent.length / 4),
        },
      });

      // Update thread title if this is the first exchange
      const messageCount = await prisma.message.count({ where: { threadId } });
      if (messageCount <= 3 && thread.title === 'New Conversation') {
        const title = message.length > 60 ? `${message.slice(0, 60)}…` : message;
        await prisma.thread.update({ where: { id: threadId }, data: { title } });
      }

      // Audit log
      await prisma.auditLog.create({
        data: {
          firmId,
          userId,
          action: 'CHAT',
          resource: 'Thread',
          resourceId: threadId,
          metadata: { model, messageId: savedMessage.id, tokens: savedMessage.tokens },
        },
      });

      sendChunk({ type: 'done', messageId: savedMessage.id });
      res.end();
    } catch (err) {
      next(err);
    }
  },
);

/**
 * POST /api/assistant/threads — Create a new thread
 */
assistantRouter.post('/threads', authenticate, tenantResolver, async (req, res, next) => {
  try {
    const schema = z.object({
      title: z.string().optional().default('New Conversation'),
      model: z.string().optional().default('gpt-4o'),
      knowledgeSource: z.string().cuid().optional(),
      matterId: z.string().optional(),
    });

    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(422).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid body' } });
      return;
    }

    const thread = await prisma.thread.create({
      data: {
        userId: req.firm!.userId,
        firmId: req.firm!.id,
        ...parsed.data,
      },
    });

    res.status(201).json({ success: true, data: thread });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/assistant/threads — List threads for current user
 */
assistantRouter.get('/threads', authenticate, tenantResolver, async (req, res, next) => {
  try {
    const threads = await prisma.thread.findMany({
      where: { userId: req.firm!.userId, firmId: req.firm!.id },
      orderBy: { updatedAt: 'desc' },
      take: 50,
      include: { _count: { select: { messages: true } } },
    });

    res.json({ success: true, data: threads });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/assistant/threads/:threadId/messages — Get thread messages
 */
assistantRouter.get('/threads/:threadId/messages', authenticate, tenantResolver, async (req, res, next) => {
  try {
    const { threadId } = req.params;

    const thread = await prisma.thread.findFirst({
      where: { id: threadId, firmId: req.firm!.id },
    });

    if (!thread) {
      res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Thread not found' } });
      return;
    }

    const messages = await prisma.message.findMany({
      where: { threadId },
      orderBy: { createdAt: 'asc' },
    });

    res.json({ success: true, data: messages });
  } catch (err) {
    next(err);
  }
});
