"use client";

import { useEffect, useRef, useState } from "react";

const STEP_DURATION_MS = 1350;

export function usePlayback(totalSteps: number) {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastStep = totalSteps - 1;

  useEffect(() => {
    if (!isPlaying || stepIndex >= lastStep) return;

    timer.current = setTimeout(() => {
      const nextStep = stepIndex + 1;
      setStepIndex(nextStep);
      if (nextStep === lastStep) setPlaying(false);
    }, STEP_DURATION_MS / speed);

    return () => {
      if (timer.current !== null) clearTimeout(timer.current);
    };
  }, [isPlaying, lastStep, speed, stepIndex]);

  function pause() {
    if (timer.current !== null) clearTimeout(timer.current);
    setPlaying(false);
  }

  function seek(index: number) {
    pause();
    setStepIndex(Math.min(lastStep, Math.max(0, index)));
  }

  function playFrom(index: number) {
    setStepIndex(index);
    setPlaying(true);
  }

  function toggle() {
    if (isPlaying) {
      pause();
    } else {
      playFrom(stepIndex === lastStep ? 0 : stepIndex);
    }
  }

  return { stepIndex, totalSteps, isPlaying, speed, setSpeed, seek, playFrom, toggle };
}

export type Playback = ReturnType<typeof usePlayback>;
