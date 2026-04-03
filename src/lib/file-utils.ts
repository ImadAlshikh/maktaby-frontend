/**
 * File type detection and utility functions
 */

export type FileCategory = "images" | "documents" | "media" | "audio" | "other";

export interface FileTypeConfig {
  category: FileCategory;
  icon: string;
  color: string;
  previewable: boolean;
}

export const FILE_TYPE_CONFIG: Record<string, FileTypeConfig> = {
  // Images
  "image/jpeg": {
    category: "images",
    icon: "🖼️",
    color: "indigo",
    previewable: true,
  },
  "image/png": {
    category: "images",
    icon: "🖼️",
    color: "indigo",
    previewable: true,
  },
  "image/gif": {
    category: "images",
    icon: "🖼️",
    color: "indigo",
    previewable: true,
  },
  "image/webp": {
    category: "images",
    icon: "🖼️",
    color: "indigo",
    previewable: true,
  },

  // PDFs
  "application/pdf": {
    category: "documents",
    icon: "📄",
    color: "red",
    previewable: true,
  },

  // Documents
  "application/msword": {
    category: "documents",
    icon: "📝",
    color: "blue",
    previewable: false,
  },
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": {
    category: "documents",
    icon: "📝",
    color: "blue",
    previewable: false,
  },
  "text/plain": {
    category: "documents",
    icon: "📄",
    color: "gray",
    previewable: true,
  },
  "text/markdown": {
    category: "documents",
    icon: "📄",
    color: "gray",
    previewable: true,
  },

  // Spreadsheets
  "application/vnd.ms-excel": {
    category: "documents",
    icon: "📊",
    color: "green",
    previewable: false,
  },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": {
    category: "documents",
    icon: "📊",
    color: "green",
    previewable: false,
  },

  // Videos
  "video/mp4": {
    category: "media",
    icon: "🎬",
    color: "purple",
    previewable: true,
  },
  "video/mpeg": {
    category: "media",
    icon: "🎬",
    color: "purple",
    previewable: true,
  },
  "video/quicktime": {
    category: "media",
    icon: "🎬",
    color: "purple",
    previewable: true,
  },

  // Audio
  "audio/mpeg": {
    category: "audio",
    icon: "🎵",
    color: "yellow",
    previewable: false,
  },
  "audio/wav": {
    category: "audio",
    icon: "🎵",
    color: "yellow",
    previewable: false,
  },
  "audio/ogg": {
    category: "audio",
    icon: "🎵",
    color: "yellow",
    previewable: false,
  },
};

/**
 * Get file type configuration by MIME type or extension
 */
export function getFileTypeConfig(
  mimeType?: string,
  fileName?: string,
): FileTypeConfig {
  // Try MIME type first
  if (mimeType && FILE_TYPE_CONFIG[mimeType]) {
    return FILE_TYPE_CONFIG[mimeType];
  }

  // Try to detect by extension
  if (fileName) {
    const ext = fileName.split(".").pop()?.toLowerCase();
    if (ext) {
      const mimeByExt = getMimeTypeByExtension(ext);
      if (mimeByExt && FILE_TYPE_CONFIG[mimeByExt]) {
        return FILE_TYPE_CONFIG[mimeByExt];
      }
    }
  }

  // Default
  return {
    category: "other",
    icon: "📎",
    color: "gray",
    previewable: false,
  };
}

/**
 * Get MIME type by file extension
 */
export function getMimeTypeByExtension(ext: string): string | null {
  const mimeMap: Record<string, string> = {
    pdf: "application/pdf",
    doc: "application/msword",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    txt: "text/plain",
    md: "text/markdown",
    xls: "application/vnd.ms-excel",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    png: "image/png",
    gif: "image/gif",
    webp: "image/webp",
    mp4: "video/mp4",
    mpeg: "video/mpeg",
    mov: "video/quicktime",
    mp3: "audio/mpeg",
    wav: "audio/wav",
    ogg: "audio/ogg",
  };

  return mimeMap[ext.toLowerCase()] || null;
}

/**
 * Get color classes for Tailwind by color name
 */
export function getColorClasses(color: string): {
  bg: string;
  text: string;
  border: string;
} {
  const colorMap: Record<string, { bg: string; text: string; border: string }> =
    {
      indigo: {
        bg: "bg-indigo-50",
        text: "text-indigo-600",
        border: "border-indigo-100",
      },
      red: {
        bg: "bg-red-50",
        text: "text-red-600",
        border: "border-red-100",
      },
      blue: {
        bg: "bg-blue-50",
        text: "text-blue-600",
        border: "border-blue-100",
      },
      green: {
        bg: "bg-green-50",
        text: "text-green-600",
        border: "border-green-100",
      },
      purple: {
        bg: "bg-purple-50",
        text: "text-purple-600",
        border: "border-purple-100",
      },
      yellow: {
        bg: "bg-yellow-50",
        text: "text-yellow-600",
        border: "border-yellow-100",
      },
      gray: {
        bg: "bg-gray-50",
        text: "text-gray-600",
        border: "border-gray-100",
      },
    };

  return (
    colorMap[color] || {
      bg: "bg-gray-50",
      text: "text-gray-600",
      border: "border-gray-100",
    }
  );
}

/**
 * Check if file is previewable as image
 */
export function isImageFile(mimeType?: string, fileName?: string): boolean {
  if (mimeType?.startsWith("image/")) return true;
  if (fileName) {
    const ext = fileName.split(".").pop()?.toLowerCase();
    return ["jpg", "jpeg", "png", "gif", "webp"].includes(ext || "");
  }
  return false;
}

/**
 * Check if file is previewable as text
 */
export function isTextFile(mimeType?: string, fileName?: string): boolean {
  if (
    mimeType?.startsWith("text/") ||
    mimeType === "application/pdf" ||
    mimeType === "application/json"
  ) {
    return true;
  }
  if (fileName) {
    const ext = fileName.split(".").pop()?.toLowerCase();
    return ["txt", "md", "json", "csv"].includes(ext || "");
  }
  return false;
}

/**
 * Format file size in human readable format
 */
export function formatFileSize(bytes?: number): string {
  if (!bytes) return "—";
  const units = ["B", "KB", "MB", "GB"];
  let size = bytes;
  let unitIndex = 0;

  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex++;
  }

  return `${size.toFixed(1)} ${units[unitIndex]}`;
}

/**
 * Group files by category
 */
export function groupFilesByCategory(
  files: any[],
): Record<FileCategory, any[]> {
  const grouped: Record<FileCategory, any[]> = {
    images: [],
    documents: [],
    media: [],
    audio: [],
    other: [],
  };

  files.forEach((file) => {
    const config = getFileTypeConfig(file.type, file.title);
    grouped[config.category].push(file);
  });

  return grouped;
}

/**
 * Sort files by date (newest first)
 */
export function sortFilesByDate(files: any[]): any[] {
  return [...files].sort((a, b) => {
    const dateA = new Date(a.uploadedAt || a.createdAt || 0).getTime();
    const dateB = new Date(b.uploadedAt || b.createdAt || 0).getTime();
    return dateB - dateA;
  });
}
