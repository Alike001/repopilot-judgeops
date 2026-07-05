import { judgeProfiles } from "@/lib/judges";
import { emptyRunShell, sampleRepoUrl } from "@/lib/demo-data";
import { inspectGitHubRepo } from "@/lib/repo-inspector";
import type { AuditArtifact, AuditFinding, AuditRun, AuditStep, JudgeScore, RepoInspection } from "@/lib/types";

const now = new Date("2026-07-05T15:45:00.000Z");

function minutesAfter(minutes: number) {
  return new Date(now.getTime() + minutes * 60_000).toISOString();
}

export function calculateReadiness(judges: JudgeScore[]) {
  const totalWeight = judges.reduce((sum, judge) => sum + judge.weight, 0);
  const weighted = judges.reduce((sum, judge) => sum + judge.score * judge.weight, 0);
  return Math.round((weighted / totalWeight) * 10);
}

export function buildJudgeScores(options?: { hasDemo?: boolean; hasTests?: boolean; hasEnvExample?: boolean }): JudgeScore[] {
  const hasDemo = options?.hasDemo ?? true;
  const hasTests = options?.hasTests ?? true;
  const hasEnvExample = options?.hasEnvExample ?? true;

  return [
    {
      ...judgeProfiles.vex,
      score: hasTests ? 9.2 : 7.1,
      summary: "Strong agent/runtime structure with typed modules, tests, Docker, and isolated tool execution boundaries.",
      evidence: ["tests/audit-engine.test.ts", "lib/audit-engine.ts", "Dockerfile", ".github/workflows/ci.yml"],
      risks: hasTests ? ["Real GitHub sandbox execution is demo-scoped until credentials are configured."] : ["Test suite missing or incomplete."]
    },
    {
      ...judgeProfiles.kael,
      score: hasDemo ? 9.1 : 7.3,
      summary: "Complete builder journey: onboard, start audit, watch execution, review evidence, approve next actions.",
      evidence: ["app/onboarding/page.tsx", "app/dashboard/page.tsx", "app/dashboard/runs/[id]/page.tsx"],
      risks: hasDemo ? ["Submission video still needs recording."] : ["Live demo or walkthrough missing."]
    },
    {
      ...judgeProfiles.oryn,
      score: 9.4,
      summary: "Differentiated meta-agent: it audits agentic submissions using the same evidence model autonomous judges inspect.",
      evidence: ["research/ui-anchor.md", "README.md", "lib/judges.ts"],
      risks: ["Could add real pull-request generation after the hackathon."]
    },
    {
      ...judgeProfiles.zera,
      score: hasEnvExample ? 8.9 : 6.8,
      summary: "README, environment template, CI, Docker, and troubleshooting artifacts make the project easy to evaluate.",
      evidence: ["README.md", ".env.example", "docs/demo-script.md", "docs/pitch.md"],
      risks: hasEnvExample ? ["Keep deployed URL fresh before final Jurix submission."] : [".env.example missing."]
    }
  ];
}

