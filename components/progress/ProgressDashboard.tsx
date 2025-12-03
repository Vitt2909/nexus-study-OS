"use client";

import { useMemo, useState } from "react";
import { useStudyState } from "../../hooks/useStudyState";
import {
  calculateWeekProgress,
  getTotals,
  getCategoryTotals,
  computeLevel,
  computeBurnout,
} from "../../utils/progressCalculations";

export default function ProgressDashboard() {
  const { weeks, activeWeek, xpInfo, streakInfo, energyLog, mode } = useStudyState();
  const [showBurnout, setShowBurnout] = useState(false);
  const totals = useMemo(() => getTotals(weeks), [weeks]);
  const categories = useMemo(() => getCategoryTotals(weeks), [weeks]);
  const levelInfo = useMemo(() => computeLevel(xpInfo.totalXP), [xpInfo.totalXP]);
  const burnout = useMemo(() => computeBurnout(weeks, energyLog, mode), [weeks, energyLog, mode]);
  const weekProgress = activeWeek ? calculateWeekProgress(activeWeek) : 0;

  const weekXpGain = useMemo(() => {
    if (!activeWeek) return 0;
    return activeWeek.days.flatMap((d) => d.tasks).filter((t) => t.completed).reduce((acc, t) => {
      if (t.origin === "DNC") return acc + 30;
      if (t.origin === "SEBRAE") return acc + 20;
      if (t.origin === "EVG") return acc + 25;
      return acc + 10;
    }, 0);
  }, [activeWeek]);

  return (
    <section className="progress-dashboard view-animate">
      <div className="progress-grid">
        <div className="card">
          <header className="card-head">
            <div>
              <p className="eyebrow">Nivel atual</p>
              <h3>Nivel {levelInfo.level}</h3>
              <span className="muted">Faltam {levelInfo.xpToNext - levelInfo.xpCurrent} XP para o proximo nivel</span>
            </div>
          </header>
          <div className="bar large">
            <span style={{ width: `${(levelInfo.xpCurrent / levelInfo.xpToNext) * 100}%` }} />
          </div>
          <div className="meta-row">
            <span>XP total: {xpInfo.totalXP}</span>
            <span>Progresso: {((levelInfo.xpCurrent / levelInfo.xpToNext) * 100).toFixed(0)}%</span>
          </div>
          <div className="sparkline">
            <span className="muted small">XP ganho esta semana: {weekXpGain}</span>
            <div className="bar">
              <span style={{ width: `${Math.min(100, weekXpGain / 10)}%` }} />
            </div>
          </div>
        </div>

        <div className="card">
          <p className="eyebrow">Streak & Burnout</p>
          <h3>Ofensiva: {streakInfo.streak} dias seguidos</h3>
          <div className="meta-row">
            <button className={`badge burnout-${burnout.level}`} onClick={() => setShowBurnout((v) => !v)}>
              Risco: {burnout.score}/10 ({burnout.level})
            </button>
            <span className="muted">Energia baixa recente aumenta risco</span>
          </div>
          {showBurnout && (
            <p className="muted small">
              Regra: horas concluidas nos ultimos 7 dias + modo + energia. Sugerido: dormir, reduzir modo, priorizar SEBRAE leve.
            </p>
          )}
          <div className="meta-row">
            <span>Semana ativa: {activeWeek?.label ?? "-"}</span>
            <span>Progresso: {weekProgress}%</span>
          </div>
        </div>

        <div className="card">
          <p className="eyebrow">Distribuicao de tempo</p>
          <div className="category-bars">
            {(["DNC", "SEBRAE", "EVG"] as const).map((key) => {
              const total = categories[key].total || 1;
              const pct = Math.round((categories[key].completed / total) * 100);
              const label = key === "DNC" ? "Produto (DNC)" : key === "SEBRAE" ? "Negocios (SEBRAE)" : "Soft Skills (EVG)";
              return (
                <div key={key} className="category-row">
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
      </div>

      <div className="card">
        <header className="card-head">
          <div>
            <p className="eyebrow">Progresso geral</p>
            <h3>{totals.completedTasks} / {totals.totalTasks} tarefas concluidas</h3>
            <span className="muted">Horas concluidas: {(totals.completedMinutes / 60).toFixed(1)}h de {(totals.plannedMinutes / 60).toFixed(1)}h</span>
          </div>
        </header>
        <div className="meta-row">
          <span>Tarefas semana ativa: {activeWeek ? activeWeek.days.reduce((a,d)=>a+d.tasks.length,0) : 0}</span>
          <span>Semanas: {weeks.length}</span>
        </div>
      </div>
    </section>
  );
}
