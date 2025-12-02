"use client";

import { createContext, useCallback, useMemo, useState } from "react";
import { defaultWeeks } from "../data/defaultSchedule";
import { useLocalStorage } from "../hooks/useLocalStorage";
import {
  EnergyLevel,
  EnergyLog,
  OperationMode,
  StudyContextValue,
  Week,
  XpInfo,
  StreakInfo,
} from "../types/studyTypes";
import { buildWeeksFromTasks } from "../utils/scheduleBuilder";

const XP_BY_ORIGIN: Record<string, number> = {
  DNC: 30,
  SEBRAE: 20,
  EVG: 25,
};

const MODE_MULTIPLIER: Record<OperationMode, number> = {
  normal: 1,
  guerra: 1.2,
  ferias: 0.8,
  manutencao: 0.9,
};

const STORAGE_KEYS = {
  weeks: "nexus-weeks-v2",
  completed: "nexus-completed-v2",
  mode: "nexus-mode-v2",
  energy: "nexus-energy-v2",
  xp: "nexus-xp-v2",
  streak: "nexus-streak-v2",
};

export const StudyContext = createContext<StudyContextValue | undefined>(undefined);

type Props = { children: React.ReactNode };

export function StudyProvider({ children }: Props) {
  const [weeks, setWeeks] = useLocalStorage<Week[]>(STORAGE_KEYS.weeks, defaultWeeks);
  const [activeWeekId, setActiveWeekId] = useState<number>(defaultWeeks[0]?.id ?? 1);
  const [completedList, setCompletedList] = useLocalStorage<string[]>(STORAGE_KEYS.completed, []);
  const [mode, setMode] = useLocalStorage<OperationMode>(STORAGE_KEYS.mode, "normal");
  const [energyLog, setEnergyLog] = useLocalStorage<EnergyLog>(STORAGE_KEYS.energy, {} as EnergyLog);
  const [xpInfo, setXpInfo] = useLocalStorage<XpInfo>(STORAGE_KEYS.xp, { totalXP: 0 });
  const [streakInfo, setStreakInfo] = useLocalStorage<StreakInfo>(STORAGE_KEYS.streak, {
    streak: 0,
  });

  const completedTasks = useMemo(() => new Set(completedList), [completedList]);

  const setEnergyForDate = useCallback(
    (date: string, energy: EnergyLevel) => {
      setEnergyLog((prev) => ({ ...prev, [date]: energy }));
    },
    [setEnergyLog]
  );

  const setActiveWeek = useCallback((id: number) => {
    setActiveWeekId(id);
  }, []);

  const findTaskDate = useCallback(
    (taskId: string) => {
      for (const week of weeks) {
        for (const day of week.days) {
          if (day.tasks.some((t) => t.id === taskId)) return day.date;
        }
      }
      return undefined;
    },
    [weeks]
  );

  const updateStreak = useCallback(
    (taskId: string, adding: boolean) => {
      if (!adding) return; // streak only grows when adding completions
      const date = findTaskDate(taskId);
      if (!date) return;
      setStreakInfo((prev) => {
        const today = new Date(date);
        const last = prev.lastStudyDate ? new Date(prev.lastStudyDate) : undefined;
        let streak = prev.streak || 0;
        if (!last) {
          streak = 1;
        } else {
          const diffDays = Math.round((today.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
          if (diffDays === 0) {
            streak = prev.streak || 1;
          } else if (diffDays === 1) {
            streak = (prev.streak || 0) + 1;
          } else {
            streak = 1;
          }
        }
        return { streak, lastStudyDate: date };
      });
    },
    [findTaskDate, setStreakInfo]
  );

  const toggleTask = useCallback(
    (taskId: string) => {
      const isCompleted = completedTasks.has(taskId);
      setCompletedList((prev) =>
        isCompleted ? prev.filter((id) => id !== taskId) : [...new Set([...prev, taskId])]
      );

      // Update completion flag inside weeks for UI
      setWeeks((prevWeeks) =>
        prevWeeks.map((week) => ({
          ...week,
          days: week.days.map((day) => ({
            ...day,
            tasks: day.tasks.map((task) =>
              task.id === taskId ? { ...task, completed: !isCompleted } : task
            ),
          })),
        }))
      );

      const taskMeta = findTaskMeta(weeks, taskId);
      if (taskMeta) {
        const baseXP = XP_BY_ORIGIN[taskMeta.origin] ?? 10;
        const delta = Math.round(baseXP * MODE_MULTIPLIER[mode]);
        setXpInfo((prev) => ({
          totalXP: Math.max(0, prev.totalXP + (isCompleted ? -delta : delta)),
        }));
      }

      updateStreak(taskId, !isCompleted);
    },
    [completedTasks, setCompletedList, setWeeks, mode, updateStreak, weeks]
  );

  const rescheduleDay = useCallback(
    (weekId: number, dayName: string, strategy: "distribute" | "saturday") => {
      setWeeks((prev) => {
        const next = structuredClone(prev);
        const week = next.find((w) => w.id === weekId);
        if (!week) return prev;
        const day = week.days.find((d) => d.name === dayName);
        if (!day) return prev;
        const tasksToMove = day.tasks.map((t) => ({ ...t, rescheduled: true }));
        day.tasks = [];
        day.missed = true;

        if (strategy === "saturday") {
          let saturday = week.days.find((d) => d.name === "Sabado");
          if (!saturday) {
            saturday = {
              name: "Sabado",
              date: day.date,
              tasks: [],
            };
            week.days.push(saturday);
          }
          saturday.tasks.push(...tasksToMove);
        } else {
          const remaining = week.days.filter(
            (d) => d.name !== dayName && !d.name.includes("Sabado")
          );
          remaining.forEach((d, index) => {
            if (tasksToMove[index]) d.tasks.push(tasksToMove[index]);
          });
          // push leftovers to last day
          if (tasksToMove.length > remaining.length && remaining.length) {
            remaining[remaining.length - 1].tasks.push(
              ...tasksToMove.slice(remaining.length)
            );
          }
        }
        return next;
      });
    },
    [setWeeks]
  );

  const loadFromTxt = useCallback(
    (text: string) => {
      const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      const tasks = [];
      let currentWeek = 1;
      let currentDay = "Segunda";

      const dayAliases: Record<string, string> = {
        "SEGUNDA-FEIRA": "Segunda",
        "TERCA-FEIRA": "Terca",
        "TERCA-FEIRA": "Terca",
        "QUARTA-FEIRA": "Quarta",
        "QUINTA-FEIRA": "Quinta",
        "SEXTA-FEIRA": "Sexta",
        SEGUNDA: "Segunda",
        TERCA: "Terca",
        TERCA: "Terca",
        QUARTA: "Quarta",
        QUINTA: "Quinta",
        SEXTA: "Sexta",
      };

      lines.forEach((line, idx) => {
        const semicolonParts = line.split(";").map((p) => p.trim());
        if (semicolonParts.length >= 7) {
          const [weekNumber, dayOfWeek, startTime, endTime, origin, title, description] = semicolonParts;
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

        const dayMatch = line.toUpperCase();
        const foundDay = Object.keys(dayAliases).find((key) => dayMatch.includes(key));
        if (foundDay) {
          currentDay = dayAliases[foundDay];
          return;
        }

        const taskMatch = line.match(/(\d{1,2}:\d{2})\s*[-]\\s*(\d{1,2}:\d{2}).*?(DNC|SEBRAE|EVG)/i);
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

      const weeksFromTxt = buildWeeksFromTasks(tasks, 8, "2025-02-03");
      setWeeks(weeksFromTxt);
      setCompletedList([]);
      setXpInfo({ totalXP: 0 });
      setStreakInfo({ streak: 0 });
    },
    [setWeeks, setCompletedList, setXpInfo, setStreakInfo]
  );

  const resetState = useCallback(() => {
    setWeeks(defaultWeeks);
    setCompletedList([]);
    setXpInfo({ totalXP: 0 });
    setStreakInfo({ streak: 0 });
    setEnergyLog({});
    setMode("normal");
    setActiveWeekId(defaultWeeks[0]?.id ?? 1);
  }, [setActiveWeekId, setWeeks, setCompletedList, setXpInfo, setStreakInfo, setEnergyLog, setMode]);

  const activeWeek = useMemo(
    () => weeks.find((week) => week.id === activeWeekId),
    [weeks, activeWeekId]
  );

  const value = useMemo<StudyContextValue>(
    () => ({
      weeks,
      activeWeekId,
      activeWeek,
      mode,
      setMode,
      energyLog,
      setEnergyForDate,
      completedTasks,
      toggleTask,
      setActiveWeek,
      streakInfo,
      xpInfo,
      resetState,
      loadFromTxt,
      rescheduleDay,
    }),
    [weeks, activeWeekId, activeWeek, mode, energyLog, setEnergyForDate, completedTasks, toggleTask, streakInfo, xpInfo, resetState, loadFromTxt, rescheduleDay]
  );

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
}

function findTaskMeta(weeks: Week[], taskId: string) {
  for (const week of weeks) {
    for (const day of week.days) {
      const task = day.tasks.find((t) => t.id === taskId);
      if (task) return task;
    }
  }
  return undefined;
}

