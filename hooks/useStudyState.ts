'use client';

import { useContext } from 'react';
import { StudyContext } from '../context/StudyProvider';
import { StudyContextValue } from '../types/studyTypes';

export function useStudyState(): StudyContextValue {
  const ctx = useContext(StudyContext);
  if (!ctx) {
    throw new Error('useStudyState precisa ser usado dentro de StudyProvider');
  }
  return ctx;
}

