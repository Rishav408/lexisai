import { Queue } from 'bullmq';
import { bullRedis } from './redis';

export const QUEUE_NAMES = {
  INGEST_DOCUMENT: 'ingest-document',
  BULK_EMBED: 'bulk-embed',
  EXPORT_REPORT: 'export-report',
} as const;

export const ingestDocumentQueue = new Queue(QUEUE_NAMES.INGEST_DOCUMENT, {
  connection: bullRedis,
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: 'exponential', delay: 5000 },
    removeOnComplete: 100,
    removeOnFail: 500,
  },
});

export const bulkEmbedQueue = new Queue(QUEUE_NAMES.BULK_EMBED, {
  connection: bullRedis,
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: 'exponential', delay: 3000 },
  },
});

export const exportReportQueue = new Queue(QUEUE_NAMES.EXPORT_REPORT, {
  connection: bullRedis,
  defaultJobOptions: {
    attempts: 2,
    backoff: { type: 'fixed', delay: 2000 },
  },
});

export type IngestDocumentJob = {
  documentId: string;
  s3Key: string;
  mimeType: string;
  firmId: string;
  vaultId: string;
};

export type BulkEmbedJob = {
  documentIds: string[];
  firmId: string;
};

export type ExportReportJob = {
  threadId: string;
  userId: string;
  format: 'pdf' | 'docx';
};
