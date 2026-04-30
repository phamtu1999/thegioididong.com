/**
 * Format number to Vietnamese currency format
 * @param value - Number to format
 * @param showCurrency - Whether to show ₫ symbol (default: true)
 * @returns Formatted string (e.g., "1.000.000 ₫")
 */
export function formatCurrency(value: number | string | null | undefined, showCurrency: boolean = true): string {
  if (value === null || value === undefined || value === '') {
    return showCurrency ? '0 ₫' : '0';
  }

  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  
  if (isNaN(numValue)) {
    return showCurrency ? '0 ₫' : '0';
  }

  // Format with dot as thousand separator
  const formatted = numValue.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  
  return showCurrency ? `${formatted} ₫` : formatted;
}

/**
 * Parse Vietnamese currency string to number
 * @param value - String to parse (e.g., "1.000.000" or "1.000.000 ₫")
 * @returns Number value
 */
export function parseCurrency(value: string): number {
  if (!value) return 0;
  
  // Remove dots and currency symbol
  const cleaned = value.replace(/\./g, '').replace(/₫/g, '').trim();
  const parsed = parseFloat(cleaned);
  
  return isNaN(parsed) ? 0 : parsed;
}

/**
 * Format number with thousand separator (no currency)
 * @param value - Number to format
 * @returns Formatted string (e.g., "1.000.000")
 */
export function formatNumber(value: number | string | null | undefined): string {
  return formatCurrency(value, false);
}