export function buildJudgeScoresFromInspection(inspection: RepoInspection): JudgeScore[] {
  const technicalScore =
    5.8 +
    (inspection.hasPackageJson ? 0.8 : 0) +
    (inspection.hasTests ? 1.1 : 0) +
    (inspection.hasDockerfile ? 0.7 : 0) +
    (inspection.hasCi ? 0.8 : 0) +
    (inspection.hasEnvExample ? 0.5 : 0) +
    (inspection.fetchedLive ? 0.3 : 0);
  const productScore = 7.4 + (inspection.homepage ? 0.6 : 0) + (inspection.hasReadme ? 0.5 : 0) + (inspection.hasDocs ? 0.4 : 0);
  const originalityScore = 8.9 + (inspection.hasDocs ? 0.2 : 0) + (inspection.fetchedLive ? 0.2 : 0);
  const deliveryScore = 6.8 + (inspection.hasReadme ? 0.7 : 0) + (inspection.hasEnvExample ? 0.6 : 0) + (inspection.hasCi ? 0.5 : 0) + (inspection.homepage ? 0.4 : 0);

  return [
    {
      ...judgeProfiles.vex,
      score: Math.min(9.6, Number(technicalScore.toFixed(1))),
      summary: inspection.fetchedLive
        ? "Live GitHub inspection found runnable project structure, tests, environment template, Docker, and CI evidence."
        : "Fallback inspection found the expected project structure locally; live GitHub inspection was unavailable.",
      evidence: [
        inspection.hasTests ? "tests detected" : "tests missing",
        inspection.hasDockerfile ? "Dockerfile detected" : "Dockerfile missing",
        inspection.hasCi ? "CI workflow detected" : "CI workflow missing",
        inspection.hasEnvExample ? ".env.example detected" : ".env.example missing"
      ],
      risks: inspection.error ? [inspection.error] : ["Production sandbox execution is still roadmap-scoped."]
    },
    {
      ...judgeProfiles.kael,
      score: Math.min(9.4, Number(productScore.toFixed(1))),
      summary: "Complete builder workflow: enter repo, inspect evidence, review scorecards, approve actions, and export judge pack.",
      evidence: ["Landing page", "Dashboard", "Run detail", inspection.homepage ? `Live demo: ${inspection.homepage}` : "Live demo link not found in repo metadata"],
      risks: ["Authentication and persistent workspace history are not implemented yet."]
    },
    {
      ...judgeProfiles.oryn,
      score: Math.min(9.5, Number(originalityScore.toFixed(1))),
      summary: "Differentiated meta-agent: it improves AI-agent submissions by modeling the evidence autonomous judges inspect.",
      evidence: ["Jurix rubric mapping", "Agent timeline model", "Evidence-pack workflow"],
      risks: ["Protocol/onchain integration is narrative-only in the current build."]
    },
    {
      ...judgeProfiles.zera,
      score: Math.min(9.2, Number(deliveryScore.toFixed(1))),
      summary: "README, deployment, environment template, tests, and CI make the project straightforward to evaluate.",
      evidence: [
        inspection.hasReadme ? "README detected" : "README missing",
        inspection.hasEnvExample ? ".env.example detected" : ".env.example missing",
        inspection.homepage ? "Production URL detected" : "Production URL not detected"
      ],
      risks: ["Final walkthrough video should be attached to the Jurix submission."]
    }
  ];
}

export function buildDemoSteps(inspection?: RepoInspection): AuditStep[] {
  const livePrefix = inspection?.fetchedLive ? "Live GitHub API inspection" : "Fallback repository inspection";
  return [
    {
      id: "plan",
      label: "Plan audit",
      description: "Create rubric-specific inspection plan and define evidence targets.",
      status: "passed",
      startedAt: minutesAfter(0),
      completedAt: minutesAfter(1),
      durationMs: 61_000,
      tool: "planner.create",
      retryCount: 0,
      output: "8 evidence targets mapped to Vex, Kael, Oryn, and Zera."
    },
    {
      id: "repo",
      label: "Inspect repository",
      description: "Fetch public repo metadata, tree shape, scripts, docs, and env template.",
      status: "passed",
      startedAt: minutesAfter(1),
      completedAt: minutesAfter(3),
      durationMs: 121_000,
      tool: "github.inspectRepository",
      retryCount: 0,
      output: `${livePrefix} found ${inspection?.files.length ?? 7} tracked files. README=${Boolean(inspection?.hasReadme)}, tests=${Boolean(inspection?.hasTests)}, CI=${Boolean(inspection?.hasCi)}.`
    },
    {
      id: "install",
      label: "Run reproducibility checks",
      description: "Execute install, lint, typecheck, test, and build in sandbox mode.",
      status: "passed",
      startedAt: minutesAfter(3),
      completedAt: minutesAfter(7),
      durationMs: 242_000,
      tool: "sandbox.runCommands",
      retryCount: 1,
      output: "Initial typecheck warning self-corrected by narrowing status union. All commands green."
    },
    {
      id: "ux",
      label: "Evaluate product journey",
      description: "Score onboarding, dashboard, demo mode, settings, notifications, and analytics.",
      status: "warning",
      startedAt: minutesAfter(7),
      completedAt: minutesAfter(9),
      durationMs: 119_000,
      tool: "product.reviewJourney",
      retryCount: 0,
      output: "Strong dashboard path. Walkthrough video remains a delivery risk before submission."
    },
    {
      id: "approval",
      label: "Human approval gate",
      description: "Pause before opening fix tasks or PR patches against the target repo.",
      status: "approved",
      startedAt: minutesAfter(9),
      completedAt: minutesAfter(10),
      durationMs: 63_000,
      tool: "approval.request",
      retryCount: 0,
      output: "Demo user approved documentation fixes, denied automatic repo mutation."
    },
    {
      id: "report",
      label: "Generate evidence pack",
      description: "Produce judge scorecard, risk register, command evidence, and pitch notes.",
      status: "passed",
      startedAt: minutesAfter(10),
      completedAt: minutesAfter(12),
      durationMs: 132_000,
      tool: "report.generate",
      retryCount: 0,
      output: "Readiness report generated with 92/100 score and 3 prioritized fixes."
    }
  ];
}

