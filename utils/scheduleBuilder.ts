import { Task, Week } from '../types/studyTypes';
import { buildDaysWithDates } from './dateHelpers';

const weekdays = ['Segunda', 'Terca', 'Quarta', 'Quinta', 'Sexta'];

export function buildWeeksFromTasks(tasks: Task[], totalWeeks: number, startDate: string): Week[] {
  const weeks: Week[] = [];
  const start = new Date(startDate);

  for (let w = 0; w < totalWeeks; w += 1) {
    const weekNumber = w + 1;
    const weekTasks = tasks.filter((task) => task.weekNumber === weekNumber);
    const weekStart = addDays(start, w * 7);
    const days = buildDaysWithDates(weekStart, weekdays).map((day) => ({
      ...day,
      tasks: weekTasks.filter((t) => t.dayOfWeek === day.name).map((t) => ({ ...t })),
    }));

    weeks.push({
      id: weekNumber,
      label: `Semana ${weekNumber}`,
      focus: `Foco da semana ${weekNumber}`,
      days,
    });
  }

  return weeks;
}

function addDays(base: Date, days: number) {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d;
}

