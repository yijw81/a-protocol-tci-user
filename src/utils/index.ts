import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
export { dateFormatter } from './dateFormatter'
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
