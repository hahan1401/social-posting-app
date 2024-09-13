import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const toQueryString = (object: Record<string, any>): string => {
  const queryString = new URLSearchParams(object).toString();
  return `?${queryString}`;
};
