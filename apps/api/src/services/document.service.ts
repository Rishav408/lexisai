import { GetObjectCommand } from '@aws-sdk/client-s3';
import { s3Client, S3_BUCKET } from '../lib/s3';
import { chunkText, type TextChunk } from '@lexisai/ai';

/**
 * Download a document from S3 and return its raw buffer.
 */
export async function downloadFromS3(s3Key: string): Promise<Buffer> {
  const response = await s3Client.send(
    new GetObjectCommand({ Bucket: S3_BUCKET, Key: s3Key }),
  );

  const chunks: Uint8Array[] = [];
  if (response.Body) {
    // @ts-expect-error - stream type compatibility across AWS SDK versions
    for await (const chunk of response.Body) {
      chunks.push(chunk as Uint8Array);
    }
  }
  return Buffer.concat(chunks);
}

/**
 * Parse text content from a document buffer based on MIME type.
 */
export async function parseDocument(
  buffer: Buffer,
  mimeType: string,
): Promise<{ text: string; pageCount?: number }> {
  switch (mimeType) {
    case 'application/pdf': {
      const pdfParse = await import('pdf-parse');
      const data = await pdfParse.default(buffer);
      return { text: data.text, pageCount: data.numpages };
    }
    case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': {
      const mammoth = await import('mammoth');
      const result = await mammoth.extractRawText({ buffer });
      return { text: result.value };
    }
    case 'text/plain':
    default:
      return { text: buffer.toString('utf-8') };
  }
}

/**
 * Chunk a document's text content into overlapping segments.
 */
export function chunkDocument(
  text: string,
  options?: { chunkTokens?: number; overlapTokens?: number },
): TextChunk[] {
  return chunkText(text, {
    chunkTokens: options?.chunkTokens ?? 512,
    overlapTokens: options?.overlapTokens ?? 64,
  });
}
