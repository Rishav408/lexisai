import { S3Client } from '@aws-sdk/client-s3';

export const S3_BUCKET = process.env.S3_BUCKET ?? 'lexisai-documents';
export const S3_REGION = process.env.AWS_REGION ?? 'us-east-1';

export const s3Client = new S3Client({
  region: S3_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID ?? '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY ?? '',
  },
});
