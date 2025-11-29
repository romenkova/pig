export function capitalize(str: string) {
  if (typeof str !== 'string' || !str) return '';
  return String(str).charAt(0).toUpperCase() + String(str).slice(1);
}
