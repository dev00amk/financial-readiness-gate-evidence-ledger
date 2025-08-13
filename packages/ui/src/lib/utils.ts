import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateTime(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export function getRiskLevelColor(level: 'green' | 'amber' | 'red'): string {
  switch (level) {
    case 'green':
      return 'text-green-600 bg-green-50 border-green-200';
    case 'amber':
      return 'text-amber-600 bg-amber-50 border-amber-200';
    case 'red':
      return 'text-red-600 bg-red-50 border-red-200';
    default:
      return 'text-gray-600 bg-gray-50 border-gray-200';
  }
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'verified':
    case 'completed':
    case 'active':
    case 'Ready':
      return 'text-green-600 bg-green-50';
    case 'pending':
    case 'draft':
      return 'text-yellow-600 bg-yellow-50';
    case 'refused':
    case 'mismatch':
    case 'NotReady':
      return 'text-red-600 bg-red-50';
    case 'matched':
      return 'text-blue-600 bg-blue-50';
    default:
      return 'text-gray-600 bg-gray-50';
  }
}