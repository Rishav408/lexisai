'use client';

import { useCallback, useState } from 'react';
import { api } from '@/lib/api-client';

interface VaultData {
  id: string;
  name: string;
  isShared: boolean;
  createdAt: string;
  _count?: { documents: number };
}

export function useVault() {
  const [vaults, setVaults] = useState<VaultData[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchVaults = useCallback(async (token?: string) => {
    setLoading(true);
    try {
      const res = await api.get<{ success: boolean; data: VaultData[] }>('/api/vault', token);
      setVaults(res.data);
    } catch (err) {
      console.error('Failed to fetch vaults:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const createVault = useCallback(async (name: string, isShared: boolean, token?: string) => {
    const res = await api.post<{ success: boolean; data: VaultData }>(
      '/api/vault',
      { name, isShared },
      token,
    );
    setVaults((prev) => [res.data, ...prev]);
    return res.data;
  }, []);

  return { vaults, loading, fetchVaults, createVault };
}
