import Link from "next/link";
import { BarChart3, Bell, Gauge, GitPullRequest, Settings, ShieldCheck, Workflow } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

const nav = [
  { label: "Dashboard", href: "/dashboard", icon: Gauge },
  { label: "Runs", href: "/dashboard/runs/run_jurix_ready_001", icon: Workflow },
  { label: "Analytics", href: "/dashboard#analytics", icon: BarChart3 },
  { label: "Settings", href: "/settings", icon: Settings }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-border bg-card/80 px-4 py-5 backdrop-blur lg:block">
        <Link className="focus-ring mb-8 flex items-center gap-3 rounded-md px-2 py-1" href="/">
          <span className="grid size-9 place-items-center rounded-md bg-accent text-white">
            <ShieldCheck className="size-5" />
          </span>
          <span>
            <span className="block text-sm font-bold">RepoPilot</span>
            <span className="block text-xs text-foreground/55">JudgeOps</span>
          </span>
        </Link>
        <nav className="space-y-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="focus-ring flex items-center gap-3 rounded-md px-3 py-2 text-sm font-semibold text-foreground/70 transition hover:bg-muted hover:text-foreground"
            >
              <item.icon className="size-4" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-5 left-4 right-4 rounded-lg border border-border bg-muted p-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-accent">
            <GitPullRequest className="size-4" />
            Demo guard active
          </div>
          <p className="mt-2 text-xs leading-5 text-foreground/60">Write actions pause for approval before patching repos.</p>
        </div>
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-40 border-b border-border bg-background/88 backdrop-blur">
          <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-foreground/50">Jurix AI Agentic Hackathon</p>
              <p className="text-sm font-semibold">Autonomous submission readiness</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="focus-ring relative inline-grid size-10 place-items-center rounded-md border border-border bg-card transition hover:border-accent/60 hover:bg-muted" type="button" aria-label="Notifications">
                <Bell className="size-4" />
                <span className="absolute right-2 top-2 size-2 rounded-full bg-danger" />
              </button>
              <ThemeToggle />
            </div>
          </div>
        </header>
        <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
