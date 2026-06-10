import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { cache } from 'react';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const memoize =
  typeof cache === 'function'
    ? cache
    : <T extends Function>(fn: T) => fn;
