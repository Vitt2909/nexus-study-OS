"use client";

import { Day } from "../../types/studyTypes";
import TaskCard from "../tasks/TaskCard";
import { useStudyState } from "../../hooks/useStudyState";

type Props = {
  day: Day;
  weekLabel: string;
  onToggleTask: (taskId: string) => void;
  onReschedule: (dayName: string) => void;
};

export default function DayColumn({ day, weekLabel, onToggleTask, onReschedule }: Props) {
  const { energyLog } = useStudyState();
  const headerRange = "Manha 09:00-12:00 | Tarde 15:00-18:00";
  const energy = energyLog[day.date];

  return (
    <div className={`day-column card-appear${day.missed ? " is-missed" : ""}`}>
      <header className="day-column__header">
        <div>
          <p className="eyebrow">{weekLabel}</p>
          <strong>{day.name}</strong>
          <span className="muted small">{headerRange}</span>
        </div>
        <div className="day-actions">
          {energy && <span className={`chip ghost energy-${energy}`}>{energy}</span>}
          <button className="ghost" onClick={() => onReschedule(day.name)}>Nao estudei hoje</button>
        </div>
      </header>

      {day.tasks.length ? (
        <div className="task-stack">
          {day.tasks.map((task, idx) => (
            <TaskCard key={task.id} task={task} onToggle={() => onToggleTask(task.id)} appearDelay={idx * 40} />
          ))}
        </div>
      ) : (
        <div className="empty">Sem tarefas ou remarcadas.</div>
      )}
    </div>
  );
}
