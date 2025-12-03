"use client";

import { useEffect, useMemo, useState, ReactNode } from "react";
import { useStudyState } from "../hooks/useStudyState";
import { Day, Task } from "../types/studyTypes";
import { calculateDayProgress, calculateWeekProgress, getTotals, getDurationMinutes } from "../utils/progressCalculations";
import BackgroundCircles from "../components/layout/BackgroundCircles";

type Phase = "splash" | "agenda" | "focus-prep" | "focus-active";

export default function Page() {
  const { weeks, activeWeek, activeWeekId, setActiveWeek, toggleTask } = useStudyState();
  const [phase, setPhase] = useState<Phase>("splash");
  const [dayModalOpen, setDayModalOpen] = useState(false);
  const [selectedDayId, setSelectedDayId] = useState<string | null>(null);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [fullscreenWanted, setFullscreenWanted] = useState(true);
  const [hideChrome, setHideChrome] = useState(true);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [showSummary, setShowSummary] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setPhase("agenda"), 2400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (phase === "focus-active") {
      const start = Date.now();
      setElapsedMs(0);
      const tick = setInterval(() => setElapsedMs(Date.now() - start), 1000);
      return () => clearInterval(tick);
    }
  }, [phase]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (phase === "focus-active" && fullscreenWanted && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
    if (phase !== "focus-active" && document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  }, [phase, fullscreenWanted]);

  const selectedDay = useMemo(() => {
    if (!selectedDayId) return null;
    for (const week of weeks) {
      const found = week.days.find((d) => d.date === selectedDayId);
      if (found) return found;
    }
    return null;
  }, [weeks, selectedDayId]);

  const selectedTask = useMemo(() => {
    if (!selectedDay) return null;
    const byId = selectedTaskId ? selectedDay.tasks.find((t) => t.id === selectedTaskId) : undefined;
    return byId ?? selectedDay.tasks.find((t) => !t.completed) ?? selectedDay.tasks[0] ?? null;
  }, [selectedDay, selectedTaskId]);

  const totals = useMemo(() => getTotals(weeks), [weeks]);
  const weekProgress = useMemo(() => (activeWeek ? calculateWeekProgress(activeWeek) : 0), [activeWeek]);

  const todayDay = activeWeek?.days[0];
  const todaysHours = todayDay
    ? (todayDay.tasks.reduce((acc, task) => acc + getDurationMinutes(task), 0) / 60).toFixed(1)
    : "0";
  const activeCourses = activeWeek
    ? new Set(activeWeek.days.flatMap((d) => d.tasks.map((t) => t.origin))).size
    : 0;

  const handleOpenDay = (day: Day) => {
    setSelectedDayId(day.date);
    setSelectedTaskId(day.tasks.find((t) => !t.completed)?.id ?? day.tasks[0]?.id ?? null);
    setDayModalOpen(true);
  };

  const handleEnterFocus = (day: Day) => {
    if (!day.tasks.length) return;
    setSelectedDayId(day.date);
    setSelectedTaskId(day.tasks.find((t) => !t.completed)?.id ?? day.tasks[0]?.id ?? null);
    setPhase("focus-prep");
    setDayModalOpen(false);
  };

  const handleStartSession = () => {
    setPhase("focus-active");
    setShowSummary(false);
  };

  const handleEndSession = () => {
    setShowSummary(true);
  };

  const closeSummary = (markDone: boolean) => {
    if (markDone && selectedTask && !selectedTask.completed) {
      toggleTask(selectedTask.id);
    }
    setPhase("agenda");
    setShowSummary(false);
  };

  const goNextTask = () => {
    if (!selectedDay || !selectedTask) return;
    const idx = selectedDay.tasks.findIndex((t) => t.id === selectedTask.id);
    const remainder = selectedDay.tasks.slice(idx + 1);
    const next = remainder.find((t) => !t.completed) ?? remainder[0];
    if (next) setSelectedTaskId(next.id);
  };

  if (!weeks.length) {
    return <main className="page">Nenhum cronograma carregado.</main>;
  }

  return (
    <div className="bg-wrap">
      <BackgroundCircles variant="senary" />
      <OrnamentLayer />
      <div className={`nexus-shell ${phase === "focus-active" ? "is-focus" : ""}`}>
        {phase === "splash" && <SplashScreen />}

        {phase !== "splash" && (
          <>
            {phase === "agenda" && (
              <AgendaView
                weeks={weeks}
                activeWeekId={activeWeekId}
                activeWeek={activeWeek}
                totals={totals}
                weekProgress={weekProgress}
                todaysHours={todaysHours}
                activeCourses={activeCourses}
                onChangeWeek={setActiveWeek}
                onOpenDay={handleOpenDay}
                onEnterFocus={handleEnterFocus}
              />
            )}

            {phase === "focus-prep" && selectedDay && selectedTask && (
              <FocusPrep
                day={selectedDay}
                task={selectedTask}
                fullscreenWanted={fullscreenWanted}
                hideChrome={hideChrome}
                onToggleFullscreen={setFullscreenWanted}
                onToggleChrome={setHideChrome}
                onStart={handleStartSession}
                onBack={() => setPhase("agenda")}
              />
            )}

            {phase === "focus-active" && selectedDay && selectedTask && (
              <FocusRoom
                day={selectedDay}
                task={selectedTask}
                hideChrome={hideChrome}
                elapsedMs={elapsedMs}
                onEnd={handleEndSession}
                onMarkDone={() => toggleTask(selectedTask.id)}
                onNext={goNextTask}
              />
            )}
          </>
        )}

        {dayModalOpen && selectedDay && (
          <DayModal
            day={selectedDay}
            onClose={() => setDayModalOpen(false)}
            onToggleTask={toggleTask}
            onEnterFocus={() => {
              setDayModalOpen(false);
              setPhase("focus-prep");
            }}
          />
        )}

        {showSummary && selectedDay && selectedTask && (
          <SessionSummary
            day={selectedDay}
            task={selectedTask}
            elapsedMs={elapsedMs}
            onSelect={(mark) => closeSummary(mark)}
          />
        )}
      </div>
    </div>
  );
}

