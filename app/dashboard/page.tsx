import { AlertTriangle, CheckCircle2, Clock3, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { AuditLauncher } from "@/components/audit-launcher";
import { ReadinessChart } from "@/components/readiness-chart";
import { Badge, Card, Metric } from "@/components/ui";
import { buildDemoRun } from "@/lib/audit-engine";
import { notifications } from "@/lib/demo-data";

export default async function DashboardPage() {
  const run = await buildDemoRun();

  return (
    <AppShell>
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Badge tone="success">one-click demo mode</Badge>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight">Judge readiness command center</h1>
          <p className="mt-2 max-w-2xl text-sm text-foreground/60">
            Audit runs are persisted as plans, tool calls, retries, approvals, memory, reflections, and evidence packs.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 font-mono text-xs">
          <span className="size-2 rounded-full bg-accent" />
          deadline: 2026-07-06 00:00 UTC
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Metric detail="winning" label="Readiness" tone="success" value={`${run.readinessScore}/100`} />
        <Metric detail="green" label="Reproducibility" tone="success" value="4/4" />
        <Metric detail="queued" label="Fix tasks" tone="warning" value="3" />
        <Metric detail="guarded" label="Approval gates" tone="success" value="1" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-6">
          <AuditLauncher />
          <Card className="p-5" id="analytics">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">Readiness trend</h2>
                <p className="text-sm text-foreground/60">Score movement after each autonomous pass.</p>
              </div>
              <Badge>last 5 runs</Badge>
            </div>
            <ReadinessChart />
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-5">
            <h2 className="text-lg font-bold">Active run</h2>
            <div className="mt-4 rounded-lg border border-border bg-background p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-bold">{run.projectName}</p>
                  <p className="mt-1 font-mono text-xs text-foreground/55">{run.repoUrl}</p>
                </div>
                <Badge tone="success">{run.status}</Badge>
              </div>
              <div className="mt-4 grid gap-2">
                {run.steps.slice(-3).map((step) => (
                  <div key={step.id} className="flex items-center justify-between rounded-md bg-card px-3 py-2 text-sm">
                    <span className="flex items-center gap-2">
                      {step.status === "warning" ? <AlertTriangle className="size-4 text-warn" /> : <CheckCircle2 className="size-4 text-accent" />}
                      {step.label}
                    </span>
                    <span className="font-mono text-xs text-foreground/50">{step.tool}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="text-lg font-bold">Notifications</h2>
            <div className="mt-4 space-y-3">
              {notifications.map((item) => (
                <div key={item.id} className="rounded-lg border border-border bg-background p-3">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-7 place-items-center rounded-md bg-muted">
                      {item.severity === "info" ? <ShieldCheck className="size-4 text-accent" /> : <Clock3 className="size-4 text-warn" />}
                    </span>
                    <div>
                      <p className="text-sm font-bold">{item.title}</p>
                      <p className="mt-1 text-sm text-foreground/60">{item.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
