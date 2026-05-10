'use client';

import { useCallback, useRef, useState } from 'react';
import type { StreamChunk } from '@lexisai/types';

interface UseStreamOptions {
  onToken?: (token: string) => void;
  onCitations?: (citations: StreamChunk['citations']) => void;
  onDone?: (messageId: string) => void;
  onError?: (error: string) => void;
}

interface UseStreamReturn {
  isStreaming: boolean;
  startStream: (url: string, body: unknown, token?: string) => Promise<void>;
  stopStream: () => void;
}

export function useStream(options: UseStreamOptions = {}): UseStreamReturn {
  const [isStreaming, setIsStreaming] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  const stopStream = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setIsStreaming(false);
  }, []);

  const startStream = useCallback(
    async (url: string, body: unknown, token?: string) => {
      stopStream();
      setIsStreaming(true);

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
          },
          body: JSON.stringify(body),
          signal: controller.signal,
        });

        if (!res.ok || !res.body) {
          throw new Error(`Stream request failed: ${res.status}`);
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n\n');
          buffer = lines.pop() ?? '';

          for (const line of lines) {
            if (!line.startsWith('data: ')) continue;
            const data = line.slice(6).trim();
            if (!data) continue;

            try {
              const chunk = JSON.parse(data) as StreamChunk;

              switch (chunk.type) {
                case 'token':
                  options.onToken?.(chunk.content ?? '');
                  break;
                case 'citation':
                  options.onCitations?.(chunk.citations);
                  break;
                case 'done':
                  options.onDone?.(chunk.messageId ?? '');
                  break;
                case 'error':
                  options.onError?.(chunk.error ?? 'Unknown error');
                  break;
              }
            } catch {
              // Skip malformed JSON
            }
          }
        }
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          options.onError?.((err as Error).message);
        }
      } finally {
        setIsStreaming(false);
        abortRef.current = null;
      }
    },
    [options, stopStream],
  );

  return { isStreaming, startStream, stopStream };
}
