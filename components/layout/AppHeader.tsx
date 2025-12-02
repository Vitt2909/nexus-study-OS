"use client";

import { useRef, ChangeEvent } from 'react';
import ModeSelector from '../controls/ModeSelector';
import EnergySelector from '../controls/EnergySelector';
import { useStudyState } from '../../hooks/useStudyState';

type Props = {
  view: 'canvas' | 'monitor';
  onChangeView: (view: 'canvas' | 'monitor') => void;
};

export default function AppHeader({ view, onChangeView }: Props) {
  const { activeWeek, mode, loadFromTxt, resetState } = useStudyState();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const energyDate = activeWeek?.days[0]?.date;

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = reader.result?.toString() ?? '';
      if (text) loadFromTxt(text);
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  return (
    <header className="app-header">
      <div className="app-header__titles">
        <div className="logo-circle">NS</div>
        <div>
          <p className="eyebrow">Nexus Study OS</p>
          <h1>Painel de Estudos - Trilha Startup & Gestao</h1>
          <span className="muted">Modo atual: {mode.toUpperCase()} - {activeWeek?.label ?? 'Semana'} - {activeWeek?.focus ?? 'Cronograma de 8 semanas'}</span>
          <div className="view-switch">
            <button
              className={`pill ${view === 'canvas' ? 'is-active' : ''}`}
              onClick={() => onChangeView('canvas')}
            >
              Agenda
            </button>
            <button
              className={`pill ${view === 'monitor' ? 'is-active' : ''}`}
              onClick={() => onChangeView('monitor')}
            >
              Area do Monitor
            </button>
            <button className="ghost" onClick={() => fileInputRef.current?.click()}>
              Importar cronograma (.txt)
            </button>
            <button className="ghost" onClick={resetState}>Resetar</button>
            <input
              type="file"
              accept=".txt"
              ref={fileInputRef}
              style={{ display: 'none' }}
              onChange={handleUpload}
            />
          </div>
        </div>
      </div>
      <div className="app-header__actions">
        <div className="header-block">
          <p className="eyebrow">Modo</p>
          <ModeSelector />
        </div>
        <div className="header-block">
          <p className="eyebrow">Energia do dia</p>
          <EnergySelector date={energyDate} />
        </div>
      </div>
    </header>
  );
}
