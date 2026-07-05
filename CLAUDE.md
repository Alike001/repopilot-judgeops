# RepoPilot JudgeOps

RepoPilot is a Next.js/TypeScript hackathon product for autonomous repository readiness audits. It must optimize for Jurix AI judge evidence: runnable repo, clear docs, tests, env example, clean tool boundaries, product completeness, and demo polish.

## Commands

- `npm run dev`
- `npm run test`
- `npm run green-light`

## Conventions

- Keep agent behavior structured as plans, steps, tool outputs, findings, memory, and reflections.
- Do not expose raw chain-of-thought in the UI.
- Demo mode must run without paid external API keys.
- Production integrations belong behind clear module boundaries.
- UI should feel like Trigger.dev/Linear/BetterStack: operational, compact, polished, and high-signal.

## Anti-patterns

- No generic chatbot-first UI.
- No gradient/orb hero backgrounds.
- No fake user names like John Doe or Jane Smith.
- No hidden setup steps outside README and `.env.example`.
- No untrusted code execution outside a sandbox design.

## Verification

Before claiming done, run `npm run green-light`.
