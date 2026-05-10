import type { Job } from 'bullmq';
import { prisma } from '@lexisai/db';
import { batchEmbed, vectorToString } from '@lexisai/ai';

export type BulkEmbedJob = {
  documentIds: string[];
  firmId: string;
};

/**
 * Re-embed multiple documents in a single batch job.
 * Useful for re-indexing after model changes.
 */
export async function bulkEmbedProcessor(job: Job<BulkEmbedJob>): Promise<void> {
  const { documentIds, firmId } = job.data;

  console.log(`🔄 Bulk embedding ${documentIds.length} documents for firm ${firmId}`);

  for (const documentId of documentIds) {
    const chunks = await prisma.chunk.findMany({
      where: { documentId },
      orderBy: { chunkIndex: 'asc' },
    });

    if (chunks.length === 0) continue;

    const texts = chunks.map((c) => c.content);
    const embeddings = await batchEmbed(texts);

    for (let i = 0; i < chunks.length; i++) {
      const chunk = chunks[i]!;
      const embedding = embeddings[i]!;
      const vectorStr = vectorToString(embedding);

      await prisma.$executeRaw`
        UPDATE "Chunk"
        SET embedding = ${vectorStr}::vector
        WHERE id = ${chunk.id}
      `;
    }

    console.log(`   ✅ Re-embedded ${chunks.length} chunks for document ${documentId}`);
  }
}
