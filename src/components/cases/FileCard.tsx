"use client";

import { ReactNode } from "react";
import {
  getFileTypeConfig,
  getColorClasses,
  isImageFile,
  formatFileSize,
} from "@/lib/file-utils";

interface FileCardProps {
  file: {
    id: string;
    title: string;
    url: string;
    type?: string;
    size?: number;
    uploadedAt?: string;
    createdAt?: string;
  };
  onPreview?: (file: any) => void;
  onDownload?: (url: string) => void;
  imagePreviewUrl?: string;
}

export function FileCard({ file, onPreview, imagePreviewUrl }: FileCardProps) {
  const config = getFileTypeConfig(file.type, file.title);
  const colors = getColorClasses(config.color);
  const isImage = isImageFile(file.type, file.title);
  const uploadDate = new Date(
    file.uploadedAt || file.createdAt || "",
  ).toLocaleDateString("ar-SA");

  const fileSize = file.size
    ? file.size > 1024 * 1024
      ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
      : file.size > 1024
        ? `${(file.size / 1024).toFixed(1)} KB`
        : `${file.size} B`
    : "";

  return (
    <div className='flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-3 shadow-sm transition-all hover:shadow-md hover:border-primary/40 hover:bg-gray-50 group'>
      {/* Icon/Thumbnail */}
      <div className='flex-shrink-0 h-12 w-12 rounded-md bg-gray-100 flex items-center justify-center overflow-hidden border border-gray-200'>
        {isImage && imagePreviewUrl ? (
          <img
            src={imagePreviewUrl}
            alt={file.title}
            className='h-full w-full object-cover'
          />
        ) : (
          <span className='text-lg'>{config.icon}</span>
        )}
      </div>

      {/* File Info */}
      <div className='flex-grow min-w-0'>
        <p
          className='text-sm font-medium text-gray-900 truncate hover:text-primary cursor-pointer'
          onClick={() => onPreview?.(file)}
        >
          {file.title}
        </p>
        <div className='flex items-center gap-2 text-xs text-gray-500 mt-1'>
          {fileSize && <span>{fileSize}</span>}
          {fileSize && uploadDate && <span>•</span>}
          {uploadDate && <span>{uploadDate}</span>}
        </div>
      </div>

      {/* Actions */}
      <div className='flex items-center gap-2 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity'>
        <button
          onClick={() => onPreview?.(file)}
          className='p-2 text-gray-600 hover:text-primary hover:bg-primary/10 rounded-md transition-all'
          title='معاينة'
        >
          👁️
        </button>
        <a
          href={file.url}
          target='_blank'
          rel='noreferrer'
          className='p-2 text-gray-600 hover:text-primary hover:bg-primary/10 rounded-md transition-all'
          title='تحميل'
        >
          ⬇️
        </a>
      </div>
    </div>
  );
}
