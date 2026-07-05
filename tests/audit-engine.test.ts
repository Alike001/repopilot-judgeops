import { describe, expect, it } from "vitest";
import { buildDemoRun, buildJudgeScores, calculateReadiness } from "@/lib/audit-engine";

describe("audit engine", () => {
  it("calculates weighted readiness from judge scores", () => {
    const judges = buildJudgeScores({ hasDemo: true, hasTests: true, hasEnvExample: true });
    expect(calculateReadiness(judges)).toBe(92);
  });

  it("penalizes missing demo evidence for product value", () => {
    const judges = buildJudgeScores({ hasDemo: false });
    const kael = judges.find((judge) => judge.key === "kael");
    expect(kael?.score).toBeLessThan(8);
  });

  it("builds a complete demo run with approval, retry, memory, and artifacts", async () => {
    const run = await buildDemoRun();
    expect(run.status).toBe("completed");
    expect(run.steps.some((step) => step.retryCount > 0)).toBe(true);
    expect(run.steps.some((step) => step.status === "approved")).toBe(true);
    expect(run.memory.length).toBeGreaterThanOrEqual(3);
    expect(run.artifacts.map((artifact) => artifact.label)).toContain("Green-light command");
  });
});
