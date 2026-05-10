import { create } from 'zustand';

interface VaultItem {
  id: string;
  name: string;
  isShared: boolean;
  documentCount: number;
  queryCount: number;
  createdAt: string;
}

interface VaultState {
  vaults: VaultItem[];
  setVaults: (vaults: VaultItem[]) => void;
  selectedVaultId: string | null;
  setSelectedVaultId: (id: string | null) => void;
  isUploading: boolean;
  setIsUploading: (uploading: boolean) => void;
  uploadProgress: number;
  setUploadProgress: (progress: number) => void;
}

export const useVaultStore = create<VaultState>((set) => ({
  vaults: [],
  setVaults: (vaults) => set({ vaults }),
  selectedVaultId: null,
  setSelectedVaultId: (id) => set({ selectedVaultId: id }),
  isUploading: false,
  setIsUploading: (uploading) => set({ isUploading: uploading }),
  uploadProgress: 0,
  setUploadProgress: (progress) => set({ uploadProgress: progress }),
}));
