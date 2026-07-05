# Architecture

## Runtime

- Next.js app router for web UI and API routes.
- TypeScript domain modules in `lib/`.
- Lightweight GitHub repository inspector for public repo metadata and file-tree evidence.
- Deterministic fallback audit engine for judge-safe local execution when GitHub is unavailable.
- Future production workers can replace demo checks with GitHub, Docker, LLM, and queue integrations.

## Agent loop

1. Plan rubric-specific inspection.
2. Inspect repository metadata and files through the public GitHub API.
3. Execute reproducibility commands.
4. Retry failed tasks with bounded attempts.
5. Evaluate product and documentation evidence.
6. Pause for human approval before write actions.
7. Generate report, findings, artifacts, memory, and reflections.

## Data model

- `AuditRun`: persisted run state.
- `AuditStep`: visible tool execution event.
- `JudgeScore`: Vex/Kael/Oryn/Zera weighted score.
- `AuditFinding`: prioritized risk/fix item.
- `AuditArtifact`: command, file, URL, or metric evidence.
- `RepoInspection`: live/fallback repository evidence including README, tests, env template, CI, Docker, docs, and metadata.

## Production hardening roadmap

- GitHub App authentication and deeper private repo scans.
- Disposable Docker worker sandboxes.
- Redis queue for long-running audits.
- PostgreSQL persistence and pgvector memory.
- OpenAI Agents SDK or LangGraph orchestration.
- LangSmith/OpenTelemetry traces.
- Rate limiting and per-workspace quotas.
