import { CURRICULUM_ITEMS } from "@/data/curriculum";
import type {
  LearningProgressState,
  SheetsSyncPayload,
  TestResultRecord,
} from "@/types/progress";

const STORAGE_KEY = "function-lab:progress:v1";

export const INITIAL_PROGRESS_STATE: LearningProgressState = {
  completedIds: [],
  lastVisitedId: null,
  updatedAt: null,
  testResult: null,
};

const VALID_ITEM_IDS = new Set(CURRICULUM_ITEMS.map((item) => item.id));

let cachedState: LearningProgressState = INITIAL_PROGRESS_STATE;
let hasLoadedFromStorage = false;
const listeners = new Set<() => void>();

function emitChange(): void {
  for (const listener of listeners) {
    listener();
  }
}

function sanitizeState(raw: unknown): LearningProgressState {
  if (!raw || typeof raw !== "object") {
    return INITIAL_PROGRESS_STATE;
  }

  const record = raw as Partial<LearningProgressState>;
  const completedIds = Array.isArray(record.completedIds)
    ? Array.from(
        new Set(
          record.completedIds.filter(
            (id): id is string => typeof id === "string" && VALID_ITEM_IDS.has(id)
          )
        )
      )
    : [];

  const lastVisitedId =
    typeof record.lastVisitedId === "string" && VALID_ITEM_IDS.has(record.lastVisitedId)
      ? record.lastVisitedId
      : null;

  const updatedAt = typeof record.updatedAt === "string" ? record.updatedAt : null;

  const testResult =
    record.testResult &&
    typeof record.testResult === "object" &&
    typeof record.testResult.score === "number" &&
    typeof record.testResult.total === "number" &&
    typeof record.testResult.submittedAt === "string"
      ? record.testResult
      : null;

  return {
    completedIds,
    lastVisitedId,
    updatedAt,
    testResult,
  };
}

function readFromStorage(): LearningProgressState {
  if (typeof window === "undefined") {
    return INITIAL_PROGRESS_STATE;
  }

  if (hasLoadedFromStorage) {
    return cachedState;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    cachedState = raw ? sanitizeState(JSON.parse(raw)) : INITIAL_PROGRESS_STATE;
  } catch {
    cachedState = INITIAL_PROGRESS_STATE;
  }

  hasLoadedFromStorage = true;
  return cachedState;
}

function writeToStorage(nextState: LearningProgressState): void {
  cachedState = nextState;
  hasLoadedFromStorage = true;

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch {
      // 브라우저 저장소 접근이 제한된 환경에서도 메모리 상태는 유지합니다.
    }
  }

  emitChange();
}

export function subscribeProgress(listener: () => void): () => void {
  listeners.add(listener);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      hasLoadedFromStorage = false;
      readFromStorage();
      emitChange();
    }
  };

  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }

  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

export function getProgressSnapshot(): LearningProgressState {
  return readFromStorage();
}

export function getProgressServerSnapshot(): LearningProgressState {
  return INITIAL_PROGRESS_STATE;
}

export function markLessonCompleted(id: string): void {
  if (!VALID_ITEM_IDS.has(id)) return;
  const current = readFromStorage();
  if (current.completedIds.includes(id)) return;

  writeToStorage({
    ...current,
    completedIds: [...current.completedIds, id],
    updatedAt: new Date().toISOString(),
  });
}

export function toggleLessonCompleted(id: string): void {
  if (!VALID_ITEM_IDS.has(id)) return;
  const current = readFromStorage();
  const exists = current.completedIds.includes(id);

  writeToStorage({
    ...current,
    completedIds: exists
      ? current.completedIds.filter((itemId) => itemId !== id)
      : [...current.completedIds, id],
    updatedAt: new Date().toISOString(),
  });
}

export function setLastVisitedLesson(id: string): void {
  if (!VALID_ITEM_IDS.has(id)) return;
  const current = readFromStorage();
  if (current.lastVisitedId === id) return;

  writeToStorage({
    ...current,
    lastVisitedId: id,
    updatedAt: new Date().toISOString(),
  });
}

export function saveTestResult(result: TestResultRecord): void {
  const current = readFromStorage();
  const completedIds = current.completedIds.includes("final-test")
    ? current.completedIds
    : [...current.completedIds, "final-test"];

  writeToStorage({
    ...current,
    completedIds,
    testResult: result,
    updatedAt: new Date().toISOString(),
  });
}

export function resetLearningProgress(): void {
  writeToStorage(INITIAL_PROGRESS_STATE);
}

export function calculateProgressPercent(
  completedIds: string[],
  totalCount: number = CURRICULUM_ITEMS.length
): number {
  if (totalCount <= 0) return 0;
  const validCompleted = completedIds.filter((id) => VALID_ITEM_IDS.has(id));
  return Math.min(100, Math.round((validCompleted.length / totalCount) * 100));
}

/**
 * 3단계 Google Apps Script 연동 시 POST 요청 본문으로 전송할 수 있는 데이터 변환 헬퍼
 */
export function buildSheetsSyncPayload(
  state: LearningProgressState,
  student?: { studentId?: string; studentName?: string }
): SheetsSyncPayload {
  const totalCount = CURRICULUM_ITEMS.length;
  const completedCount = state.completedIds.filter((id) => VALID_ITEM_IDS.has(id)).length;

  return {
    appName: "Function Lab",
    studentId: student?.studentId,
    studentName: student?.studentName,
    completedIds: state.completedIds,
    completedCount,
    totalCount,
    progressPercent: calculateProgressPercent(state.completedIds, totalCount),
    lastVisitedId: state.lastVisitedId,
    testResult: state.testResult,
    syncedAt: new Date().toISOString(),
  };
}

