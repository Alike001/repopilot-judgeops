import type { JudgeKey, JudgeScore } from "@/lib/types";

export const judgeProfiles: Record<JudgeKey, Omit<JudgeScore, "score" | "summary" | "evidence" | "risks">> = {
  vex: {
    key: "vex",
    name: "Vex",
    weight: 30
  },
  kael: {
    key: "kael",
    name: "Kael",
    weight: 30
  },
  oryn: {
    key: "oryn",
    name: "Oryn",
    weight: 20
  },
  zera: {
    key: "zera",
    name: "Zera",
    weight: 20
  }
};

export const jurixChecklist = [
  "Public GitHub repository is reachable and has meaningful structure.",
  "README explains the agent, target users, setup, testing, demo, limitations, and architecture.",
  ".env.example lists required variables without leaking secrets.",
  "Tests, linting, type checking, Docker, and CI evidence are present.",
  "The agent loop plans, calls tools, retries, records memory, reflects, and supports approval gates.",
  "Live demo or walkthrough video is available and mapped to a short judge path.",
  "Product value is visible in a complete user journey, not only backend scripts.",
  "Originality is supported by differentiated architecture and evidence, not buzzwords."
];
