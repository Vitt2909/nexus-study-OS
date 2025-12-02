"use client";

import { useState } from "react";
import AppHeader from "../components/layout/AppHeader";
import WeekNav from "../components/layout/WeekNav";
import MonitorView from "../components/monitor/MonitorView";
import WeekCanvas from "../components/weeks/WeekCanvas";
import ProgressDashboard from "../components/progress/ProgressDashboard";
import NavTabs from "../components/layout/NavTabs";
import CommandBar from "../components/layout/CommandBar";
import { useStudyState } from "../hooks/useStudyState";

type Tab = "agenda" | "progress" | "monitor";

export default function Page() {
  const { weeks, activeWeek, activeWeekId, setActiveWeek, setMode } = useStudyState();
  const [tab, setTab] = useState<Tab>("agenda");
  const [feedback, setFeedback] = useState<string>("");

  if (!weeks.length) return <main className="page">Nenhum cronograma carregado.</main>;

  const handleCommand = (cmd: string) => {
    const lower = cmd.toLowerCase();
    if (lower.includes("guerra")) {
      setMode("guerra");
      setFeedback("Comando reconhecido: modo Guerra ativado.");
    } else if (lower.includes("ferias")) {
      setMode("ferias");
      setFeedback("Comando reconhecido: modo Ferias ativado.");
    } else if (lower.includes("normal")) {
      setMode("normal");
      setFeedback("Modo Normal ativado.");
    } else if (lower.includes("manutencao")) {
      setMode("manutencao");
      setFeedback("Modo Manutencao ativado.");
    } else if (lower.includes("monitor")) {
      setTab("monitor");
      setFeedback("Abrindo Area do Monitor.");
    } else {
      setFeedback(`Comando registrado: "${cmd}"`);
    }
  };

  return (
    <main className="page">
      <AppHeader view={tab === "monitor" ? "monitor" : "canvas"} onChangeView={(v) => setTab(v === "monitor" ? "monitor" : "agenda")} />
      <NavTabs active={tab} onChange={setTab} />
      <CommandBar onSubmit={handleCommand} feedback={feedback} />
      <WeekNav weeks={weeks} activeWeekId={activeWeekId} onChange={setActiveWeek} />

      {tab === "monitor" && <MonitorView />}
      {tab === "progress" && <ProgressDashboard />}
      {tab === "agenda" && (activeWeek ? <WeekCanvas week={activeWeek} /> : <div className="empty">Selecione uma semana.</div>)}
    </main>
  );
}
