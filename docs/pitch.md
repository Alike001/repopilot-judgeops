# Pitch

## 30-second pitch

Hackathon teams lose points because their repositories are hard to run, thinly documented, and missing proof. RepoPilot JudgeOps is an autonomous AI agent that audits a repo before submission. It plans the inspection, checks the codebase, runs reproducibility commands, retries failures, pauses for human approval, and generates a judge-ready evidence pack scored against Vex, Kael, Oryn, and Zera.

## 2-minute pitch

Jurix is different because AI agents automatically clone, inspect, and score our code. That changes what a winning submission needs: not just a good idea, but a repo that survives autonomous evaluation.

RepoPilot is built for that reality. A builder enters a GitHub repo, and the agent creates a rubric-specific plan. It inspects public GitHub metadata and file-tree evidence including README, env files, tests, CI, Docker, demo links, and architecture docs. It records memory, asks for approval before write actions, and produces a final readiness report.

The product is useful beyond this hackathon. Every AI-agent team, OSS maintainer, grant recipient, and hackathon builder needs reproducibility and delivery checks before a reviewer or automated judge touches the project.

## Judge Q&A

**Demo video:** https://youtu.be/ACcinaWlI5o

**Why is this original?**  
Most teams build an agent for an external workflow. RepoPilot builds an agent for the new reality of AI-judged software delivery.

**Why is it not a chatbot?**  
The primary artifact is an execution run: steps, tool calls, retries, approval gates, memory, reflections, scores, findings, and evidence.

**What is production-ready here?**  
Typed modules, public GitHub inspection, API routes, env validation, tests, Docker, CI, structured logging-ready models, and a sandbox-first architecture.

**What is the next milestone?**  
Real GitHub App integration, disposable Docker audit workers, PR patch generation, video artifact export, and LangGraph-backed durable execution.
