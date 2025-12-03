"use client";

import { useMemo } from "react";
import { useStudyState } from "../../hooks/useStudyState";
import { calculateWeekProgress, getTotals } from "../../utils/progressCalculations";
import { useState } from "react";

type Filter = "all" | "lt50" | "gt80";

export default function MonitorView() {
  const { weeks } = useStudyState();
  const [filter, setFilter] = useState<Filter>("all");
  const totals = useMemo(() => getTotals(weeks), [weeks]);

  const completedWeeks = weeks.filter((week) => calculateWeekProgress(week) === 100).length;

  const filteredWeeks = weeks.filter((week) => {
    const pct = calculateWeekProgress(week);
    if (filter === "lt50") return pct < 50;
    if (filter === "gt80") return pct > 80;
    return true;
  });

  return (
    <section className="monitor-view view-animate">
      <header className="monitor-view__header">
        <div>
          <p className="eyebrow">Area do Monitor</p>
          <h2>Panorama das semanas</h2>
          <span className="muted">{totals.totalTasks} tarefas - {totals.completedTasks} concluidas</span>
        </div>
        <div className="header-block">
          <label className="muted small">Filtro rapido</label>
          <select value={filter} onChange={(e) => setFilter(e.target.value as Filter)}>
            <option value="all">Todas</option>
            <option value="lt50">Menos de 50%</option>
            <option value="gt80">Mais de 80%</option>
          </select>
        </div>
      </header>

      <div className="summary-grid">
        <div className="card">
          <p className="eyebrow">Progresso geral</p>
          <h3>{totals.completionRate}%</h3>
          <span className="muted">{totals.completedTasks} de {totals.totalTasks} tarefas</span>
        </div>
        <div className="card">
          <p className="eyebrow">Semanas concluidas</p>
          <h3>{completedWeeks}</h3>
          <span className="muted">de {weeks.length} semanas</span>
        </div>
        <div className="card">
          <p className="eyebrow">Horas</p>
          <h3>{(totals.completedMinutes / 60).toFixed(1)}h</h3>
          <span className="muted">de {(totals.plannedMinutes / 60).toFixed(1)}h previstas</span>
        </div>
      </div>

      <div className="monitor-grid">
        {filteredWeeks.map((week) => {
          const progress = calculateWeekProgress(week);
          const hoursPlanned = week.days.reduce(
            (acc, day) => acc + day.tasks.reduce((m, t) => m + (t.durationMinutes ?? 60), 0),
            0
          );
          const hoursDone = week.days.reduce(
            (acc, day) =>
              acc +
              day.tasks
                .filter((t) => t.completed)
                .reduce((m, t) => m + (t.durationMinutes ?? 60), 0),
            0
          );
          const totalTasks = week.days.reduce((acc, day) => acc + day.tasks.length, 0);
          const completed = week.days.reduce((acc, day) => acc + day.tasks.filter((t) => t.completed).length, 0);
          return (
            <article key={week.id} className="monitor-card card-appear">
              <div className="monitor-card__head">
                <p className="eyebrow">{week.label}</p>
                <strong>{progress}%</strong>
              </div>
              <p className="muted">{week.focus}</p>
              <div className="bar">
                <span style={{ width: `${progress}%` }} />
              </div>
              <div className="monitor-card__meta">
                <span>{week.days.length} dias</span>
                <span>{completed}/{totalTasks} tarefas</span>
                <span>{(hoursDone / 60).toFixed(1)}h / {(hoursPlanned / 60).toFixed(1)}h</span>
              </div>
            </article>
          );
        })}
      </div>

      <div className="monitor-table card">
        <div className="monitor-table__header">
          <span>Semana</span>
          <span>Tarefas</span>
          <span>Concluidas</span>
          <span>%</span>
          <span>Horas prev.</span>
          <span>Horas concl.</span>
        </div>
        {filteredWeeks.map((week) => {
          const totalTasks = week.days.reduce((acc, day) => acc + day.tasks.length, 0);
          const completed = week.days.reduce((acc, day) => acc + day.tasks.filter((t) => t.completed).length, 0);
          const pct = totalTasks ? Math.round((completed / totalTasks) * 100) : 0;
          const hoursPlanned = week.days.reduce(
            (acc, day) => acc + day.tasks.reduce((m, t) => m + (t.durationMinutes ?? 60), 0),
            0
          );
          const hoursDone = week.days.reduce(
            (acc, day) =>
              acc +
              day.tasks
                .filter((t) => t.completed)
                .reduce((m, t) => m + (t.durationMinutes ?? 60), 0),
            0
          );
          return (
            <div key={`row-${week.id}`} className="monitor-table__row">
              <span>{week.label}</span>
              <span>{totalTasks}</span>
              <span>{completed}</span>
              <span>{pct}%</span>
              <span>{(hoursPlanned / 60).toFixed(1)}h</span>
              <span>{(hoursDone / 60).toFixed(1)}h</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