function SplashScreen() {
  return (
    <div className="splash-screen">
      <div className="splash-radar" />
      <div className="splash-logo">
        <span>NX</span>
      </div>
      <div className="splash-copy">
        <p>carregando ambiente de foco...</p>
        <small>otimizando sua semana de estudos</small>
      </div>
    </div>
  );
}

type AgendaProps = {
  weeks: ReturnType<typeof useStudyState>["weeks"];
  activeWeekId: number;
  activeWeek?: ReturnType<typeof useStudyState>["activeWeek"];
  totals: ReturnType<typeof getTotals>;
  weekProgress: number;
  todaysHours: string;
  activeCourses: number;
  onChangeWeek: (id: number) => void;
  onOpenDay: (day: Day) => void;
  onEnterFocus: (day: Day) => void;
};

function AgendaView({
  weeks,
  activeWeekId,
  activeWeek,
  totals,
  weekProgress,
  todaysHours,
  activeCourses,
  onChangeWeek,
  onOpenDay,
  onEnterFocus,
}: AgendaProps) {
  return (
    <main className="agenda-shell">
      <header className="nexus-header">
        <div className="brand">
          <div className="brand-mark">NX</div>
          <div>
            <p className="eyebrow">NEXUS STUDY OS</p>
            <h1>Sua semana de foco</h1>
          </div>
        </div>
        <div className="header-meta">
          <span className="pill ghost">Semana {activeWeek?.label ?? "Atual"}</span>
          <span className="pill ghost subtle">Hoje: {formatToday()}</span>
        </div>
      </header>

      <div className="week-selector">
        {weeks.map((week) => (
          <button
            key={week.id}
            className={`week-chip ${week.id === activeWeekId ? "is-active" : ""}`}
            onClick={() => onChangeWeek(week.id)}
          >
            <span>{week.label}</span>
            <small>{week.focus}</small>
          </button>
        ))}
      </div>

      <section className="quick-stats">
        <StatCard
          title="Horas previstas hoje"
          value={`${todaysHours}h`}
          hint="Distribuídas nos blocos do dia."
          icon={<IconClock />}
        />
        <StatCard
          title="Cursos ativos"
          value={activeCourses}
          hint="Origem das tarefas desta semana."
          icon={<IconStack />}
        />
        <StatCard
          title="Progresso da semana"
          value={`${weekProgress}%`}
          hint={`${totals.completedTasks} de ${totals.totalTasks} tarefas`}
          icon={<IconProgress />}
        />
      </section>

      <section className="day-grid">
        {activeWeek?.days.map((day) => (
          <DayCard key={day.date} day={day} onOpen={() => onOpenDay(day)} onEnterFocus={() => onEnterFocus(day)} />
        ))}
      </section>
    </main>
  );
}

