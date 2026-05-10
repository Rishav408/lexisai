// ─────────────────────────────────────────
// Vault / Document / ReviewRow types
// ─────────────────────────────────────────

export type DocumentStatus = 'PENDING' | 'PROCESSING' | 'READY' | 'FAILED';

export interface Vault {
  id: string;
  firmId: string;
  name: string;
  isShared: boolean;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
  _count?: { documents: number };
}

export interface Document {
  id: string;
  vaultId: string;
  firmId: string;
  name: string;
  s3Key: string;
  mimeType: string;
  status: DocumentStatus;
  pageCount: number | null;
  chunkCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ReviewColumn {
  id: string;
  name: string;
  type: 'text' | 'date' | 'number' | 'boolean' | 'select';
  options?: string[];
}

export interface ReviewRow {
  id: string;
  documentId?: string;
  documentName?: string;
  [key: string]: unknown;
}

export interface ReviewTable {
  id: string;
  vaultId: string;
  columns: ReviewColumn[];
  rows: ReviewRow[];
  createdAt: string;
  updatedAt: string;
}

export interface UploadUrlRequest {
  fileName: string;
  mimeType: string;
  vaultId: string;
}

export interface UploadUrlResponse {
  uploadUrl: string;
  s3Key: string;
  documentId: string;
}
