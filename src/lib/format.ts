import type { Locale } from './i18n/dictionaries';

/**
 * Format a numeric amount in Indian Rupees (INR).
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format a UTC ISO timestamp in IST (Asia/Kolkata).
 */
export function formatIST(isoDate: string | Date, locale: Locale = 'en'): string {
  const date = typeof isoDate === 'string' ? new Date(isoDate) : isoDate;
  return new Intl.DateTimeFormat(locale === 'hi' ? 'hi-IN' : 'en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export type FreshnessLevel = 'recent' | 'days_ago' | 'outdated';

/**
 * Compute freshness indicator for independent price_updated_at / stock_updated_at.
 * Thresholds are configurable by administrators via platform_settings.
 */
export function getFreshnessLevel(
  isoDate: string | Date,
  recentMaxDays = 3,
  outdatedMinDays = 14,
  nowMs?: number
): FreshnessLevel {
  if (nowMs === undefined) return 'recent';
  const updated = typeof isoDate === 'string' ? new Date(isoDate).getTime() : isoDate.getTime();
  const diffDays = (nowMs - updated) / (1000 * 60 * 60 * 24);
  if (diffDays <= recentMaxDays) return 'recent';
  if (diffDays < outdatedMinDays) return 'days_ago';
  return 'outdated';
}
