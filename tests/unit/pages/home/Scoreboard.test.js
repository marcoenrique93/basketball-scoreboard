import { describe, it, expect } from "vitest";
import { incrementScoreBy } from "../../../../scripts/pages/home/Scoreboard";

describe("Scoreboard business logic", () => {
  it("Should increment score by 1", () => {
    let score = 1;
    score = incrementScoreBy(score, 1);
    expect(score).toBe(2);
  });
  it("Should increment score by 2", () => {
    let score = 1;
    score = incrementScoreBy(score, 2);
    expect(score).toBe(3);
  });
  it("Should increment score by 3", () => {
    let score = 1;
    score = incrementScoreBy(score, 3);
    expect(score).toBe(4);
  });
});
