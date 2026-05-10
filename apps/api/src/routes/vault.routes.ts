import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '@lexisai/db';
import { authenticate } from '../middleware/authenticate';
import { tenantResolver } from '../middleware/tenantResolver';
import { s3Client, S3_BUCKET } from '../lib/s3.ts';
import { PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { ingestDocumentQueue } from '../lib/queue';
import { v4 as uuidv4 } from 'uuid';

export const vaultRouter = Router();

// Apply auth to all vault routes
vaultRouter.use(authenticate, tenantResolver);

/**
 * GET /api/vault — List vaults for the firm
 */
vaultRouter.get('/', async (req, res, next) => {
  try {
    const vaults = await prisma.vault.findMany({
      where: {
        firmId: req.firm!.id,
        OR: [{ ownerId: req.firm!.userId }, { isShared: true }],
      },
      orderBy: { createdAt: 'desc' },
      include: { _count: { select: { documents: true } } },
    });

    res.json({ success: true, data: vaults });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/vault — Create vault
 */
vaultRouter.post('/', async (req, res, next) => {
  try {
    const schema = z.object({ name: z.string().min(1).max(100), isShared: z.boolean().optional().default(false) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) { res.status(422).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid body' } }); return; }

    const vault = await prisma.vault.create({
      data: { firmId: req.firm!.id, ownerId: req.firm!.userId, ...parsed.data },
    });

    res.status(201).json({ success: true, data: vault });
  } catch (err) { next(err); }
});

/**
 * GET /api/vault/:vaultId — Get vault with documents
 */
vaultRouter.get('/:vaultId', async (req, res, next) => {
  try {
    const vault = await prisma.vault.findFirst({
      where: { id: req.params['vaultId'], firmId: req.firm!.id },
      include: { documents: { orderBy: { createdAt: 'desc' } } },
    });

    if (!vault) { res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Vault not found' } }); return; }
    res.json({ success: true, data: vault });
  } catch (err) { next(err); }
});

/**
 * POST /api/vault/:vaultId/upload — Get presigned S3 URL + create Document record
 */
vaultRouter.post('/:vaultId/upload', async (req, res, next) => {
  try {
    const schema = z.object({
      fileName: z.string().min(1),
      mimeType: z.enum(['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain']),
    });

    const parsed = schema.safeParse(req.body);
    if (!parsed.success) { res.status(422).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid body' } }); return; }

    const { vaultId } = req.params;

    // Verify vault belongs to firm
    const vault = await prisma.vault.findFirst({ where: { id: vaultId, firmId: req.firm!.id } });
    if (!vault) { res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Vault not found' } }); return; }

    const s3Key = `${req.firm!.id}/${vaultId}/${uuidv4()}-${parsed.data.fileName.replace(/[^a-z0-9.\-_]/gi, '_')}`;

    // Create document record
    const document = await prisma.document.create({
      data: {
        vaultId,
        firmId: req.firm!.id,
        name: parsed.data.fileName,
        s3Key,
        mimeType: parsed.data.mimeType,
        status: 'PENDING',
      },
    });

    // Generate presigned upload URL (expires in 15 minutes)
    const uploadUrl = await getSignedUrl(
      s3Client,
      new PutObjectCommand({ Bucket: S3_BUCKET, Key: s3Key, ContentType: parsed.data.mimeType }),
      { expiresIn: 900 },
    );

    res.status(201).json({ success: true, data: { uploadUrl, s3Key, documentId: document.id } });
  } catch (err) { next(err); }
});

/**
 * POST /api/vault/:vaultId/ingest/:documentId — Trigger ingestion after S3 upload
 */
vaultRouter.post('/:vaultId/ingest/:documentId', async (req, res, next) => {
  try {
    const document = await prisma.document.findFirst({
      where: { id: req.params['documentId'], vaultId: req.params['vaultId'], firmId: req.firm!.id },
    });

    if (!document) { res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Document not found' } }); return; }

    // Update to PROCESSING
    await prisma.document.update({ where: { id: document.id }, data: { status: 'PROCESSING' } });

    // Enqueue ingestion job
    await ingestDocumentQueue.add('ingest', {
      documentId: document.id,
      s3Key: document.s3Key,
      mimeType: document.mimeType,
      firmId: req.firm!.id,
      vaultId: req.params['vaultId'],
    });

    res.json({ success: true, data: { message: 'Ingestion queued', documentId: document.id } });
  } catch (err) { next(err); }
});

/**
 * DELETE /api/vault/:vaultId/documents/:documentId
 */
vaultRouter.delete('/:vaultId/documents/:documentId', async (req, res, next) => {
  try {
    const document = await prisma.document.findFirst({
      where: { id: req.params['documentId'], vaultId: req.params['vaultId'], firmId: req.firm!.id },
    });

    if (!document) { res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Document not found' } }); return; }

    await prisma.document.delete({ where: { id: document.id } });
    res.json({ success: true, data: { message: 'Document deleted' } });
  } catch (err) { next(err); }
});
