import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatIndianNumber(num: number): string {
  const numStr = num.toString();
  if (num < 1000) return numStr;

  let result = '';
  const len = numStr.length;

  // Handle the last 3 digits
  result = numStr.slice(-3);

  // Handle the rest of the digits in groups of 2
  for (let i = len - 3; i > 0; i -= 2) {
    result = numStr.slice(Math.max(0, i - 2), i) + ',' + result;
  }

  return result;
}