"use client";

import { Week } from "../../types/studyTypes";
import {
  calculateWeekProgress,
  getTotals,
  getCategoryTotals,
  computeLevel,
  computeBurnout,
} from "../../utils/progressCalculations";
import { useStudyState } from "../../hooks/useStudyState";

type Props = {
  week: Week;
  weeks: Week[];
};

export default function ProgressPanel({ week, weeks }: Props) {
  const { xpInfo, streakInfo, energyLog, mode } = useStudyState();
  const weekProgress = calculateWeekProgress(week);
  const totals = getTotals(weeks);
  const categories = getCategoryTotals(weeks);
  const levelInfo = computeLevel(xpInfo.totalXP);
  const burnout = computeBurnout(weeks, energyLog, mode);

  return (
    <aside className="progress-panel">
      <div className="progress-panel__card">
        <p className="eyebrow">Progresso da semana</p>
        <div className="progress-circle">
          <div className="progress-value">{weekProgress}%</div>
          <div className="progress-bar" style={{ width: `${weekProgress}%` }} />
        </div>
        <div className="progress-meta">
          <span>Progresso da Semana {week.id}</span>
          <span>{weekProgress}% concluido</span>
        </div>
      </div>

      <div className="progress-panel__card">
        <p className="eyebrow">Nivel & XP</p>
        <div className="progress-meta">
          <strong>Nivel: {levelInfo.level}</strong>
          <span>XP: {levelInfo.xpCurrent} / {levelInfo.xpToNext}</span>
        </div>
        <div className="bar">
          <span style={{ width: `${(levelInfo.xpCurrent / levelInfo.xpToNext) * 100}%` }} />
        </div>
      </div>

      <div className="progress-panel__card">
        <p className="eyebrow">Streak & Burnout</p>
        <div className="progress-meta">
          <span>Dias seguidos: {streakInfo.streak}</span>
          <span className={`badge burnout-${burnout.level}`}>Risco: {burnout.level}</span>
        </div>
      </div>

      <div className="progress-panel__card">
        <p className="eyebrow">Categorias</p>
        <div className="energy-bars">
          {(["DNC", "SEBRAE", "EVG"] as const).map((key) => {
            const total = categories[key].total || 1;
            const pct = Math.round((categories[key].completed / total) * 100);
            const label = key === "DNC" ? "Produto / DNC" : key === "SEBRAE" ? "Negocios / SEBRAE" : "Soft Skills / EVG";
            return (
              <div key={key} className="energy-bars__row">
                <span>{label}</span>
                <div className="bar">
                  <span style={{ width: `${pct}%` }} className={`origin-${key.toLowerCase()}`} />
                </div>
                <span className="muted">{pct}%</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="progress-panel__card">
        <p className="eyebrow">Totais</p>
        <div className="progress-meta">
          <span>{totals.totalTasks} tarefas planejadas</span>
          <span>{totals.completedTasks} concluidas</span>
        </div>
        <div className="progress-meta">
          <span>Horas prev.: {(totals.plannedMinutes / 60).toFixed(1)}</span>
          <span>Horas concl.: {(totals.completedMinutes / 60).toFixed(1)}</span>
        </div>
      </div>
    </aside>
  );
}

