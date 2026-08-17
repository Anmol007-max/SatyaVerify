import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getFileTypeIcon(type: string): string {
  switch (type.toLowerCase()) {
    case 'video':
    case 'mp4':
    case 'mov':
      return 'movie';
    case 'audio':
    case 'wav':
      return 'audio_file';
    case 'image':
    case 'jpg':
    case 'png':
      return 'image';
    case 'document':
    case 'pdf':
      return 'description';
    default:
      return 'insert_drive_file';
  }
}
