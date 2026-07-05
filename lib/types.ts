export type JudgeKey = "vex" | "kael" | "oryn" | "zera";

export type RunStatus = "queued" | "running" | "needs_approval" | "completed" | "failed";

export type StepStatus = "pending" | "running" | "passed" | "warning" | "failed" | "retrying" | "approved";

export type Severity = "info" | "warning" | "critical";

export interface JudgeScore {
  key: JudgeKey;
  name: string;
  weight: number;
  score: number;
  summary: string;
  evidence: string[];
  risks: string[];
}

export interface AuditStep {
  id: string;
  label: string;
  description: string;
  status: StepStatus;
  startedAt?: string;
  completedAt?: string;
  durationMs?: number;
  tool: string;
  retryCount: number;
  output: string;
}

export interface AuditFinding {
  id: string;
  title: string;
  severity: Severity;
  owner: "engineering" | "product" | "docs" | "security";
  description: string;
  recommendation: string;
}

export interface AuditArtifact {
  label: string;
  value: string;
  kind: "command" | "file" | "url" | "metric";
}

export interface RepoInspection {
  repoUrl: string;
  owner?: string;
  repo?: string;
  defaultBranch?: string;
  description?: string;
  homepage?: string;
  files: string[];
  hasReadme: boolean;
  hasPackageJson: boolean;
  hasEnvExample: boolean;
  hasTests: boolean;
  hasDockerfile: boolean;
  hasCi: boolean;
  hasDocs: boolean;
  fetchedLive: boolean;
  error?: string;
}

export interface AuditRun {
  id: string;
  repoUrl: string;
  branch: string;
  projectName: string;
  teamName: string;
  status: RunStatus;
  readinessScore: number;
  startedAt: string;
  completedAt?: string;
  currentStep: string;
  humanApprovalRequired: boolean;
  memory: string[];
  plan: string[];
  reflections: string[];
  inspection: RepoInspection;
  steps: AuditStep[];
  judges: JudgeScore[];
  findings: AuditFinding[];
  artifacts: AuditArtifact[];
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  severity: Severity;
  timestamp: string;
  read: boolean;
}

export interface AnalyticsPoint {
  label: string;
  readiness: number;
  reproducibility: number;
  delivery: number;
}
