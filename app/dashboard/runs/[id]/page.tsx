import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { AgentTimeline } from "@/components/agent-timeline";
import { Badge, Card, Metric } from "@/components/ui";
import { buildAuditMarkdown, buildDemoRun } from "@/lib/audit-engine";
import { jurixChecklist } from "@/lib/judges";

export default async function RunPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ repo?: string }> }) {
  const { id } = await params;
  const { repo } = await searchParams;
  if (id !== "run_jurix_ready_001") {
    notFound();
  }

  const run = await buildDemoRun(repo);
  const judgePack = buildAuditMarkdown(run);

  return (
    <AppShell>
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Badge tone="success">{run.status}</Badge>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight">{run.projectName}</h1>
          <p className="mt-2 font-mono text-sm text-foreground/55">{run.repoUrl}</p>
        </div>
        <div className="rounded-lg border border-border bg-card px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-foreground/50">Run ID</p>
          <p className="font-mono text-sm font-semibold">{run.id}</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Metric detail="weighted" label="Composite" tone="success" value={`${run.readinessScore}/100`} />
        {run.judges.map((judge) => (
          <Metric key={judge.key} detail={`${judge.weight}%`} label={judge.name} tone={judge.score >= 8.5 ? "success" : "warning"} value={judge.score.toFixed(1)} />
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_380px]">
        <AgentTimeline steps={run.steps} />
        <div className="space-y-6">
          <Card className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold">Repository inspection</h2>
                <p className="mt-1 text-sm text-foreground/60">
                  {run.inspection.fetchedLive ? "Live GitHub API evidence" : "Safe fallback evidence"}
                </p>
              </div>
              <Badge tone={run.inspection.fetchedLive ? "success" : "warning"}>
                {run.inspection.fetchedLive ? "live" : "fallback"}
              </Badge>
            </div>
            {run.inspection.error ? <p className="mt-3 rounded-md border border-warn/30 bg-warn/10 p-3 text-sm text-warn">{run.inspection.error}</p> : null}
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {[
                ["README", run.inspection.hasReadme],
                ["Tests", run.inspection.hasTests],
                [".env.example", run.inspection.hasEnvExample],
                ["Dockerfile", run.inspection.hasDockerfile],
                ["CI", run.inspection.hasCi],
                ["Docs", run.inspection.hasDocs]
              ].map(([label, present]) => (
                <div key={label as string} className="flex items-center justify-between rounded-md border border-border bg-background px-3 py-2">
                  <span>{label}</span>
                  <Badge tone={present ? "success" : "danger"}>{present ? "found" : "missing"}</Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="text-lg font-bold">Jurix checklist</h2>
            <div className="mt-4 space-y-2">
              {jurixChecklist.map((item) => (
                <div key={item} className="flex gap-2 rounded-md border border-border bg-background p-3 text-sm text-foreground/70">
                  <span className="mt-1 size-2 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="text-lg font-bold">Agent memory</h2>
            <div className="mt-4 space-y-2">
              {run.memory.map((item) => (
                <p key={item} className="rounded-md border border-border bg-background p-3 text-sm text-foreground/70">
                  {item}
                </p>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="text-lg font-bold">Judge findings</h2>
            <div className="mt-4 space-y-3">
              {run.findings.map((finding) => (
                <div key={finding.id} className="rounded-lg border border-border bg-background p-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-bold">{finding.title}</p>
                    <Badge tone={finding.severity === "critical" ? "danger" : finding.severity === "warning" ? "warning" : "neutral"}>
                      {finding.severity}
                    </Badge>
                  </div>
                  <p className="mt-2 text-sm text-foreground/60">{finding.recommendation}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="text-lg font-bold">Artifacts</h2>
            <div className="mt-4 space-y-2">
              {run.artifacts.map((artifact) => (
                <div key={artifact.label} className="flex items-center justify-between gap-3 rounded-md bg-background px-3 py-2">
                  <span className="text-sm font-semibold">{artifact.label}</span>
                  <span className="font-mono text-xs text-foreground/55">{artifact.value}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="text-lg font-bold">Export judge pack</h2>
            <p className="mt-2 text-sm text-foreground/60">Copy this into the README, submission notes, or video description.</p>
            <pre className="mt-4 max-h-72 overflow-auto rounded-md border border-border bg-background p-3 font-mono text-xs text-foreground/70">
              {judgePack}
            </pre>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
