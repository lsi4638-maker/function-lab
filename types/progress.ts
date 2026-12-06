export interface TestResultRecord {
  score: number;
  total: number;
  submittedAt: string;
}

export interface LearningProgressState {
  completedIds: string[];
  lastVisitedId: string | null;
  updatedAt: string | null;
  testResult: TestResultRecord | null;
}

/**
 * 향후 Google Apps Script 웹 앱(doPost)을 통해
 * 구글 시트와 학습 데이터를 동기화할 때 사용할 표준 페이로드 구조
 */
export interface SheetsSyncPayload {
  appName: "Function Lab";
  studentId?: string;
  studentName?: string;
  completedIds: string[];
  completedCount: number;
  totalCount: number;
  progressPercent: number;
  lastVisitedId: string | null;
  testResult: TestResultRecord | null;
  syncedAt: string;
}

