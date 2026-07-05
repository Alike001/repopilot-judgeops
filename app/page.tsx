import { ArrowRight, CheckCircle2, GitBranch, ShieldCheck, Sparkles, Workflow } from "lucide-react";
import { Button, Card, Metric } from "@/components/ui";
import { ThemeToggle } from "@/components/theme-toggle";

const features = [
  "Runs rubric-specific repository inspections",
  "Retries failed checks and records evidence",
  "Pauses for human approval before write actions",
  "Exports a judge-ready delivery pack"
];

const auditPreviewSteps = [
  { label: "Plan", detail: "Rubric map created", icon: Sparkles },
  { label: "Inspect", detail: "Repo tree and README parsed", icon: GitBranch },
  { label: "Execute", detail: "Checks passed after 1 retry", icon: Workflow },
  { label: "Report", detail: "Evidence pack ready", icon: ShieldCheck }
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-md bg-accent text-white">
            <ShieldCheck className="size-5" />
          </span>
          <span className="font-bold">RepoPilot JudgeOps</span>
        </div>
        <div className="flex items-center gap-2">
          <Button href="/onboarding" variant="secondary">Onboarding</Button>
          <ThemeToggle />
        </div>
      </nav>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground/65">
            <span className="size-2 rounded-full bg-accent" />
            Built for autonomous AI judge pipelines
          </div>
          <h1 className="max-w-4xl text-5xl font-extrabold tracking-tight sm:text-6xl">
            Audit your hackathon repo before the judges do.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-foreground/65">
            RepoPilot clones the judge mindset: it plans, inspects, runs checks, retries failures, requests approval, and turns your repository into a high-evidence submission.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/dashboard">
              Open dashboard
              <ArrowRight className="size-4" />
            </Button>
            <Button href="/dashboard/runs/run_jurix_ready_001" variant="secondary">
              View live run
            </Button>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-2 text-sm font-semibold text-foreground/75">
                <CheckCircle2 className="size-4 text-accent" />
                {feature}
              </div>
            ))}
          </div>
        </div>
        <Card className="p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-foreground/50">Active audit</p>
              <h2 className="mt-1 text-xl font-bold">RepoPilot JudgeOps</h2>
            </div>
            <span className="rounded-full bg-accent/10 px-2 py-1 font-mono text-xs font-semibold text-accent">92/100</span>
          </div>
          <div className="grid gap-3">
            {auditPreviewSteps.map((step) => (
              <div key={step.label} className="flex items-center gap-3 rounded-lg border border-border bg-background p-4">
                <span className="grid size-9 place-items-center rounded-md bg-muted text-accent">
                  <step.icon className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-bold">{step.label}</p>
                  <p className="text-sm text-foreground/60">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>
      <section className="mx-auto grid max-w-7xl gap-4 px-4 pb-16 sm:px-6 md:grid-cols-3 lg:px-8">
        <Metric detail="Vex" label="Technical quality" tone="success" value="9.2" />
        <Metric detail="Kael" label="Product value" tone="success" value="9.1" />
        <Metric detail="Zera risk" label="Delivery fixes" tone="warning" value="3" />
      </section>
    </main>
  );
}
