"use client";

import Link from "next/link";
import { ArrowRightIcon, CheckIcon, ClipboardCheckIcon } from "@/components/icons/LabIcons";

import { useLearningProgress } from "@/components/providers/ProgressProvider";
import { CURRICULUM_ITEMS, getNextRecommendedLesson } from "@/data/curriculum";

const CHAPTERS = CURRICULUM_ITEMS.filter((item) => item.kind === "chapter");
const TOPICS = ["입력 · 처리 · 결과", "정의 · 호출", "인수 · 매개변수", "전역 · 지역", "return · print", "리스트 · 딕셔너리"];

function HeroMachine() {
  return (
    <svg className="overview-machine" viewBox="0 0 600 400" aria-hidden="true">
      <defs>
        <pattern id="paper-dots" width="19" height="19" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#7547b8" opacity=".23" />
        </pattern>
      </defs>
      <path fill="url(#paper-dots)" d="M65 23h504v350H65z" />
      <path d="M24 288C98 288 108 111 211 111s138 189 239 189c58 0 103-49 104-106" fill="none" stroke="#a583d0" strokeWidth="2" strokeDasharray="5 8" />
      <ellipse cx="314" cy="334" rx="147" ry="18" fill="#57368b" opacity=".14" />
      <g transform="rotate(-12 315 190)">
        <path d="M220 166a95 95 0 0 1 190 0v134H220Z" fill="#3a225e" transform="translate(9 9)" />
        <path d="M220 166a95 95 0 0 1 190 0v134H220Z" fill="#ad86f5" stroke="#3a225e" strokeWidth="3" />
        <path d="M246 169a69 69 0 0 1 138 0v54H246Z" fill="#fff8e9" stroke="#3a225e" strokeWidth="3" />
        <text x="315" y="195" textAnchor="middle" fill="#3a225e" fontSize="58" fontWeight="800">× 2</text>
        <circle cx="271" cy="263" r="10" fill="#ffcb65" stroke="#3a225e" strokeWidth="2" />
        <path d="M304 253h54m-54 15h54" stroke="#3a225e" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g className="hero-token">
        <circle cx="126" cy="224" r="43" fill="#ffce68" stroke="#392455" strokeWidth="3" />
        <text x="126" y="238" textAnchor="middle" fill="#392455" fontSize="39" fontWeight="800">5</text>
      </g>
      <g className="hero-token hero-token-output">
        <path d="M488 150l45 26v52l-45 26-45-26v-52Z" fill="#b7edcc" stroke="#392455" strokeWidth="3" />
        <text x="488" y="216" textAnchor="middle" fill="#392455" fontSize="36" fontWeight="800">10</text>
      </g>
      <path d="M470 60q0 22 22 22-22 0-22 22 0-22-22-22 22 0 22-22ZM157 302q0 15 15 15-15 0-15 15 0-15-15-15 15 0 15-15Z" fill="#7447ba" />
      <text x="318" y="380" textAnchor="middle" fill="#55347d" className="hero-equation">double(5) = 10</text>
    </svg>
  );
}