function StatCard({ title, value, hint, icon }: { title: string; value: string | number; hint: string; icon?: ReactNode }) {
  return (
    <article className="stat-card">
      <div className="stat-card__head">
        <p className="eyebrow">{title}</p>
        {icon && <span className="stat-icon">{icon}</span>}
      </div>
      <h3>{value}</h3>
      <span className="muted">{hint}</span>
    </article>
  );
}

function DayCard({ day, onOpen, onEnterFocus }: { day: Day; onOpen: () => void; onEnterFocus: () => void }) {
  const progress = calculateDayProgress(day);
  const nextSession = getNextSession(day);
  const avatars = Array.from({ length: 3 });

  return (
    <article className="day-card" onClick={onOpen}>
      <div className="day-card__head">
        <div>
          <h3>{formatDayTitle(day)}</h3>
          <p className="muted small">{day.tasks.length} tarefas restantes</p>
        </div>
        <div className="avatars">
          {avatars.map((_, idx) => (
            <span key={idx} className="avatar" />
          ))}
        </div>
      </div>
      <div className="day-card__progress">
        <div className="bar">
          <span style={{ width: `${progress}%` }} />
        </div>
        <div className="bar ghost">
          <span style={{ width: `${Math.min(progress + 10, 100)}%` }} />
        </div>
      </div>
      <footer className="day-card__meta">
        <span className="muted small">Próxima sessão: {nextSession ?? "—"}</span>
        <button className="ghost tiny" onClick={(e) => { e.stopPropagation(); onEnterFocus(); }}>Entrar</button>
      </footer>
    </article>
  );
}

type DayModalProps = {
  day: Day;
  onClose: () => void;
  onToggleTask: (taskId: string) => void;
  onEnterFocus: () => void;
};

function DayModal({ day, onClose, onToggleTask, onEnterFocus }: DayModalProps) {
  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="day-modal">
        <header>
          <div>
            <p className="eyebrow">Dia selecionado</p>
            <h3>{formatDayTitle(day, true)}</h3>
          </div>
          <button className="ghost" onClick={onClose}>Fechar</button>
        </header>

        <div className="task-list">
          {day.tasks.map((task) => (
            <label key={task.id} className={`task-row ${task.completed ? "is-done" : ""}`}>
              <input type="checkbox" checked={Boolean(task.completed)} onChange={() => onToggleTask(task.id)} />
              <div>
                <strong>{task.title}</strong>
                <p className="muted small">{task.startTime} - {task.endTime} • {task.origin}</p>
              </div>
              <span className="task-link" aria-hidden>*</span>
            </label>
          ))}
        </div>

        <footer className="day-modal__footer">
          <div>
            <p className="muted small">Você vai estudar: {day.tasks[0]?.title ?? "Defina uma tarefa"}</p>
          </div>
          <button className="primary" onClick={onEnterFocus}>Entrar em Sala de Foco</button>
        </footer>
      </div>
    </div>
  );
}

type FocusPrepProps = {
  day: Day;
  task: Task;
  fullscreenWanted: boolean;
  hideChrome: boolean;
  onToggleFullscreen: (value: boolean) => void;
  onToggleChrome: (value: boolean) => void;
  onStart: () => void;
  onBack: () => void;
};

function FocusPrep({
  day,
  task,
  fullscreenWanted,
  hideChrome,
  onToggleFullscreen,
  onToggleChrome,
  onStart,
  onBack,
}: FocusPrepProps) {
  return (
    <main className="focus-prep">
      <div className="prep-card">
        <p className="eyebrow">Passo 3.1</p>
        <h2>Preparar ambiente de foco</h2>
        <p className="muted">Vamos colocar o Nexus em tela cheia, silenciar distrações visuais e abrir o conteúdo que você precisa estudar.</p>

        <ul className="checklist">
          <li>Coloque o celular em silencioso</li>
          <li>Feche abas que não são de estudo</li>
          <li>Pegue água / café</li>
        </ul>

        <div className="toggles">
          <label>
            <input type="checkbox" checked={fullscreenWanted} onChange={(e) => onToggleFullscreen(e.target.checked)} />
            Entrar em tela cheia
          </label>
          <label>
            <input type="checkbox" checked={hideChrome} onChange={(e) => onToggleChrome(e.target.checked)} />
            Esconder barra do Nexus enquanto estiver estudando
          </label>
        </div>

        <div className="prep-footer">
          <div>
            <p className="eyebrow">Sessão</p>
            <strong>{task.title}</strong>
            <p className="muted small">{formatDayTitle(day)} • {task.startTime} - {task.endTime}</p>
          </div>
          <div className="actions">
            <button className="ghost" onClick={onBack}>Voltar para agenda</button>
            <button className="primary" onClick={onStart}>Iniciar sessão de foco</button>
          </div>
        </div>
      </div>
    </main>
  );
}

