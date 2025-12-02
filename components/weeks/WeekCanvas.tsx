"use client";

import { useMemo } from "react";
import { Week } from "../../types/studyTypes";
import { useStudyState } from "../../hooks/useStudyState";
import DayColumn from "./DayColumn";
import TaskLegend from "../tasks/TaskLegend";
import ProgressPanel from "../progress/ProgressPanel";
import { getWeekRange } from "../../utils/dateHelpers";

export default function WeekCanvas({ week }: { week: Week }) {
  const { toggleTask, rescheduleDay, weeks } = useStudyState();
  const range = useMemo(() => getWeekRange(week.days.map((d) => d.date)), [week.days]);

  return (
    <section className="week-canvas view-animate">
      <header className="week-canvas__header">
        <div>
          <p className="eyebrow">Agenda semanal</p>
          <h2>{week.focus}</h2>
          <span className="muted">{range}</span>
        </div>
        <TaskLegend />
      </header>

      <div className="week-canvas__body">
        <div className="week-grid">
          {week.days.map((day) => (
            <DayColumn
              key={day.name}
              day={day}
              weekLabel={week.label}
              onToggleTask={toggleTask}
              onReschedule={(name) => rescheduleDay(week.id, name, "distribute")}
            />
          ))}
        </div>
        <ProgressPanel week={week} weeks={weeks} />
      </div>
    </section>
  );
}
