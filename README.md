# RepoPilot JudgeOps

Autonomous repository readiness agent for AI-judged hackathons.

RepoPilot audits a public repository before submission, runs reproducibility checks, scores it against Jurix-style AI judge rubrics, and produces a judge-ready evidence pack.

## Live Demo

Production: https://repopilot-judgeops.vercel.app

Video demo: https://youtu.be/ACcinaWlI5o

## Problem

AI hackathon judges do not browse like humans. They clone repositories, inspect README quality, scan file structure, look for tests and env examples, verify demo links, and punish weak delivery. Builders need a pre-submission agent that finds those issues first.

## Solution

RepoPilot turns a repository into an execution run:

- Plans rubric-specific checks.
- Inspects repo structure and documentation.
- Runs install/lint/typecheck/test/build checks.
- Retries failed tasks.
- Maintains run memory.
- Pauses for human approval before write actions.
- Scores Vex, Kael, Oryn, and Zera criteria.
- Exports artifacts, findings, and pitch-ready evidence.

## Features

- Beautiful landing page, onboarding, dashboard, run detail, settings, notifications, analytics.
- One-click demo mode with seeded repository audit.
- Lightweight public GitHub inspection for README, tests, env example, Docker, CI, docs, and package metadata.
- Dynamic score calculation from repository evidence with safe fallback when GitHub is unavailable.
- Structured agent timeline with tool calls, retries, approval, outputs, memory, and reflections.
- Dark/light mode.
- Type-safe domain model.
- API routes for health and demo audits.
- Environment validation.
- Tests, linting, type checking, Docker, and CI workflow.

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- Framer Motion
- Recharts
- Lucide icons
- Zod
- Vitest

## Screenshots

Place final screenshots here after deployment:

- `screenshots/landing.png`
- `screenshots/dashboard.png`
- `screenshots/run-detail.png`
- `screenshots/settings.png`

## Installation

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npm run green-light
```

This runs lint, type checking, tests, and production build.

## Environment Variables

See `.env.example`.

Demo mode works without paid API keys. `OPENAI_API_KEY`, `GITHUB_TOKEN`, `DATABASE_URL`, and `REDIS_URL` are reserved for production integrations.

## Demo

Live demo: https://repopilot-judgeops.vercel.app
Video demo: https://youtu.be/ACcinaWlI5o

1. Open `/dashboard`.
2. Click `Run demo audit`.
3. The entered GitHub repo URL is passed into the audit run.
4. Open `/dashboard/runs/run_jurix_ready_001`.
5. Show repository inspection, Jurix checklist, timeline, judge scores, memory, findings, artifacts, export pack, and settings.

## Architecture

See `docs/architecture.md`.

## Roadmap

- GitHub App installation and authenticated private repo scans.
- Disposable Docker workers for untrusted code execution.
- LangGraph durable workflows.
- OpenAI Agents SDK tool orchestration and tracing.
- PR patch generation with human approval.
- Video/evidence export for hackathon submissions.
- Workspace billing, quotas, and team roles.

## Pitch

See `docs/pitch.md`.

## Video Script

See `docs/demo-script.md`.

## Judges' Talking Points

- **Vex:** typed code, tests, env validation, Docker, CI, clean agent domain modules.
- **Kael:** real builder workflow, polished onboarding/dashboard, live run visualization, production deployment.
- **Oryn:** meta-agentic judge readiness product built for autonomous software evaluation.
- **Zera:** README, setup, env example, architecture docs, demo script, reproducible commands, live demo URL.

## License

MIT
