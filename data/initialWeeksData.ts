import { Week } from '../types/studyTypes';

export const initialWeeksData: Week[] = [
  {
    id: 1,
    label: 'Semana 1',
    focus: 'Fundamentos e rotina',
    days: [
      {
        name: 'Segunda',
        date: '2025-02-03',
        tasks: [
          { id: 'w1-d1-t1', title: 'Leitura: capitulo 1', energy: 'low', duration: 40, completed: false, category: 'study' },
          { id: 'w1-d1-t2', title: 'Exercicios iniciais', energy: 'medium', duration: 50, completed: false, category: 'review' },
          { id: 'w1-d1-t3', title: 'Setup do projeto', energy: 'high', duration: 60, completed: false, category: 'project' }
        ]
      },
      {
        name: 'Terca',
        date: '2025-02-04',
        tasks: [
          { id: 'w1-d2-t1', title: 'Flashcards', energy: 'low', duration: 30, completed: false, category: 'review' },
          { id: 'w1-d2-t2', title: 'Laboratorio guiado', energy: 'high', duration: 70, completed: false, category: 'project' },
          { id: 'w1-d2-t3', title: 'Resumo rapido', energy: 'medium', duration: 35, completed: false, category: 'study' }
        ]
      },
      {
        name: 'Quarta',
        date: '2025-02-05',
        tasks: [
          { id: 'w1-d3-t1', title: 'Revisao spaced', energy: 'low', duration: 25, completed: false, category: 'review' },
          { id: 'w1-d3-t2', title: 'Projeto: modulo A', energy: 'high', duration: 80, completed: false, category: 'project' },
          { id: 'w1-d3-t3', title: 'Listas de exercicios', energy: 'medium', duration: 45, completed: false, category: 'study' }
        ]
      },
      {
        name: 'Quinta',
        date: '2025-02-06',
        tasks: [
          { id: 'w1-d4-t1', title: 'Video aula curta', energy: 'low', duration: 20, completed: false, category: 'study' },
          { id: 'w1-d4-t2', title: 'Prova simulada', energy: 'high', duration: 90, completed: false, category: 'review' },
          { id: 'w1-d4-t3', title: 'Checklist de duvidas', energy: 'medium', duration: 35, completed: false, category: 'study' }
        ]
      },
      {
        name: 'Sexta',
        date: '2025-02-07',
        tasks: [
          { id: 'w1-d5-t1', title: 'Limpeza de anotacoes', energy: 'low', duration: 25, completed: false, category: 'review' },
          { id: 'w1-d5-t2', title: 'Projeto: ajuste de layout', energy: 'medium', duration: 60, completed: false, category: 'project' },
          { id: 'w1-d5-t3', title: 'Planejar proxima semana', energy: 'low', duration: 30, completed: false, category: 'study' }
        ]
      }
    ]
  },
  {
    id: 2,
    label: 'Semana 2',
    focus: 'Aprofundamento e ajustes',
    days: [
      {
        name: 'Segunda',
        date: '2025-02-10',
        tasks: [
          { id: 'w2-d1-t1', title: 'Revisao consolidada', energy: 'medium', duration: 45, completed: false, category: 'review' },
          { id: 'w2-d1-t2', title: 'Laboratorio livre', energy: 'high', duration: 75, completed: false, category: 'project' },
          { id: 'w2-d1-t3', title: 'Checklist rapido', energy: 'low', duration: 20, completed: false, category: 'study' }
        ]
      },
      {
        name: 'Terca',
        date: '2025-02-11',
        tasks: [
          { id: 'w2-d2-t1', title: 'Flashcards', energy: 'low', duration: 25, completed: false, category: 'review' },
          { id: 'w2-d2-t2', title: 'Projeto: API', energy: 'high', duration: 90, completed: false, category: 'project' },
          { id: 'w2-d2-t3', title: 'Escrever diario de estudo', energy: 'medium', duration: 30, completed: false, category: 'study' }
        ]
      },
      {
        name: 'Quarta',
        date: '2025-02-12',
        tasks: [
          { id: 'w2-d3-t1', title: 'Revisao espacada', energy: 'low', duration: 20, completed: false, category: 'review' },
          { id: 'w2-d3-t2', title: 'Projeto: testes', energy: 'medium', duration: 60, completed: false, category: 'project' },
          { id: 'w2-d3-t3', title: 'Debrief com monitor', energy: 'high', duration: 40, completed: false, category: 'study' }
        ]
      },
      {
        name: 'Quinta',
        date: '2025-02-13',
        tasks: [
          { id: 'w2-d4-t1', title: 'Revisar erros da prova', energy: 'medium', duration: 50, completed: false, category: 'review' },
          { id: 'w2-d4-t2', title: 'Projeto: UI refinamentos', energy: 'high', duration: 80, completed: false, category: 'project' },
          { id: 'w2-d4-t3', title: 'Planejar sprint', energy: 'low', duration: 25, completed: false, category: 'study' }
        ]
      },
      {
        name: 'Sexta',
        date: '2025-02-14',
        tasks: [
          { id: 'w2-d5-t1', title: 'Flashcards', energy: 'low', duration: 20, completed: false, category: 'review' },
          { id: 'w2-d5-t2', title: 'Projeto: documentacao', energy: 'medium', duration: 55, completed: false, category: 'project' },
          { id: 'w2-d5-t3', title: 'Apresentacao curta', energy: 'high', duration: 35, completed: false, category: 'study' }
        ]
      }
    ]
  }
];

