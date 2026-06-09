import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { cache } from 'react';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Conditional memoization helper for Edge Runtime compatibility.
 * React 'cache' is only available in Server Components/Actions, not Middleware.
 */
export const memoize =
  typeof cache === 'function'
    ? cache
    : <T extends Function>(fn: T) => fn;
