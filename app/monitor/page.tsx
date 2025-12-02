'use client';

import { useEffect } from 'react';
import AppHeader from '../../components/layout/AppHeader';
import MonitorView from '../../components/monitor/MonitorView';
import { useStudyState } from '../../hooks/useStudyState';

export default function MonitorPage() {
  const { setMode } = useStudyState();

  useEffect(() => {
    setMode('monitor');
  }, [setMode]);

  return (
    <main className="page">
      <AppHeader />
      <MonitorView />
    </main>
  );
}

