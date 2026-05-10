import type { Job } from 'bullmq';
import { prisma } from '@lexisai/db';

export type ExportReportJob = {
  threadId: string;
  userId: string;
  format: 'pdf' | 'docx';
};

/**
 * Export a thread conversation as a formatted report.
 * In production: use puppeteer (PDF) or docx library (DOCX),
 * upload to S3, and notify via email/websocket.
 */
export async function exportReportProcessor(job: Job<ExportReportJob>): Promise<void> {
  const { threadId, userId, format } = job.data;

  console.log(`📤 Exporting thread ${threadId} as ${format} for user ${userId}`);

  const thread = await prisma.thread.findUnique({
    where: { id: threadId },
    include: { messages: { orderBy: { createdAt: 'asc' } } },
  });

  if (!thread) {
    throw new Error(`Thread ${threadId} not found`);
  }

  // TODO: implement PDF/DOCX generation with puppeteer/docx
  // For now, log and mark complete
  console.log(`   Thread: "${thread.title}" — ${thread.messages.length} messages`);
  console.log(`   Format: ${format} — Export would be uploaded to S3 and linked`);

  await job.updateProgress(100);
  console.log(`✅ Export job ${job.id} complete`);
}
