"use client";

const legends = [
  { id: "DNC", label: "DNC - Produto / Dados / Growth", color: "#2563EB" },
  { id: "SEBRAE", label: "SEBRAE - Negocios / Planejamento", color: "#F97316" },
  { id: "EVG", label: "EVG - Soft Skills / Lideranca", color: "#22C55E" },
];

export default function TaskLegend() {
  return (
    <div className="task-legend">
      {legends.map((item) => (
        <div key={item.id} className="pill" style={{ borderColor: item.color, color: item.color }}>
          <span className="dot" style={{ background: item.color }} />
          {item.label}
        </div>
      ))}
    </div>
  );
}

