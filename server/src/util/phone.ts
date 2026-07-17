// Normalise Bangladeshi mobile numbers to E.164 (+8801XXXXXXXXX).
// Accepts: 01712345678, 1712345678, 8801712345678, +8801712345678.
export function normalizeBdPhone(input: string): string | null {
  const digits = input.replace(/[^\d]/g, '');
  let d = digits;
  if (d.startsWith('880')) d = d.slice(3);
  else if (d.startsWith('0')) d = d.slice(1);
  // Bangladeshi mobile: 10 digits starting with 1 (operator prefix 3/4/5/6/7/8/9).
  if (!/^1[3-9]\d{8}$/.test(d)) return null;
  return `+880${d}`;
}
