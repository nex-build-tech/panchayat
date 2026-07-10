import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { ComplaintStatus, DocumentStatus, CitizenStatus, GpStatus } from './types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(iso: string): string {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const STATUS_COLORS: Record<ComplaintStatus | DocumentStatus | CitizenStatus | GpStatus, string> = {
  pending:     'bg-amber-500/10 text-amber-400 border-amber-500/20',
  in_progress: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  resolved:    'bg-green-500/10 text-green-400 border-green-500/20',
  rejected:    'bg-red-500/10 text-red-400 border-red-500/20',
  processing:  'bg-purple-500/10 text-purple-400 border-purple-500/20',
  approved:    'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  active:      'bg-green-500/10 text-green-400 border-green-500/20',
  suspended:   'bg-red-500/10 text-red-400 border-red-500/20',
  onboarding:  'bg-blue-500/10 text-blue-400 border-blue-500/20',
};

export const STATUS_LABELS: Record<string, string> = {
  pending:     'Pending',
  in_progress: 'In Progress',
  resolved:    'Resolved',
  rejected:    'Rejected',
  processing:  'Processing',
  approved:    'Approved',
  active:      'Active',
  suspended:   'Suspended',
  onboarding:  'Onboarding',
};
