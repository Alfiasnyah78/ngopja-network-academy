import { describe, expect, it } from "vitest";

import {
  canUnlockPokja,
  createInitialProgress,
  getFinalScore,
  getGradeLabel,
  isJourneyComplete,
  type StageProgress,
} from "@/lib/learning";

describe("Pokja learning progression", () => {
  it("starts with Pokja 1 unlocked and later Pokja levels locked", () => {
    const progress = createInitialProgress();

    expect(canUnlockPokja(progress, 0)).toBe(true);
    expect(canUnlockPokja(progress, 1)).toBe(false);
    expect(canUnlockPokja(progress, 2)).toBe(false);
  });

  it("requires both the quiz and practice to finish before unlocking the next Pokja", () => {
    const progress = createInitialProgress();
    const pokjaOne = progress[0];
    expect(pokjaOne).toBeDefined();
    if (!pokjaOne) return;
    progress[0] = { quizComplete: true, practiceComplete: false };
    expect(canUnlockPokja(progress, 1)).toBe(false);
    progress[0] = { ...pokjaOne, quizComplete: true, practiceComplete: true };
    expect(canUnlockPokja(progress, 1)).toBe(true);
  });

  it("does not skip an unfinished earlier level", () => {
    const progress: StageProgress[] = createInitialProgress();
    progress[0] = { quizComplete: true, practiceComplete: true };
    progress[1] = { quizComplete: true, practiceComplete: false };

    expect(canUnlockPokja(progress, 2)).toBe(false);
  });

  it("marks the journey complete only after all four quizzes and practices", () => {
    const progress = createInitialProgress();
    expect(isJourneyComplete(progress)).toBe(false);
    const completed = progress.map(() => ({ quizComplete: true, practiceComplete: true }));
    expect(isJourneyComplete(completed)).toBe(true);
  });
});

describe("final result", () => {
  it("converts correct answers into a percentage score", () => {
    expect(getFinalScore(18, 24)).toBe(75);
    expect(getFinalScore(0, 0)).toBe(0);
  });

  it("shows an encouraging grade label for the final score", () => {
    expect(getGradeLabel(92)).toBe("Mantap banget!");
    expect(getGradeLabel(84)).toBe("Hebat!");
    expect(getGradeLabel(65)).toBe("Coba lagi — kamu bisa!");
  });
});