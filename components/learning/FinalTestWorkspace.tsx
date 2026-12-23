"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PythonCodeViewer } from "@/components/code/PythonCodeViewer";
import {
  CheckIcon,
  ChevronRightIcon,
  ClipboardCheckIcon,
  CloseIcon,
  RotateCcwIcon,
} from "@/components/icons/LabIcons";
import { useLearningProgress } from "@/components/providers/ProgressProvider";
import { CURRICULUM_ITEMS } from "@/data/curriculum";
import {
  MAX_FINAL_TEST_SCORE,
  POINTS_PER_QUESTION,
  PUBLIC_FINAL_TEST_QUESTIONS,
  TOTAL_QUESTIONS,
} from "@/data/final-test-public";
import type { CurriculumItem } from "@/types/curriculum";
import type { FinalTestGradingResponse } from "@/types/final-test";

interface FinalTestWorkspaceProps {
  lesson: CurriculumItem;
}

function formatKoreanTimestamp(isoString: string): string {
  try {
    return new Intl.DateTimeFormat("ko-KR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

export function FinalTestWorkspace({ lesson }: FinalTestWorkspaceProps) {
  const {
    completedSet,
    toggleCompleted,
    setLastVisited,
    recordTestResult,
  } = useLearningProgress();
  const isCompleted = completedSet.has(lesson.id);

  const [studentName, setStudentName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [department, setDepartment] = useState("");
  const [praiseComment1, setPraiseComment1] = useState("");
  const [praiseComment2, setPraiseComment2] = useState("");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [gradingResult, setGradingResult] =
    useState<FinalTestGradingResponse | null>(null);

  useEffect(() => {
    setLastVisited(lesson.id);
  }, [lesson.id, setLastVisited]);

  const chapters = CURRICULUM_ITEMS.filter((item) => item.kind === "chapter");
  const completedChapterCount = chapters.filter((ch) =>
    completedSet.has(ch.id)
  ).length;

  const answeredCount = PUBLIC_FINAL_TEST_QUESTIONS.filter(
    (q) => typeof answers[q.id] === "number"
  ).length;
  const solvingPercent = Math.round((answeredCount / TOTAL_QUESTIONS) * 100);

  const missingItems: string[] = [];
  if (!studentName.trim()) missingItems.push("이름");
  if (!studentId.trim()) missingItems.push("학번");
  if (!department.trim()) missingItems.push("학과");
  const unansweredNumbers = PUBLIC_FINAL_TEST_QUESTIONS.filter(
    (q) => typeof answers[q.id] !== "number"
  ).map((q) => q.number);
  if (unansweredNumbers.length > 0) {
    missingItems.push(`${unansweredNumbers.join(", ")}번 문항 답안`);
  }
  if (!praiseComment1.trim()) missingItems.push("칭찬 코멘트 1");
  if (!praiseComment2.trim()) missingItems.push("칭찬 코멘트 2");
  const canOpenConfirm = missingItems.length === 0;

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
    setValidationError(null);
    setSubmitError(null);
  };

  const handleRequestSubmit = () => {
    if (submittingRef.current || isSubmitting) return;
    if (!canOpenConfirm) {
      setValidationError(
        `제출할 수 없습니다. 누락된 항목을 확인해 주세요: ${missingItems.join(", ")}`
      );
      return;
    }
    setValidationError(null);
    setSubmitError(null);
    setIsConfirmOpen(true);
  };

  const handleConfirmSubmit = async () => {
    if (submittingRef.current || isSubmitting) return;
    if (!canOpenConfirm) {
      setIsConfirmOpen(false);
      setValidationError(
        `제출할 수 없습니다. 누락된 항목을 확인해 주세요: ${missingItems.join(", ")}`
      );
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/final-test/grade", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          studentName: studentName.trim(),
          studentId: studentId.trim(),
          department: department.trim(),
          answers,
          praiseComment1: praiseComment1.trim(),
          praiseComment2: praiseComment2.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok || data?.sheetSaved !== true) {
        setSubmitError(
          typeof data?.error === "string"
            ? data.error
            : "평가 결과 저장에 실패했습니다. 잠시 후 다시 시도해 주세요."
        );
        setIsConfirmOpen(false);
        return;
      }

      const graded = data as FinalTestGradingResponse;
      setGradingResult(graded);
      setIsConfirmOpen(false);
      // 실제 Google Sheets 저장이 성공한 경우에만 최종 평가 완료 처리를 수행합니다.
      recordTestResult({
        score: graded.score,
        total: graded.maxScore,
        submittedAt: graded.submittedAt,
      });
    } catch {
      setSubmitError(
        "서버와 통신하지 못해 평가 결과를 저장하지 못했습니다. 잠시 후 다시 시도해 주세요."
      );
      setIsConfirmOpen(false);
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleRetake = () => {
    setGradingResult(null);
    setAnswers({});
    setValidationError(null);
    setSubmitError(null);
    setIsConfirmOpen(false);
  };

  return (
    <article className="space-y-8">
      {/* 상단 헤더 */}
      <header className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="rounded-md bg-blue-950 px-2.5 py-1 text-xs font-bold tracking-wide text-white">
              {lesson.code}
            </span>
            <span className="text-xs font-medium text-slate-500">
              총 {TOTAL_QUESTIONS}문항 · 문항당 {POINTS_PER_QUESTION}점 ·{" "}
              {MAX_FINAL_TEST_SCORE}점 만점
            </span>
          </div>

          <button
            type="button"
            onClick={() => toggleCompleted(lesson.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
              isCompleted
                ? "border-blue-600 bg-blue-50 text-blue-700"
                : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-950"
            }`}
          >
            <CheckIcon className="h-3.5 w-3.5" />
            <span>{isCompleted ? "평가 완료됨" : "평가 완료 표시"}</span>
          </button>
        </div>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-blue-950 sm:text-3xl">
          {lesson.title}
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
          {lesson.summary}
        </p>
      </header>

      {/* 사전 학습 점검 현황 */}
      {!gradingResult && (
        <section className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-sm font-bold text-blue-950">
                사전 학습 완료 현황
              </h2>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                Chapter 01 ~ Chapter 06 중{" "}
                <span className="font-semibold text-blue-700">
                  {completedChapterCount} / {chapters.length}개
                </span>{" "}
                챕터를 완료했습니다.
              </p>
            </div>
            {completedChapterCount < chapters.length && (
              <Link
                href={`/learn/${chapters.find((c) => !completedSet.has(c.id))?.id ?? "chapter-01"}`}
                className="inline-flex shrink-0 items-center justify-center rounded-lg border border-blue-200 bg-white px-3.5 py-2 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-50"
              >
                미완료 챕터 학습하기
              </Link>
            )}
          </div>
        </section>
      )}

      {/* 제출 완료 후 채점 결과 화면 */}
      {gradingResult ? (
        <div className="space-y-6">
          {/* Google Sheets 저장 완료 안내 배너 */}
          <div
            role="status"
            className="rounded-xl border border-blue-300 bg-blue-50 px-5 py-4"
          >
            <p className="text-xs font-bold text-blue-950 sm:text-sm">
              저장 완료
            </p>
            <p className="mt-1 text-xs leading-relaxed text-blue-900 sm:text-sm">
              {gradingResult.notice}
            </p>
          </div>

          {/* 점수 요약 카드 */}
          <section
            aria-label="평가 채점 결과"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-2">
                <span className="inline-block rounded border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-800">
                  서버 채점 완료
                </span>
                <h2 className="text-xl font-bold text-blue-950 sm:text-2xl">
                  {gradingResult.studentName} ({gradingResult.studentId} ·{" "}
                  {gradingResult.department}) 님의 평가 결과
                </h2>
                <p className="text-xs text-slate-500 sm:text-sm">
                  제출 일시 (KST): {gradingResult.submittedAtKst || formatKoreanTimestamp(gradingResult.submittedAt)}
                </p>
              </div>

              <div className="flex flex-col items-start rounded-xl border border-blue-200 bg-blue-50/50 px-6 py-4 sm:items-end">
                <span className="text-xs font-bold text-blue-800">최종 점수</span>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="text-4xl font-bold tracking-tight tabular-nums text-blue-950 sm:text-5xl">
                    {gradingResult.score}
                  </span>
                  <span className="text-base font-semibold text-slate-600">
                    / {gradingResult.maxScore}점
                  </span>
                </div>
                <span className="mt-1 text-xs font-semibold text-blue-700">
                  {gradingResult.totalQuestions}문항 중{" "}
                  {gradingResult.correctCount}문항 정답
                </span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-100 pt-5 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <p className="text-xs font-bold text-blue-950">칭찬 코멘트 1</p>
                <p className="mt-1.5 text-sm text-slate-700">
                  {gradingResult.praiseComment1}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <p className="text-xs font-bold text-blue-950">칭찬 코멘트 2</p>
                <p className="mt-1.5 text-sm text-slate-700">
                  {gradingResult.praiseComment2}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
              <p className="text-xs text-slate-600 sm:text-sm">
                아래에서 문항별 정답, 선택한 답안, 해설을 확인하고 틀린 문제는
                관련 챕터로 이동해 복습하세요.
              </p>
              <button
                type="button"
                onClick={handleRetake}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-950"
              >
                <RotateCcwIcon className="h-3.5 w-3.5" />
                <span>다시 응시하기</span>
              </button>
            </div>
          </section>

          {/* 문항별 상세 결과 */}
          <section aria-label="문항별 채점 상세" className="space-y-4">
            {gradingResult.results.map((item) => (
              <div
                key={item.questionId}
                className={`rounded-2xl border bg-white p-5 sm:p-6 ${
                  item.isCorrect ? "border-blue-200" : "border-rose-200"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-blue-950 px-2 py-0.5 text-xs font-bold text-white">
                      문제 {item.number}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs font-bold ${
                        item.isCorrect
                          ? "border-blue-200 bg-blue-50 text-blue-700"
                          : "border-rose-200 bg-rose-50 text-rose-700"
                      }`}
                    >
                      {item.isCorrect ? (
                        <CheckIcon className="h-3.5 w-3.5" />
                      ) : (
                        <CloseIcon className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {item.isCorrect
                          ? `정답 (+${item.pointsEarned}점)`
                          : "오답 (0점)"}
                      </span>
                    </span>
                  </div>

                  <span className="text-xs font-medium text-slate-500">
                    관련 학습: {item.relatedChapterCode}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-bold text-slate-900">
                  {item.question}
                </h3>

                {item.code && (
                  <div className="mt-3">
                    <PythonCodeViewer
                      filename={item.filename ?? `quiz_${item.questionId}.py`}
                      code={item.code}
                    />
                  </div>
                )}

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {item.options.map((opt) => {
                    const isSelected = opt.index === item.selectedOptionIndex;
                    const isAnswer = opt.index === item.correctOptionIndex;

                    let cardStyle = "border-slate-200 bg-slate-50/50 text-slate-700";
                    if (isAnswer) {
                      cardStyle = "border-blue-600 bg-blue-50 text-blue-950";
                    } else if (isSelected && !item.isCorrect) {
                      cardStyle = "border-rose-300 bg-rose-50/70 text-rose-900";
                    }

                    return (
                      <div
                        key={opt.index}
                        className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-sm ${cardStyle}`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{opt.marker}</span>
                          <span>{opt.text}</span>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5 text-[11px] font-bold">
                          {isAnswer && (
                            <span className="rounded bg-blue-600 px-1.5 py-0.5 text-white">
                              정답
                            </span>
                          )}
                          {isSelected && (
                            <span
                              className={`rounded px-1.5 py-0.5 ${
                                item.isCorrect
                                  ? "bg-blue-950 text-white"
                                  : "bg-rose-700 text-white"
                              }`}
                            >
                              내 선택
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs leading-relaxed sm:text-sm">
                  <div className="flex flex-wrap gap-x-6 gap-y-1 text-slate-700">
                    <p>
                      <span className="font-bold text-slate-900">
                        선택한 답안:
                      </span>{" "}
                      {item.selectedOptionMarker} {item.selectedOptionText}
                    </p>
                    <p>
                      <span className="font-bold text-blue-950">정답:</span>{" "}
                      {item.correctOptionMarker} {item.correctOptionText}
                    </p>
                  </div>
                  <p className="mt-2 text-slate-700">
                    <span className="font-bold text-blue-950">해설:</span>{" "}
                    {item.explanation}
                  </p>
                </div>

                {!item.isCorrect && (
                  <div className="mt-3 flex justify-end">
                    <Link
                      href={`/learn/${item.relatedChapterId}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-blue-600 bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-800 transition-colors hover:bg-blue-100"
                    >
                      <span>
                        틀린 문제 복습하기 ({item.relatedChapterCode}.{" "}
                        {item.relatedChapterTitle})
                      </span>
                      <ChevronRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </section>
        </div>
      ) : (
        /* 응시 화면 */
        <div className="space-y-6">
          {/* 응시 안내 */}
          <div className="rounded-xl border border-blue-200 bg-blue-50/60 px-5 py-3.5 text-xs leading-relaxed text-blue-950 sm:text-sm">
            <span className="font-bold">안내:</span> 이름과 학번, 5개 문항의 답안을
            모두 작성해야 제출할 수 있습니다. 제출 시 서버에서 채점한 뒤 평가
            결과가 Google Sheets에 저장됩니다.
          </div>

          {/* 이름 & 학번 입력 + 현재 풀이 진행률 */}
          <section
            aria-label="응시자 정보 및 풀이 진행률"
            className="rounded-2xl border border-slate-200 bg-white p-6"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="final-test-name"
                  className="block text-xs font-bold text-blue-950 sm:text-sm"
                >
                  이름 <span className="text-blue-600">*</span>
                </label>
                <input
                  id="final-test-name"
                  type="text"
                  value={studentName}
                  onChange={(e) => {
                    setStudentName(e.target.value);
                    setValidationError(null);
                  }}
                  placeholder="예: 홍길동"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="final-test-student-id"
                  className="block text-xs font-bold text-blue-950 sm:text-sm"
                >
                  학번 <span className="text-blue-600">*</span>
                </label>
                <input
                  id="final-test-student-id"
                  type="text"
                  inputMode="numeric"
                  value={studentId}
                  onChange={(e) => {
                    setStudentId(e.target.value);
                    setValidationError(null);
                  }}
                  placeholder="예: 20260001"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="final-test-department"
                  className="block text-xs font-bold text-blue-950 sm:text-sm"
                >
                  학과 <span className="text-blue-600">*</span>
                </label>
                <input
                  id="final-test-department"
                  type="text"
                  value={department}
                  onChange={(e) => {
                    setDepartment(e.target.value);
                    setValidationError(null);
                  }}
                  placeholder="예: 컴퓨터공학과"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-700 sm:text-sm">
                  현재 풀이 진행률:{" "}
                  <span className="text-blue-700">
                    {answeredCount} / {TOTAL_QUESTIONS}문항 응답 완료
                  </span>
                </span>
                <span className="text-xs font-bold tabular-nums text-blue-950">
                  {solvingPercent}%
                </span>
              </div>

              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-blue-600 transition-all duration-300"
                  style={{ width: `${solvingPercent}%` }}
                />
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {PUBLIC_FINAL_TEST_QUESTIONS.map((q) => {
                  const answered = typeof answers[q.id] === "number";
                  return (
                    <a
                      key={q.id}
                      href={`#question-${q.id}`}
                      className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                        answered
                          ? "border-blue-600 bg-blue-50 text-blue-700"
                          : "border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-300"
                      }`}
                    >
                      <span>{q.number}번</span>
                      <span>{answered ? "완료" : "미응답"}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 객관식 5문제 */}
          <section aria-label="객관식 문제 목록" className="space-y-5">
            {PUBLIC_FINAL_TEST_QUESTIONS.map((q) => {
              const selectedIndex = answers[q.id];

              return (
                <div
                  key={q.id}
                  id={`question-${q.id}`}
                  className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-blue-950 px-2.5 py-0.5 text-xs font-bold text-white">
                        문제 {q.number}
                      </span>
                      <span className="text-xs font-semibold text-blue-700">
                        {POINTS_PER_QUESTION}점
                      </span>
                    </div>

                    <span
                      className={`text-xs font-semibold ${
                        typeof selectedIndex === "number"
                          ? "text-blue-600"
                          : "text-slate-400"
                      }`}
                    >
                      {typeof selectedIndex === "number"
                        ? "선택 완료 (변경 가능)"
                        : "미응답"}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-bold text-slate-900 sm:text-lg">
                    {q.question}
                  </h3>

                  {q.code && (
                    <div className="mt-3">
                      <PythonCodeViewer
                        filename={q.filename ?? `quiz_${q.id}.py`}
                        code={q.code}
                      />
                    </div>
                  )}

                  <div
                    role="radiogroup"
                    aria-label={`${q.number}번 문제 보기`}
                    className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                  >
                    {q.options.map((opt) => {
                      const isSelected = selectedIndex === opt.index;
                      return (
                        <button
                          key={opt.index}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => handleSelectOption(q.id, opt.index)}
                          className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                            isSelected
                              ? "border-blue-600 bg-blue-50 font-semibold text-blue-950 ring-1 ring-blue-600"
                              : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-slate-50"
                          }`}
                        >
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                              isSelected
                                ? "border-blue-600 bg-blue-600 text-white"
                                : "border-slate-300 bg-slate-50 text-slate-600"
                            }`}
                          >
                            {opt.marker}
                          </span>
                          <span className="break-words">{opt.text}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </section>

          {/* 칭찬 코멘트 2개 필수 입력 */}
          <section
            aria-label="칭찬 코멘트 입력"
            className="rounded-2xl border border-slate-200 bg-white p-6"
          >
            <h2 className="text-sm font-bold text-blue-950 sm:text-base">
              학습 소감 및 칭찬 코멘트 <span className="text-blue-600">*</span>
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Function Lab 학습 과정에서 좋았던 점이나 스스로에게 전하는 칭찬
              코멘트 2가지를 작성해 주세요.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="final-test-praise-1"
                  className="block text-xs font-bold text-blue-950 sm:text-sm"
                >
                  칭찬 코멘트 1 <span className="text-blue-600">*</span>
                </label>
                <textarea
                  id="final-test-praise-1"
                  rows={3}
                  value={praiseComment1}
                  onChange={(e) => {
                    setPraiseComment1(e.target.value);
                    setValidationError(null);
                  }}
                  placeholder="예: 함수의 호출과 반환값 흐름을 끝까지 차근차근 이해했습니다."
                  className="mt-1.5 w-full resize-y rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="final-test-praise-2"
                  className="block text-xs font-bold text-blue-950 sm:text-sm"
                >
                  칭찬 코멘트 2 <span className="text-blue-600">*</span>
                </label>
                <textarea
                  id="final-test-praise-2"
                  rows={3}
                  value={praiseComment2}
                  onChange={(e) => {
                    setPraiseComment2(e.target.value);
                    setValidationError(null);
                  }}
                  placeholder="예: 리스트와 딕셔너리 참조 개념까지 포기하지 않고 완주했습니다."
                  className="mt-1.5 w-full resize-y rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* 제출 오류 / 누락 안내 및 제출 버튼 */}
          <section className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
            {validationError && (
              <div
                role="alert"
                className="mb-4 rounded-lg border border-rose-300 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800 sm:text-sm"
              >
                {validationError}
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="mb-4 flex flex-col gap-3 rounded-lg border border-rose-300 bg-rose-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-xs font-bold text-rose-900 sm:text-sm">
                    평가 결과 저장에 실패했습니다
                  </p>
                  <p className="mt-0.5 text-xs text-rose-800">{submitError}</p>
                </div>
                <button
                  type="button"
                  onClick={handleConfirmSubmit}
                  disabled={isSubmitting}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-rose-700 bg-rose-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <RotateCcwIcon className="h-3.5 w-3.5" />
                  <span>{isSubmitting ? "채점 및 저장 중..." : "다시 시도하기"}</span>
                </button>
              </div>
            )}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-bold text-blue-950">
                  답안 작성을 마쳤나요?
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  {canOpenConfirm
                    ? "이름, 학번 및 5개 문항 응답이 모두 완료되었습니다."
                    : `미입력 항목: ${missingItems.join(", ")}`}
                </p>
              </div>

              <button
                type="button"
                onClick={handleRequestSubmit}
                disabled={isSubmitting}
                className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
                  canOpenConfirm
                    ? "bg-blue-950 text-white hover:bg-blue-900"
                    : "border border-slate-300 bg-white text-slate-500 hover:border-slate-400"
                }`}
              >
                <ClipboardCheckIcon className="h-4 w-4" />
                <span>{isSubmitting ? "채점 및 저장 중..." : "답안 제출하기"}</span>
              </button>
            </div>
          </section>
        </div>
      )}

      {/* 최종 제출 확인 모달 */}
      {isConfirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-submit-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <h2
              id="confirm-submit-title"
              className="text-lg font-bold text-blue-950"
            >
              최종 답안을 제출할까요?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              제출 후에는 답안을 수정할 수 없으며, 서버에서 즉시 채점이 진행됩니다.
            </p>

            <div className="mt-4 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs sm:text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">이름</span>
                <span className="font-bold text-blue-950">
                  {studentName.trim()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">학번</span>
                <span className="font-mono font-bold text-blue-950">
                  {studentId.trim()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">학과</span>
                <span className="font-bold text-blue-950">
                  {department.trim()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">응답 문항</span>
                <span className="font-bold text-blue-700">
                  {answeredCount} / {TOTAL_QUESTIONS}문항 완료
                </span>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setIsConfirmOpen(false)}
                disabled={isSubmitting}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                다시 검토하기
              </button>
              <button
                type="button"
                onClick={handleConfirmSubmit}
                disabled={isSubmitting}
                className="rounded-lg bg-blue-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "채점 및 저장 중..." : "최종 제출하기"}
              </button>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
