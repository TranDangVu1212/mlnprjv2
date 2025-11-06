import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatYear(year: number): string {
  return year < 0 ? `${Math.abs(year)} TCN` : `${year}`
}

export function getEraColor(era: string): string {
  const eraColors: { [key: string]: string } = {
    'Nhà Đinh': '#b87333',
    'Nhà Tiền Lê': '#b87333',
    'Nhà Lý': '#d4af37',
    'Nhà Hồ': '#8b4513',
    'Hậu Lê – Mạc – Lê Trung Hưng': '#cd7f32',
    'Tây Sơn': '#b8860b',
    'Nhà Nguyễn': '#daa520',
    '1885–1906': '#bfc5cc',
    '1906-1930': '#a8b2bd',
    '1930-1945': '#8a9099',
    '1945-1954': '#c0c0c0',
    '1945–1951': '#1f6feb',
    '1951-1954': '#2563eb',
    '1954–1975 (Miền Bắc)': '#dc2626',
    '1954–1975 (Miền Nam)': '#fbbf24',
    '1990 - nay': '#1f6feb',
  }
  return eraColors[era] || '#b87333'
}

export function getPeriodName(period: string, language: 'vi' | 'en'): string {
  const names: { [key: string]: { vi: string; en: string } } = {
    feudal: { vi: 'Thời Phong Kiến', en: 'Feudal Period' },
    'french-colonial': { vi: 'Thời Pháp Thuộc', en: 'French Colonial' },
    'post-revolution': { vi: 'Sau Cách Mạng', en: 'Post-Revolution' },
    modern: { vi: 'Hiện Đại', en: 'Modern Era' },
  }
  return names[period]?.[language] || period
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null
      func(...args)
    }
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean
  return function executedFunction(...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

export function lerp(start: number, end: number, t: number): number {
  return start * (1 - t) + end * t
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}
