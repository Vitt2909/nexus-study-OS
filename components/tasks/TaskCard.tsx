"use client";

import { Task } from "../../types/studyTypes";
import { getDurationMinutes } from "../../utils/progressCalculations";

type Props = {
  task: Task;
  onToggle: () => void;
};

const originColor: Record<Task["origin"], string> = {
  DNC: "#2563EB",
  SEBRAE: "#F97316",
  EVG: "#22C55E",
};

export default function TaskCard({ task, onToggle }: Props) {
  const duration = Math.max(1, Math.round(getDurationMinutes(task) / 60 * 10) / 10);

  return (
    <article className={`task-card origin-${task.origin.toLowerCase()} ${task.completed ? "is-done" : ""}`}>
      <div className="task-card__header">
        <label className="task-checkbox">
          <input type="checkbox" checked={Boolean(task.completed)} onChange={onToggle} />
          <span />
        </label>
        <div className="task-info">
          <div className="task-meta-row">
            <span className="chip" style={{ color: originColor[task.origin], borderColor: originColor[task.origin] }}>
              {task.origin}
            </span>
            <span className="chip ghost">{duration}h</span>
          </div>
          <h4>{task.title}</h4>
          {task.description && <p className="muted small">{task.description}</p>}
        </div>
        <button className="ghost icon-btn" title="Assistente">
          *
        </button>
      </div>
      <footer className="task-card__meta">
        <span>{task.startTime} - {task.endTime}</span>
        {task.rescheduled && <span className="chip ghost">REMARCADA</span>}
      </footer>
    </article>
  );
}
