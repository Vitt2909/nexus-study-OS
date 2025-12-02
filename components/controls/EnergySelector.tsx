"use client";

import { useStudyState } from "../../hooks/useStudyState";
import { EnergyLevel } from "../../types/studyTypes";

type Props = {
  date?: string;
};

const options: { id: EnergyLevel; label: string; icon: string }[] = [
  { id: "quebrado", label: "Quebrado", icon: "??" },
  { id: "normal", label: "Normal", icon: "??" },
  { id: "voador", label: "Voador", icon: "??" },
];

export default function EnergySelector({ date }: Props) {
  const { energyLog, setEnergyForDate } = useStudyState();
  const current = date ? energyLog[date] : undefined;

  return (
    <div className="energy-selector">
      {options.map((option) => (
        <button
          key={option.id}
          className={`pill ${current === option.id ? "is-active" : ""}`}
          onClick={() => date && setEnergyForDate(date, option.id)}
          disabled={!date}
        >
          <span role="img" aria-label={option.label}>{option.icon}</span> {option.label}
        </button>
      ))}
    </div>
  );
}

