"use client";

import { Week } from "../../types/studyTypes";

type Props = {
  weeks: Week[];
  activeWeekId: number;
  onChange: (id: number) => void;
};

export default function WeekNav({ weeks, activeWeekId, onChange }: Props) {
  return (
    <div className="week-nav">
      {weeks.map((week) => (
        <button
          key={week.id}
          className={`pill ${week.id === activeWeekId ? "is-active" : ""}`}
          onClick={() => onChange(week.id)}
        >
          {week.label}
        </button>
      ))}
    </div>
  );
}

