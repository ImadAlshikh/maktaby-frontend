"use client";

import { useState, useEffect } from "react";
import { FileCard } from "./FileCard";
import { sortFilesByDate } from "@/lib/file-utils";

interface FilePreviewGridProps {
  files: any[];
  onPreview?: (file: any) => void;
}

export function FilePreviewGrid({ files, onPreview }: FilePreviewGridProps) {
  const [imagePreviews, setImagePreviews] = useState<Record<string, string>>(
    {},
  );

  // Generate image previews
  useEffect(() => {
    const previews: Record<string, string> = {};

    files.forEach((file) => {
      if (
        file.type?.startsWith("image/") ||
        file.title?.match(/\.(jpg|jpeg|png|gif|webp)$/i)
      ) {
        previews[file.id] = file.url;
      }
    });

    setImagePreviews(previews);
  }, [files]);

  if (!files || files.length === 0) {
    return (
      <div className='text-center py-16 bg-gray-50 rounded-xl border border-dashed border-gray-200'>
        <svg
          className='mx-auto h-12 w-12 text-gray-400 mb-4'
          fill='none'
          viewBox='0 0 24 24'
          stroke='currentColor'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={1}
            d='M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
          />
        </svg>
        <h3 className='text-sm font-medium text-gray-900'>لا توجد ملفات</h3>
        <p className='mt-1 text-sm text-gray-500'>
          ابدأ برفع الملفات المتعلقة بهذه القضية لحفظها في سجلات المكتب.
        </p>
      </div>
    );
  }

  // Group and sort files
  const sortedFiles = sortFilesByDate(files);

  if (sortedFiles.length === 0) {
    return (
      <div className='text-center py-16 bg-gray-50 rounded-xl border border-dashed border-gray-200'>
        <svg
          className='mx-auto h-12 w-12 text-gray-400 mb-4'
          fill='none'
          viewBox='0 0 24 24'
          stroke='currentColor'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={1}
            d='M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
          />
        </svg>
        <h3 className='text-sm font-medium text-gray-900'>لا توجد ملفات</h3>
        <p className='mt-1 text-sm text-gray-500'>
          ابدأ برفع الملفات المتعلقة بهذه القضية لحفظها في سجلات المكتب.
        </p>
      </div>
    );
  }

  return (
    <div className='space-y-2'>
      {sortedFiles.map((file) => (
        <FileCard
          key={file.id}
          file={file}
          onPreview={onPreview}
          imagePreviewUrl={imagePreviews[file.id]}
        />
      ))}
    </div>
  );
}
