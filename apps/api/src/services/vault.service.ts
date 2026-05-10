import { prisma } from '@lexisai/db';
import type { Vault, Document } from '@prisma/client';

/**
 * List vaults visible to a user within a firm.
 */
export async function listVaults(
  firmId: string,
  userId: string,
): Promise<(Vault & { _count: { documents: number } })[]> {
  return prisma.vault.findMany({
    where: {
      firmId,
      OR: [{ ownerId: userId }, { isShared: true }],
    },
    orderBy: { createdAt: 'desc' },
    include: { _count: { select: { documents: true } } },
  });
}

/**
 * Get a vault with its documents (tenant-scoped).
 */
export async function getVaultWithDocuments(
  vaultId: string,
  firmId: string,
): Promise<(Vault & { documents: Document[] }) | null> {
  return prisma.vault.findFirst({
    where: { id: vaultId, firmId },
    include: { documents: { orderBy: { createdAt: 'desc' } } },
  });
}

/**
 * Create a new vault.
 */
export async function createVault(
  firmId: string,
  ownerId: string,
  name: string,
  isShared: boolean = false,
): Promise<Vault> {
  return prisma.vault.create({
    data: { firmId, ownerId, name, isShared },
  });
}

/**
 * Delete a vault and all its documents/chunks (cascade).
 */
export async function deleteVault(vaultId: string, firmId: string): Promise<void> {
  await prisma.vault.deleteMany({ where: { id: vaultId, firmId } });
}

/**
 * Get document count for a vault.
 */
export async function getDocumentCount(vaultId: string): Promise<number> {
  return prisma.document.count({ where: { vaultId } });
}