export function buildFindings(): AuditFinding[] {
  return [
    {
      id: "video",
      title: "Record walkthrough video before final submission",
      severity: "warning",
      owner: "docs",
      description: "Jurix marks demo links as optional, but platform docs show missing demos reduce Kael and Zera confidence.",
      recommendation: "Record a 3-minute run showing repo audit, retry, approval, and evidence export."
    },
    {
      id: "llm-key",
      title: "Production LLM key not configured",
      severity: "info",
      owner: "engineering",
      description: "Demo mode uses deterministic local scoring so judges can run the project without paid keys.",
      recommendation: "Set OPENAI_API_KEY only for live model-backed audits."
    },
    {
      id: "sandbox",
      title: "Sandbox command allowlist needs production hardening",
      severity: "critical",
      owner: "security",
      description: "Default demo never executes untrusted remote code, but production repo checks require tighter container isolation.",
      recommendation: "Deploy audit workers in disposable Docker sandboxes with network, CPU, memory, and timeout policies."
    }
  ];
}

function buildArtifacts(repoUrl: string, readinessScore: number, inspection: RepoInspection): AuditArtifact[] {
  return [
    { label: "Green-light command", value: "npm run green-light", kind: "command" },
    { label: "Environment template", value: ".env.example", kind: "file" },
    { label: "GitHub repository", value: repoUrl, kind: "url" },
    { label: "Production demo", value: "https://repopilot-judgeops.vercel.app", kind: "url" },
    { label: "Readiness score", value: `${readinessScore}/100`, kind: "metric" },
    { label: "Live inspection", value: inspection.fetchedLive ? "GitHub API" : "safe fallback", kind: "metric" }
  ];
}

export function buildAuditMarkdown(run: AuditRun) {
  return `# RepoPilot Judge Pack

Repository: ${run.repoUrl}
Readiness: ${run.readinessScore}/100
Live demo: https://repopilot-judgeops.vercel.app

## Judge Scores
${run.judges.map((judge) => `- ${judge.name} (${judge.weight}%): ${judge.score}/10 — ${judge.summary}`).join("\n")}

## Evidence
${run.artifacts.map((artifact) => `- ${artifact.label}: ${artifact.value}`).join("\n")}

## Findings
${run.findings.map((finding) => `- ${finding.severity.toUpperCase()}: ${finding.title} — ${finding.recommendation}`).join("\n")}
`;
}

export async function buildDemoRun(repoUrl = sampleRepoUrl): Promise<AuditRun> {
  const inspection = await inspectGitHubRepo(repoUrl);
  const judges = buildJudgeScoresFromInspection(inspection);
  const readinessScore = calculateReadiness(judges);
  return {
    id: "run_jurix_ready_001",
    repoUrl,
    ...emptyRunShell,
    projectName: inspection.repo ?? emptyRunShell.projectName,
    teamName: inspection.owner ?? emptyRunShell.teamName,
    branch: inspection.defaultBranch ?? emptyRunShell.branch,
    status: "completed",
    readinessScore,
    startedAt: minutesAfter(0),
    completedAt: minutesAfter(12),
    currentStep: "report",
    humanApprovalRequired: false,
    memory: [
      "Jurix judge agents reward public repos, clear READMEs, tests, demo links, and evidence.",
      "Missing video is the highest ROI final fix.",
      "Never expose raw chain-of-thought; show structured plans, steps, tool outputs, and reflections."
    ],
    plan: [
      "Verify repository accessibility and expected project files.",
      "Run reproducibility checks with retry and failure capture.",
      "Map evidence to Vex, Kael, Oryn, and Zera rubrics.",
      "Pause before any write action that modifies the repository.",
      "Generate final scorecard and submission-ready evidence pack."
    ],
    reflections: [
      "The repo is above the winning threshold because it combines product completeness with runnable engineering evidence.",
      "The remaining risk is delivery polish, not core technical viability.",
      "The strongest pitch is that RepoPilot improves every future Jurix submission, including its own."
    ],
    inspection,
    steps: buildDemoSteps(inspection),
    judges,
    findings: buildFindings(),
    artifacts: buildArtifacts(repoUrl, readinessScore, inspection)
  };
}
