## Goal
Build RepoPilot JudgeOps: a production-shaped AI-agent product that helps hackathon builders audit a public repository before submission, run reproducibility checks, score it against Jurix-style AI judge rubrics, and produce a judge-ready evidence pack with fix recommendations.

## Constraints
Use Next.js, TypeScript, Tailwind, shadcn-inspired local components, Framer Motion, accessible responsive UI, dark/light mode, demo mode with sample users/data, and no mandatory external API keys for the default demo. The agent must not be a chatbot: it must plan, execute tool-like checks, retry failed checks, maintain run memory, support human approval gates, stream/progress visually, and expose clean API boundaries. Keep the initial implementation self-contained and CI-ready with linting, type checking, tests, Docker, environment validation, and strong README/submission docs.

## Acceptance
`npm run green-light` passes from the project root, the app runs with `npm run dev`, the landing page, onboarding, dashboard, audit run detail, settings, notifications, analytics, and one-click demo mode are implemented, and the README clearly explains problem, target users, architecture, setup, env vars, demo path, video script, pitch, judge talking points, roadmap, and limitations.
