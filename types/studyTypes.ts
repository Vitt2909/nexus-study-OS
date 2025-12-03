export type OperationMode = 'normal' | 'guerra' | 'ferias' | 'manutencao';
export type EnergyLevel = 'quebrado' | 'normal' | 'voador';

export type TaskOrigin = 'DNC' | 'SEBRAE' | 'EVG';

export type Task = {
  id: string;
  weekNumber: number;
  dayOfWeek: string; // Segunda, Terca, etc
  startTime: string;
  endTime: string;
  origin: TaskOrigin;
  title: string;
  description?: string;
  resourceUrl?: string;
  completed?: boolean;
  rescheduled?: boolean;
  durationMinutes?: number;
};

export type Day = {
  name: string;
  date: string; // ISO
  tasks: Task[];
  missed?: boolean;
};

export type Week = {
  id: number;
  label: string;
  focus: string;
  days: Day[];
};

export type StreakInfo = {
  lastStudyDate?: string;
  streak: number;
};

export type XpInfo = {
  totalXP: number;
};

export type EnergyLog = Record<string, EnergyLevel>;

export type StudyContextValue = {
  weeks: Week[];
  activeWeekId: number;
  activeWeek?: Week;
  mode: OperationMode;
  setMode: (value: OperationMode) => void;
  energyLog: EnergyLog;
  setEnergyForDate: (date: string, energy: EnergyLevel) => void;
  completedTasks: Set<string>;
  toggleTask: (taskId: string) => void;
  setActiveWeek: (id: number) => void;
  streakInfo: StreakInfo;
  xpInfo: XpInfo;
  resetState: () => void;
  loadFromTxt: (text: string) => void;
  rescheduleDay: (weekId: number, dayName: string, strategy: 'distribute' | 'saturday') => void;
};

