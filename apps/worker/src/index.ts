import { Worker } from 'bullmq';
import IORedis from 'ioredis';
import { ingestDocumentProcessor } from './processors/ingestDocument';
import { bulkEmbedProcessor } from './processors/bulkEmbed';
import { exportReportProcessor } from './processors/exportReport';

const QUEUE_NAMES = {
  INGEST_DOCUMENT: 'ingest-document',
  BULK_EMBED: 'bulk-embed',
  EXPORT_REPORT: 'export-report',
};

const connection = new IORedis(process.env.REDIS_URL ?? 'redis://localhost:6379', {
  maxRetriesPerRequest: null,
  enableReadyCheck: false,
});

const ingestWorker = new Worker(QUEUE_NAMES.INGEST_DOCUMENT, ingestDocumentProcessor, {
  connection,
  concurrency: 3,
});

const bulkEmbedWorker = new Worker(QUEUE_NAMES.BULK_EMBED, bulkEmbedProcessor, {
  connection,
  concurrency: 2,
});

const exportWorker = new Worker(QUEUE_NAMES.EXPORT_REPORT, exportReportProcessor, {
  connection,
  concurrency: 5,
});

// Event listeners
for (const worker of [ingestWorker, bulkEmbedWorker, exportWorker]) {
  worker.on('completed', (job) => {
    console.log(`✅ [${worker.name}] Job ${job.id} completed`);
  });

  worker.on('failed', (job, err) => {
    console.error(`❌ [${worker.name}] Job ${job?.id} failed:`, err.message);
  });

  worker.on('error', (err) => {
    console.error(`[${worker.name}] Worker error:`, err);
  });
}

console.log('🏭 LexisAI Worker started — listening for jobs');

// Graceful shutdown
async function shutdown(): Promise<void> {
  console.log('Shutting down workers...');
  await Promise.all([
    ingestWorker.close(),
    bulkEmbedWorker.close(),
    exportWorker.close(),
    connection.quit(),
  ]);
  process.exit(0);
}

process.on('SIGTERM', () => { void shutdown(); });
process.on('SIGINT', () => { void shutdown(); });
