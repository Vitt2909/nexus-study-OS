"use client";

import { useStudyState } from "../../hooks/useStudyState";
import { OperationMode } from "../../types/studyTypes";

const modes: { id: OperationMode; label: string; hint: string }[] = [
  { id: "normal", label: "Normal", hint: "Ritmo padrao" },
  { id: "guerra", label: "Guerra", hint: "Sprint" },
  { id: "ferias", label: "Ferias", hint: "Ritmo leve" },
  { id: "manutencao", label: "Manutencao", hint: "Revisoes" },
];

export default function ModeSelector() {
  const { mode, setMode } = useStudyState();

  return (
    <div className="mode-selector">
      {modes.map((item) => (
        <button
          key={item.id}
          className={`pill ${mode === item.id ? "is-active" : ""}`}
          onClick={() => setMode(item.id)}
          title={item.hint}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

