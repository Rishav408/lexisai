import type { Job } from 'bullmq';
import { GetObjectCommand } from '@aws-sdk/client-s3';
import { S3Client } from '@aws-sdk/client-s3';
import { prisma } from '@lexisai/db';
import { chunkText } from '@lexisai/ai';
import { batchEmbed, vectorToString } from '@lexisai/ai';
import OpenAI from 'openai';

const s3 = new S3Client({
  region: process.env.AWS_REGION ?? 'ap-south-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID ?? '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY ?? '',
  },
});

const S3_BUCKET = process.env.S3_BUCKET ?? 'lexisai-documents-dev';

export type IngestDocumentJob = {
  documentId: string;
  s3Key: string;
  mimeType: string;
  firmId: string;
  vaultId: string;
};

/**
 * Full ingestion pipeline:
 * 1. Download file from S3
 * 2. Parse text (PDF/DOCX/TXT)
 * 3. Chunk into 512-token segments with 64-token overlap
 * 4. Batch embed with OpenAI
 * 5. Upsert Chunk rows with vectors
 * 6. Update Document.status = READY
 */
export async function ingestDocumentProcessor(job: Job<IngestDocumentJob>): Promise<void> {
  const { documentId, s3Key, mimeType, firmId } = job.data;

  console.log(`📄 Ingesting document: ${documentId} (${mimeType})`);

  // ── Step 1: Download from S3 ─────────────────────────
  const s3Response = await s3.send(
    new GetObjectCommand({ Bucket: S3_BUCKET, Key: s3Key }),
  );

  const bodyChunks: Uint8Array[] = [];
  if (s3Response.Body) {
    // @ts-expect-error - stream type compatibility
    for await (const chunk of s3Response.Body) {
      bodyChunks.push(chunk as Uint8Array);
    }
  }
  const buffer = Buffer.concat(bodyChunks);

  // ── Step 2: Parse text ───────────────────────────────
  let fullText = '';
  let pageCount: number | undefined;

  if (mimeType === 'application/pdf') {
    const pdfParse = await import('pdf-parse');
    const pdfData = await pdfParse.default(buffer);
    fullText = pdfData.text;
    pageCount = pdfData.numpages;
  } else if (mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    const mammoth = await import('mammoth');
    const result = await mammoth.extractRawText({ buffer });
    fullText = result.value;
  } else {
    // Plain text
    fullText = buffer.toString('utf-8');
  }

  if (!fullText.trim()) {
    await prisma.document.update({
      where: { id: documentId },
      data: { status: 'FAILED' },
    });
    throw new Error('No text extracted from document');
  }

  // ── Step 3: Chunk ────────────────────────────────────
  await job.updateProgress(30);
  const chunks = chunkText(fullText, { chunkTokens: 512, overlapTokens: 64 });
  console.log(`   → ${chunks.length} chunks created`);

  // ── Step 4: Batch embed ──────────────────────────────
  await job.updateProgress(50);
  const texts = chunks.map((c) => c.content);
  const embeddings = await batchEmbed(texts);
  console.log(`   → ${embeddings.length} embeddings generated`);

  // ── Step 5: Delete old chunks + insert new ───────────
  await job.updateProgress(70);
  await prisma.chunk.deleteMany({ where: { documentId } });

  // Insert chunks with vectors using raw SQL (pgvector)
  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i]!;
    const embedding = embeddings[i]!;
    const vectorStr = vectorToString(embedding);

    await prisma.$executeRaw`
      INSERT INTO "Chunk" (id, "documentId", content, "chunkIndex", embedding)
      VALUES (gen_random_uuid(), ${documentId}, ${chunk.content}, ${chunk.chunkIndex}, ${vectorStr}::vector)
    `;
  }

  // ── Step 6: Update document status ──────────────────
  await job.updateProgress(95);
  await prisma.document.update({
    where: { id: documentId },
    data: {
      status: 'READY',
      chunkCount: chunks.length,
      ...(pageCount !== undefined && { pageCount }),
    },
  });

  await job.updateProgress(100);
  console.log(`✅ Document ${documentId} ingested: ${chunks.length} chunks ready`);
}
