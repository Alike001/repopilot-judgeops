import { ArrowRight, CheckCircle2, Github, KeyRound, ShieldCheck } from "lucide-react";
import { Button, Card, Badge } from "@/components/ui";
import { ThemeToggle } from "@/components/theme-toggle";

const steps = [
  { label: "Connect repository", detail: "Public GitHub URL or authenticated private repo", icon: Github },
  { label: "Choose judging rubric", detail: "Jurix Vex, Kael, Oryn, and Zera criteria", icon: ShieldCheck },
  { label: "Set approval policy", detail: "Manual gate before PRs, deploys, or external writes", icon: KeyRound }
];

export default function OnboardingPage() {
  return (
    <main className="min-h-screen bg-background">
      <header className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3 font-bold">
          <span className="grid size-9 place-items-center rounded-md bg-accent text-white">
            <ShieldCheck className="size-5" />
          </span>
          RepoPilot
        </div>
        <ThemeToggle />
      </header>
      <section className="mx-auto grid max-w-5xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Badge tone="success">Demo workspace</Badge>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight">Set the agent boundary before it runs.</h1>
          <p className="mt-4 text-foreground/65">
            RepoPilot defaults to read-only repository analysis. Any action that changes source code, deploys, or opens a pull request pauses for human approval.
          </p>
          <div className="mt-8">
            <Button href="/dashboard">
              Enter workspace
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
        <Card className="p-5">
          <div className="space-y-4">
            {steps.map((step, index) => (
              <div key={step.label} className="flex gap-4 rounded-lg border border-border bg-background p-4">
                <span className="grid size-10 place-items-center rounded-md bg-muted text-accent">
                  <step.icon className="size-5" />
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-bold">{step.label}</h2>
                    {index < 2 ? <CheckCircle2 className="size-4 text-accent" /> : <Badge tone="warning">approval</Badge>}
                  </div>
                  <p className="mt-1 text-sm text-foreground/60">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </main>
  );
}
