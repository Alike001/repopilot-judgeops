# Architecture

## Runtime

- Next.js app router for web UI and API routes.
- TypeScript domain modules in `lib/`.
- Deterministic demo audit engine for judge-safe local execution.
- Future production workers can replace demo checks with GitHub, Docker, LLM, and queue integrations.

## Agent loop

1. Plan rubric-specific inspection.
2. Inspect repository metadata and files.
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

## Production hardening roadmap

- GitHub App authentication.
- Disposable Docker worker sandboxes.
- Redis queue for long-running audits.
- PostgreSQL persistence and pgvector memory.
- OpenAI Agents SDK or LangGraph orchestration.
- LangSmith/OpenTelemetry traces.
- Rate limiting and per-workspace quotas.
