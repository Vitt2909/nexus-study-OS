export function formatDayLabel(date: string, fallback: string) {
  if (!date) return fallback;
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return fallback;
  return parsed.toLocaleDateString('pt-BR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

export function getWeekRange(weekDates: string[]) {
  const [first, ...rest] = weekDates;
  if (!first) return '';
  const last = rest[rest.length - 1] ?? first;
  const start = new Date(first);
  const end = new Date(last);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return '';
  const formatter = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short' });
  return `${formatter.format(start)} - ${formatter.format(end)}`;
}

export function buildDaysWithDates(startDate: Date, weekdays: string[]) {
  const days = [];
  for (let i = 0; i < weekdays.length; i += 1) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);
    days.push({
      name: weekdays[i],
      date: date.toISOString().split('T')[0],
      tasks: [],
    });
  }
  return days;
}

