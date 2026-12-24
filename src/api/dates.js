const DAY = 24 * 60 * 60 * 1000;

// La API envía las fechas como dd/mm/aaaa
function parse(text) {
  const [day, month, year] = text.split('/').map(Number);
  return new Date(year, month - 1, day);
}

export function shortDate(text) {
  if (!text) return '';
  return parse(text).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function longDate(text) {
  return parse(text).toLocaleDateString('es', { day: 'numeric', month: 'long' });
}

// Negativo si la fecha ya pasó
export function daysUntil(text) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((parse(text) - today) / DAY);
}

export function countDays(amount) {
  return amount === 1 ? '1 día' : `${amount} días`;
}
