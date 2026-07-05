import { CheckCircle2, Clock3, RefreshCcw, ShieldAlert } from "lucide-react";
import { Badge, Card } from "@/components/ui";
import type { AuditStep } from "@/lib/types";

function toneFor(status: AuditStep["status"]) {
  if (status === "passed" || status === "approved") return "success";
  if (status === "warning" || status === "retrying") return "warning";
  if (status === "failed") return "danger";
  return "neutral";
}

function IconFor({ status, retryCount }: { status: AuditStep["status"]; retryCount: number }) {
  if (retryCount > 0) return <RefreshCcw className="size-4" />;
  if (status === "warning" || status === "failed") return <ShieldAlert className="size-4" />;
  if (status === "pending" || status === "running") return <Clock3 className="size-4" />;
  return <CheckCircle2 className="size-4" />;
}

export function AgentTimeline({ steps }: { steps: AuditStep[] }) {
  return (
    <Card className="p-5">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold tracking-tight">Agent execution timeline</h2>
          <p className="text-sm text-foreground/60">Plans, tool calls, retries, approval gates, and evidence outputs.</p>
        </div>
        <Badge tone="success">streamed</Badge>
      </div>
      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={step.id} className="grid gap-3 rounded-lg border border-border bg-background p-4 md:grid-cols-[32px_1fr_auto]">
            <div className="grid size-8 place-items-center rounded-md bg-muted text-accent">
              <IconFor retryCount={step.retryCount} status={step.status} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-foreground/50">0{index + 1}</span>
                <h3 className="text-sm font-bold">{step.label}</h3>
                <Badge tone={toneFor(step.status)}>{step.status}</Badge>
              </div>
              <p className="mt-1 text-sm text-foreground/65">{step.description}</p>
              <p className="mt-3 rounded-md border border-border bg-card px-3 py-2 font-mono text-xs text-foreground/70">{step.output}</p>
            </div>
            <div className="text-left md:text-right">
              <p className="font-mono text-xs font-semibold">{step.tool}</p>
              <p className="mt-1 text-xs text-foreground/50">{step.durationMs ? `${Math.round(step.durationMs / 1000)}s` : "queued"}</p>
              {step.retryCount > 0 ? <p className="mt-1 text-xs font-semibold text-warn">{step.retryCount} retry</p> : null}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
