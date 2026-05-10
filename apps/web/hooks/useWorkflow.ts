'use client';

import { useCallback, useState } from 'react';
import { api } from '@/lib/api-client';

interface WorkflowData {
  id: string;
  name: string;
  description: string | null;
  steps: unknown[];
  isPublic: boolean;
  createdAt: string;
  _count?: { runs: number };
}

export function useWorkflow() {
  const [workflows, setWorkflows] = useState<WorkflowData[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchWorkflows = useCallback(async (token?: string) => {
    setLoading(true);
    try {
      const res = await api.get<{ success: boolean; data: WorkflowData[] }>('/api/workflows', token);
      setWorkflows(res.data);
    } catch (err) {
      console.error('Failed to fetch workflows:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const runWorkflow = useCallback(async (workflowId: string, inputs: Record<string, unknown>, token?: string) => {
    return api.post<{ success: boolean; data: unknown }>(
      `/api/workflows/${workflowId}/run`,
      { inputs },
      token,
    );
  }, []);

  return { workflows, loading, fetchWorkflows, runWorkflow };
}
