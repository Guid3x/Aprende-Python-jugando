
export interface Lesson {
  id: string;
  title: string;
  narrative: string;
  npcDialog: string;
  starterCode: string;
  goalDescription: string;
  validationSnippet: string; // Python code that returns True if correct
  hint: string;
  validationType?: 'stdout' | 'variable';
  expectedOutput?: string;
}

export interface Level {
  id: number;
  name: string;
  icon: string;
  lessons: Lesson[];
  badgeName?: string;
}

export interface GameState {
  currentLevelIndex: number;
  currentLessonIndex: number;
  xp: number;
  completedLessonIds: string[];
  isPyodideLoaded: boolean;
  unlockedLevels: number[];
}

export interface ExecutionResult {
  stdout: string;
  stderr: string;
  success: boolean;
  validationPassed: boolean;
  error?: string;
}
