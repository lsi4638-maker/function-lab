export type LessonKind = "chapter" | "assessment";

export interface ConceptBlock {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: { label: string; description: string }[];
  keyPoint?: string;
}

export interface CodeExample {
  title: string;
  filename: string;
  code: string;
  description: string;
  expectedOutput: string;
}

export interface InteractiveLabConfig {
  title: string;
  description: string;
  starterCode: string;
  taskPrompt: string;
  /**
   * 2단계에서 실제 파이썬 실행 엔진(Pyodide 등)과 연동할 때 사용할 모드 구분자
   */
  engineStatus: "template" | "ready";
}

export interface QuizQuestion {
  id: string;
  number: number;
  question: string;
  code?: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface AssessmentConfig {
  title: string;
  description: string;
  questionCount: number;
  passingScore: number;
  guidelines: string[];
  /**
   * 2단계에서 객관식 5문항 데이터를 채워 넣을 확장 슬롯
   */
  questions: QuizQuestion[];
}

export interface CurriculumItem {
  id: string;
  order: number;
  code: string;
  title: string;
  fullTitle: string;
  kind: LessonKind;
  estimatedMinutes: number;
  summary: string;
  learningObjectives: string[];
  concepts?: ConceptBlock[];
  codeExample?: CodeExample;
  interactiveLab?: InteractiveLabConfig;
  assessment?: AssessmentConfig;
}

