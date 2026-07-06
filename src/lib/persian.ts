// Persian numeral conversion
export function toPersianNums(n: number | string): string {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']
  return String(n).replace(/\d/g, (d) => persianDigits[parseInt(d)])
}

// Format currency in Tomans with Persian digits
export function formatToman(amount: number): string {
  const formatted = amount.toLocaleString('en-US')
  return toPersianNums(formatted) + ' تومان'
}

// Format date in Persian
export function formatPersianDate(dateStr: string): string {
  // Simple display format for mock data
  return toPersianNums(dateStr)
}

// Persian month names
export const PERSIAN_MONTHS = [
  'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
  'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
]

export function getPersianMonth(index: number): string {
  return PERSIAN_MONTHS[index % 12]
}
