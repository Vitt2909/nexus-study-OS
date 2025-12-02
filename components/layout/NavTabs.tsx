"use client";

type Tab = "agenda" | "progress" | "monitor";

type Props = {
  active: Tab;
  onChange: (tab: Tab) => void;
};

export default function NavTabs({ active, onChange }: Props) {
  const tabs: { id: Tab; label: string }[] = [
    { id: "agenda", label: "Agenda" },
    { id: "progress", label: "Progresso & XP" },
    { id: "monitor", label: "Area do Monitor" },
  ];

  return (
    <div className="nav-tabs">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={`tab ${active === tab.id ? "is-active" : ""}`}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
