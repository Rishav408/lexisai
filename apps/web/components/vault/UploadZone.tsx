'use client';

import { useCallback, useState } from 'react';
import { Upload } from 'lucide-react';

interface UploadZoneProps {
  onUpload: (files: File[]) => void;
}

export function UploadZone({ onUpload }: UploadZoneProps) {
  const [dragActive, setDragActive] = useState(false);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragActive(false);
      const files = Array.from(e.dataTransfer.files);
      if (files.length > 0) onUpload(files);
    },
    [onUpload],
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files ?? []);
      if (files.length > 0) onUpload(files);
    },
    [onUpload],
  );

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
      onDragLeave={() => setDragActive(false)}
      onDrop={handleDrop}
      className={`mt-6 flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center transition-colors ${
        dragActive
          ? 'border-[#1A1A18] bg-[#F0EFE9]'
          : 'border-[#E8E7E3] bg-white hover:border-[#9B9A97]'
      }`}
    >
      <Upload className="h-8 w-8 text-[#9B9A97]" />
      <p className="mt-3 text-[14px] text-[#1A1A18]">
        Drag and drop files here, or{' '}
        <label className="cursor-pointer font-medium text-[#1A1A18] underline underline-offset-2">
          browse
          <input
            type="file"
            multiple
            accept=".pdf,.doc,.docx,.txt"
            onChange={handleChange}
            className="hidden"
          />
        </label>
      </p>
      <p className="mt-1 text-[12px] text-[#9B9A97]">PDF, DOCX, TXT up to 50MB</p>
    </div>
  );
}
