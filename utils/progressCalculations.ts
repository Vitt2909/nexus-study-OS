import { Day, EnergyLog, Task, Week } from "../types/studyTypes";

export function calculateDayProgress(day: Day): number {
  const total = day.tasks.length;
  if (!total) return 0;
  const completed = day.tasks.filter((task) => task.completed).length;
  return Math.round((completed / total) * 100);
}

export function calculateWeekProgress(week: Week): number {
  const tasks = week.days.flatMap((day) => day.tasks);
  if (!tasks.length) return 0;
  const completed = tasks.filter((task) => task.completed).length;
  return Math.round((completed / tasks.length) * 100);
}

export function getTotals(weeks: Week[]) {
  const totals = weeks.reduce(
    (acc, week) => {
      week.days.forEach((day) => {
        acc.totalDays += 1;
        if (day.missed) acc.missedDays += 1;
        acc.totalTasks += day.tasks.length;
        acc.completedTasks += day.tasks.filter((t) => t.completed).length;
        acc.plannedMinutes += day.tasks.reduce((m, t) => m + getDurationMinutes(t), 0);
        acc.completedMinutes += day.tasks
          .filter((t) => t.completed)
          .reduce((m, t) => m + getDurationMinutes(t), 0);
      });
      return acc;
    },
    { totalDays: 0, missedDays: 0, totalTasks: 0, completedTasks: 0, plannedMinutes: 0, completedMinutes: 0 }
  );

  return {
    ...totals,
    completionRate: totals.totalTasks
      ? Math.round((totals.completedTasks / totals.totalTasks) * 100)
      : 0,
  };
}

export function getCategoryTotals(weeks: Week[]) {
  return weeks.reduce(
    (acc, week) => {
      week.days.forEach((day) => {
        day.tasks.forEach((task) => {
          acc[task.origin].total += 1;
          acc[task.origin].completed += task.completed ? 1 : 0;
        });
      });
      return acc;
    },
    {
      DNC: { total: 0, completed: 0 },
      SEBRAE: { total: 0, completed: 0 },
      EVG: { total: 0, completed: 0 },
    }
  );
}

export function computeLevel(totalXP: number) {
  const level = Math.floor(totalXP / 1000) + 1;
  const xpCurrent = totalXP % 1000;
  const xpToNext = 1000;
  return { level, xpCurrent, xpToNext };
}

export function computeBurnout(weeks: Week[], energyLog: EnergyLog, mode: string) {
  // horas concluidas ultimos 7 dias
  const today = new Date();
  let score = 0;
  weeks.forEach((week) => {
    week.days.forEach((day) => {
      const d = new Date(day.date);
      const diff = (today.getTime() - d.getTime()) / (1000 * 60 * 60 * 24);
      if (diff >= 0 && diff <= 7) {
        const hours = day.tasks
          .filter((t) => t.completed)
          .reduce((acc, t) => acc + getDurationMinutes(t) / 60, 0);
        if (hours >= 2) score += 1;
        if (hours >= 4) score += 1;
      }
    });
  });

  // fator modo
  if (mode === "guerra") score += 2;
  if (mode === "normal") score += 1;
  if (mode === "manutencao") score -= 1;
  if (mode === "ferias") score -= 1;

  // energia ultimos 3 dias
  const dates = Object.keys(energyLog);
  const lowCount = dates.filter((date) => {
    const d = new Date(date);
    const diff = (today.getTime() - d.getTime()) / (1000 * 60 * 60 * 24);
    return diff >= 0 && diff <= 3 && energyLog[date] === "quebrado";
  }).length;
  if (lowCount >= 2) score += 3;

  let level: "baixo" | "moderado" | "alto" = "baixo";
  if (score >= 7) level = "alto";
  else if (score >= 4) level = "moderado";

  return { score, level };
}

export function getDurationMinutes(task: Task) {
  if (task.durationMinutes) return task.durationMinutes;
  const [sh, sm] = task.startTime.split(":").map(Number);
  const [eh, em] = task.endTime.split(":").map(Number);
  const start = sh * 60 + sm;
  const end = eh * 60 + em;
  return Math.max(0, end - start);
}