function MiniDiagram({ chapter }: { chapter: number }) {
  const subjects = [
    <><circle cx="42" cy="59" r="21" fill="#ffca74"/><path d="M74 89V42a37 37 0 0 1 74 0v47Z" fill="currentColor"/><text x="111" y="62" fill="white">×2</text><path d="m180 33 24 14v27l-24 14-24-14V47Z" fill="#b5e6bc"/></>,
    <><circle cx="112" cy="54" r="41" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 6"/><circle cx="112" cy="54" r="29" fill="currentColor"/><path d="m105 39 21 15-21 15Z" fill="white"/><circle cx="77" cy="32" r="10" fill="#ffd18a"/><circle cx="150" cy="73" r="10" fill="#9ce3ce"/></>,
    <><path d="M32 37c62 0 74 41 149 41M32 78c62 0 74-41 149-41" fill="none" stroke="currentColor" strokeWidth="4"/><circle cx="33" cy="37" r="16" fill="#ffcb73"/><circle cx="33" cy="78" r="16" fill="#f2a7c6"/><circle cx="184" cy="37" r="19" fill="none" stroke="currentColor" strokeWidth="3"/><circle cx="184" cy="78" r="19" fill="none" stroke="currentColor" strokeWidth="3"/></>,
    <><ellipse cx="110" cy="54" rx="88" ry="43" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 6"/><ellipse cx="131" cy="54" rx="49" ry="33" fill="#ccd3ff"/><text x="54" y="61" fill="currentColor">x</text><text x="132" y="61" fill="currentColor">x</text></>,
    <><path d="M30 54h63q28 0 38-16t40-16M93 54q28 0 38 16t40 16" fill="none" stroke="currentColor" strokeWidth="4"/><circle cx="30" cy="54" r="16" fill="#ffc87d"/><path d="m176 7 27 15-27 15Z" fill="currentColor"/><path d="M173 75h28m-28 10h28m-28 10h19" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/></>,
    <><path d="M45 29q44 0 65 27M45 82q44 0 65-26" fill="none" stroke="currentColor" strokeWidth="3"/><circle cx="43" cy="29" r="13" fill="#a7d9ff"/><circle cx="43" cy="82" r="13" fill="#c8abff"/><path d="m154 13 46 25v37l-46 25-46-25V38Z" fill="currentColor"/><path d="m108 38 46 24 46-24m-46 24v38" fill="none" stroke="white" strokeOpacity=".65" strokeWidth="2"/></>,
  ];
  return <svg className="overview-mini" viewBox="0 0 220 108" aria-hidden="true">{subjects[chapter - 1]}</svg>;
}
export function MainOverview() {
  const { progress, completedSet, completedCount } = useLearningProgress();
  const next = getNextRecommendedLesson(progress.completedIds);
  const resumeId = progress.lastVisitedId && !completedSet.has(progress.lastVisitedId) ? progress.lastVisitedId : next.id;
  const started = completedCount > 0 || progress.lastVisitedId !== null;

  return (
    <div className="overview-v2">
      <section className="overview-hero" aria-labelledby="overview-title">
        <div className="overview-copy">
          <p className="overview-kicker">파이썬 인터랙티브 코스</p>
          <h1 id="overview-title">함수를<br />움직여 보세요.</h1>
          <p className="overview-deck">값을 넣고 실행하며 파이썬 함수의 원리를 발견하세요.</p>
          <Link className="overview-cta" href={`/learn/${resumeId}`}>
            {started ? "이어서 학습하기" : "첫 실험 시작하기"} <ArrowRightIcon aria-hidden="true" />
          </Link>
        </div>
        <HeroMachine />
      </section>

      <section className="overview-curriculum" aria-labelledby="overview-chapters">
        <div className="overview-section-title">
          <h2 id="overview-chapters">실험 목차</h2>
          <span>{CHAPTERS.filter((item) => completedSet.has(item.id)).length} / {CHAPTERS.length} 챕터 완료</span>
        </div>
        <div className="overview-chapters">
          {CHAPTERS.map((chapter) => (
            <Link href={`/learn/${chapter.id}`} key={chapter.id} className="overview-chapter" data-chapter={chapter.order}>
              <div className="overview-chapter-top">
                <span>CH {String(chapter.order).padStart(2, "0")}</span>
                {completedSet.has(chapter.id) ? <CheckIcon aria-label="완료" /> : <ArrowRightIcon aria-hidden="true" />}
              </div>
              <MiniDiagram chapter={chapter.order} />
              <h3>{chapter.title}</h3>
              <p>{TOPICS[chapter.order - 1]}</p>
            </Link>
          ))}
        </div>

        <Link href="/learn/final-test" className="overview-assessment">
          <ClipboardCheckIcon aria-hidden="true" />
          <span><strong>최종 평가</strong><small>객관식 5문제</small></span>
          {completedSet.has("final-test") && <span className="overview-assessment-complete">완료</span>}
          <ArrowRightIcon aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
