import { Week } from "../types/studyTypes";

export function parseTxtToWeeks(text: string, totalWeeks = 8, startDate = "2025-02-03"): Week[] {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const tasks = [] as any[];
  let currentWeek = 1;
  let currentDay = "Segunda";

  const dayAliases: Record<string, string> = {
    "TERCA-FEIRA": "Terca",
    "QUARTA-FEIRA": "Quarta",
    "QUINTA-FEIRA": "Quinta",
    "SEXTA-FEIRA": "Sexta",
    "SEGUNDA-FEIRA": "Segunda",
    TERCA: "Terca",
    QUARTA: "Quarta",
    QUINTA: "Quinta",
    SEXTA: "Sexta",
    SEGUNDA: "Segunda",
  };

  lines.forEach((line, idx) => {
    const parts = line.split(";").map((p) => p.trim());
    if (parts.length >= 7) {
      const [weekNumber, dayOfWeek, startTime, endTime, origin, title, description] = parts;
      tasks.push({
        id: `txt-${idx}`,
        weekNumber: Number(weekNumber) || currentWeek,
        dayOfWeek,
        startTime,
        endTime,
        origin: origin as any,
        title,
        description,
      });
      return;
    }

    const weekMatch = line.match(/semana\s+(\d+)/i);
    if (weekMatch) {
      currentWeek = Number(weekMatch[1]) || currentWeek;
      return;
    }

    const upper = line.toUpperCase();
    const foundDay = Object.keys(dayAliases).find((key) => upper.includes(key));
    if (foundDay) {
      currentDay = dayAliases[foundDay];
      return;
    }

    const taskMatch = line.match(/(\d{1,2}:\d{2})\s*[-]\s*(\d{1,2}:\d{2}).*?(DNC|SEBRAE|EVG)/i);
    if (taskMatch) {
      const [, start, end, origin] = taskMatch;
      const title = line.replace(taskMatch[0], "").trim() || `${origin} Bloco`;
      tasks.push({
        id: `txt-${idx}`,
        weekNumber: currentWeek,
        dayOfWeek: currentDay,
        startTime: start,
        endTime: end,
        origin: origin.toUpperCase() as any,
        title,
        description: line,
      });
    }
  });

  return buildWeeksFromTasks(tasks, totalWeeks, startDate);
}

import { buildWeeksFromTasks } from "./scheduleBuilder";
