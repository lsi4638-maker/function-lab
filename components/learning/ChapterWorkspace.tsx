"use client";

import { useEffect } from "react";
import { BookOpenIcon } from "@/components/icons/LabIcons";
import { Chapter01Lab } from "@/components/labs/Chapter01Lab";
import { Chapter02Lab } from "@/components/labs/Chapter02Lab";
import { Chapter03Lab } from "@/components/labs/Chapter03Lab";
import { Chapter04Lab } from "@/components/labs/Chapter04Lab";
import { Chapter05Lab } from "@/components/labs/Chapter05Lab";
import { Chapter06Lab } from "@/components/labs/Chapter06Lab";
import { useLearningProgress } from "@/components/providers/ProgressProvider";
import type { CurriculumItem } from "@/types/curriculum";

const LABS = [
  Chapter01Lab, Chapter02Lab, Chapter03Lab, Chapter04Lab, Chapter05Lab, Chapter06Lab,
];

const QUESTIONS = [
  "같은 계산을 여러 번 해야 한다면 어떻게 묶을까요?",
  "함수를 만드는 순간과 실행되는 순간은 어떻게 다를까요?",
  "이름이 다른 변수 사이에 값은 어떤 순서로 전달될까요?",
  "함수 안에서 값을 바꾸면 밖에서도 바뀔까요?",
  "함수에서 계산한 값은 어디로 갈까요?",
  "두 변수가 같은 객체를 가리키면 무엇이 바뀔까요?",
];

export function ChapterWorkspace({ lesson }: { lesson: CurriculumItem }) {
  const { setLastVisited } = useLearningProgress();
  const Lab = LABS[lesson.order - 1];

  useEffect(() => {
    setLastVisited(lesson.id);
  }, [lesson.id, setLastVisited]);

  return (
    <article className="lab-lesson" data-chapter={lesson.order}>
      <header className="lab-lesson-header">
        <p>{lesson.code}</p>
        <h1>{lesson.title}</h1>
        <span>{QUESTIONS[lesson.order - 1]}</span>
      </header>
      {Lab && <Lab key={lesson.id} />}
      <details className="lab-details">
        <summary><BookOpenIcon aria-hidden="true" /> 개념 도움말</summary>
        <div className="lab-concepts">
          {lesson.concepts?.map((block) => (
            <section key={block.id}>
              <h2>{block.title}</h2>
              {block.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {block.bullets && (
                <dl>{block.bullets.map((bullet) => (
                  <div key={bullet.label}>
                    <dt>{bullet.label}</dt><dd>{bullet.description}</dd>
                  </div>
                ))}</dl>
              )}
              {block.keyPoint && <p><strong>{block.keyPoint}</strong></p>}
            </section>
          ))}
        </div>
      </details>
    </article>
  );
}
