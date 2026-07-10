import { format, formatDistanceToNow } from 'date-fns';

export const formatDate = (date: string | Date, fmt = 'dd MMM yyyy'): string => {
  try {
    return format(new Date(date), fmt);
  } catch {
    return String(date);
  }
};

export const timeAgo = (date: string | Date): string => {
  try {
    return formatDistanceToNow(new Date(date), { addSuffix: true });
  } catch {
    return '';
  }
};

export const formatCurrency = (amount: number, locale = 'en-IN'): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const maskMobile = (mobile: string): string =>
  mobile.length >= 10
    ? `+91 ${mobile.slice(0, 2)}****${mobile.slice(-4)}`
    : mobile;

export const getInitials = (name: string): string =>
  name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? '')
    .join('');

export const truncate = (text: string, maxLen: number): string =>
  text.length > maxLen ? `${text.slice(0, maxLen)}...` : text;

export const sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const generateId = (): string =>
  Math.random().toString(36).slice(2, 11);

export const isValidMobile = (mobile: string): boolean =>
  /^[6-9]\d{9}$/.test(mobile);

export const isValidOtp = (otp: string): boolean =>
  /^\d{6}$/.test(otp);
