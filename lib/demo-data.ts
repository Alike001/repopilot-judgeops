import type { AnalyticsPoint, AuditRun, NotificationItem } from "@/lib/types";
import { defaultRepoUrl } from "@/lib/repo-inspector";

export const sampleRepoUrl = defaultRepoUrl;

export const analyticsSeries: AnalyticsPoint[] = [
  { label: "09:00", readiness: 62, reproducibility: 52, delivery: 44 },
  { label: "10:00", readiness: 71, reproducibility: 66, delivery: 58 },
  { label: "11:00", readiness: 78, reproducibility: 74, delivery: 69 },
  { label: "12:00", readiness: 86, reproducibility: 83, delivery: 81 },
  { label: "13:00", readiness: 92, reproducibility: 91, delivery: 89 }
];

export const notifications: NotificationItem[] = [
  {
    id: "notif-demo-ready",
    title: "Demo run completed",
    body: "RepoPilot JudgeOps is above the winning threshold with two documentation fixes queued.",
    severity: "info",
    timestamp: "2026-07-05T15:42:00.000Z",
    read: false
  },
  {
    id: "notif-approval",
    title: "Human approval gate armed",
    body: "RepoPilot will ask before opening fix PRs or touching repository files.",
    severity: "warning",
    timestamp: "2026-07-05T15:39:00.000Z",
    read: false
  },
  {
    id: "notif-risk",
    title: "Missing walkthrough video",
    body: "Zera may penalize delivery if the final submission has no demo link or video.",
    severity: "critical",
    timestamp: "2026-07-05T15:31:00.000Z",
    read: true
  }
];

export const emptyRunShell: Pick<AuditRun, "projectName" | "teamName" | "branch"> = {
  projectName: "RepoPilot JudgeOps",
  teamName: "Alike001",
  branch: "main"
};
