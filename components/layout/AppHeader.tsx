"use client";

import { ChangeEvent, useRef } from "react";
import { useStudyState } from "../../hooks/useStudyState";
import ModeSelector from "../controls/ModeSelector";
import EnergySelector from "../controls/EnergySelector";

type Props = {
  tab?: "agenda" | "progress" | "monitor";
  onChangeTab?: (tab: "agenda" | "progress" | "monitor") => void;
};

export default function AppHeader({ tab = "agenda" }: Props) {
  const { activeWeek, mode, loadFromTxt, resetState } = useStudyState();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const energyDate = activeWeek?.days[0]?.date;

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = reader.result?.toString() ?? "";
      if (text) loadFromTxt(text);
    };
    reader.readAsText(file);
    event.target.value = "";
  };

  return (
    <header className="app-header">
      <div className="app-header__titles">
        <div className="logo-circle">NS</div>
        <div className="app-header__meta">
          <h1>Nexus Study OS</h1>
          <span className="muted">Modo {mode.toUpperCase()} - {activeWeek?.label ?? "Semana"}</span>
        </div>
      </div>
      <div className="app-header__actions">
        <ModeSelector />
        <EnergySelector date={energyDate} />
        <button className="ghost" onClick={() => fileInputRef.current?.click()}>Importar .txt</button>
        <button className="ghost" onClick={resetState}>Resetar</button>
        <input type="file" accept=".txt" ref={fileInputRef} style={{ display: "none" }} onChange={handleUpload} />
      </div>
    </header>
  );
}
