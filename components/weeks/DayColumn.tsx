"use client";

import { Day } from "../../types/studyTypes";
import TaskCard from "../tasks/TaskCard";

type Props = {
  day: Day;
  weekLabel: string;
  onToggleTask: (taskId: string) => void;
  onReschedule: (dayName: string) => void;
};

export default function DayColumn({ day, weekLabel, onToggleTask, onReschedule }: Props) {
  const headerRange = "Bloco manha 09:00-12:00 | Bloco tarde 15:00-18:00";

  return (
    <div className={`day-column card-appear${day.missed ? " is-missed" : ""}`}>
      <header className="day-column__header">
        <div>
          <p className="eyebrow">{weekLabel}</p>
          <strong>
            {day.name} - {day.date}
          </strong>
          <span className="muted small">{headerRange}</span>
        </div>
        <button className="ghost" onClick={() => onReschedule(day.name)}>Nao estudei hoje</button>
      </header>

      {day.tasks.length ? (
        <div className="task-stack">
          {day.tasks.map((task) => (
            <TaskCard key={task.id} task={task} onToggle={() => onToggleTask(task.id)} />
          ))}
        </div>
      ) : (
        <div className="empty">Sem tarefas ou remarcadas.</div>
      )}
    </div>
  );
}