type FocusRoomProps = {
  day: Day;
  task: Task;
  hideChrome: boolean;
  elapsedMs: number;
  onEnd: () => void;
  onMarkDone: () => void;
  onNext: () => void;
};

function FocusRoom({ day, task, hideChrome, elapsedMs, onEnd, onMarkDone, onNext }: FocusRoomProps) {
  const link =
    task.resourceUrl || `https://www.google.com/search?q=${encodeURIComponent(task.title + " " + task.origin)}`;
  const nextAvailable = day.tasks.length > 1;

  return (
    <main className="focus-room">
      <div className={`focus-room__bar ${hideChrome ? "is-minimal" : ""}`}>
        <div className="brand-mini">NX</div>
        <div className="session-meta">
          <span>Sessão de foco</span>
          <strong>{task.title}</strong>
        </div>
        <div className="timer">{formatTimer(elapsedMs)}</div>
        <button className="ghost" onClick={onEnd}>Encerrar sessão</button>
      </div>

      <div className="focus-room__body">
        <div className="focus-frame">
          <p className="muted small">Conteúdo externo</p>
          <div className="frame-box">
            <p className="muted">Use o botão abaixo para abrir o curso. Mantenha o Nexus aberto em segundo plano.</p>
            <a className="primary" href={link} target="_blank" rel="noreferrer">Abrir conteúdo em nova aba</a>
          </div>
        </div>

        <div className="focus-controls">
          <label className="task-row compact">
            <input type="checkbox" checked={Boolean(task.completed)} onChange={onMarkDone} />
            <div>
              <strong>Marcar tarefa concluída</strong>
              <p className="muted small">{formatDayTitle(day)} — {task.startTime} - {task.endTime}</p>
            </div>
          </label>
          <div className="control-actions">
            <button className="ghost" onClick={onNext} disabled={!nextAvailable}>Próxima tarefa do dia</button>
            <button className="primary" onClick={onEnd}>Encerrar sessão</button>
          </div>
        </div>
      </div>
    </main>
  );
}

type SessionSummaryProps = {
  day: Day;
  task: Task;
  elapsedMs: number;
  onSelect: (markDone: boolean) => void;
};

function SessionSummary({ day, task, elapsedMs, onSelect }: SessionSummaryProps) {
  return (
    <div className="modal-overlay">
      <div className="session-summary">
        <p className="eyebrow">Sessão encerrada</p>
        <h3>Você estudou {formatTimer(elapsedMs)} de {task.title}</h3>
        <p className="muted small">{formatDayTitle(day)} — {task.startTime} - {task.endTime}</p>
        <div className="summary-actions">
          <button className="ghost" onClick={() => onSelect(false)}>Não marcar</button>
          <button className="primary" onClick={() => onSelect(true)}>Marcar tarefa como concluída</button>
        </div>
      </div>
    </div>
  );
}

function formatToday() {
  return new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "2-digit", month: "short" }).format(new Date());
}

function formatDayTitle(day: Day, long?: boolean) {
  const date = new Date(day.date);
  const opts: Intl.DateTimeFormatOptions = long
    ? { weekday: "long", day: "2-digit", month: "long" }
    : { weekday: "long", day: "2-digit", month: "short" };
  return new Intl.DateTimeFormat("pt-BR", opts).format(date);
}

function getNextSession(day: Day) {
  if (!day.tasks.length) return null;
  return day.tasks[0].startTime;
}

function formatTimer(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const parts = [hours, minutes, seconds].map((p) => p.toString().padStart(2, "0"));
  return parts.join(":");
}

function OrnamentLayer() {
  return (
    <div className="ornament-layer">
      <span className="orb orb-1" />
      <span className="orb orb-2" />
      <span className="orb orb-3" />
      <div className="glyphs">
        <span>NX·FOCO</span>
        <span>Δ SHIFT</span>
        <span>→ 09:00</span>
      </div>
    </div>
  );
}

function IconClock() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9" opacity="0.9" />
      <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconStack() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 9l8 4 8-4-8-4-8 4z" strokeLinejoin="round" />
      <path d="M4 13l8 4 8-4" strokeLinejoin="round" opacity="0.8" />
    </svg>
  );
}

function IconProgress() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 20h16" strokeLinecap="round" />
      <path d="M7 20V8" strokeLinecap="round" />
      <path d="M12 20V4" strokeLinecap="round" />
      <path d="M17 20v-6" strokeLinecap="round" />
    </svg>
  );
}
