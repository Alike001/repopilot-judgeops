import { KeyRound, Lock, ServerCog, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge, Card } from "@/components/ui";

const settings = [
  { label: "Demo mode", value: "Enabled", detail: "Runs deterministic local audits without external API keys.", icon: ServerCog },
  { label: "Approval policy", value: "Manual", detail: "Repo writes, pull requests, and deploys require explicit user approval.", icon: Lock },
  { label: "Secret handling", value: "Env only", detail: "Private tokens are read from environment variables and never printed.", icon: KeyRound },
  { label: "Audit sandbox", value: "Read-only demo", detail: "Production mode should run untrusted repos in disposable containers.", icon: ShieldCheck }
];

export default function SettingsPage() {
  return (
    <AppShell>
      <div className="mb-6">
        <Badge>workspace</Badge>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight">Settings</h1>
        <p className="mt-2 max-w-2xl text-sm text-foreground/60">Runtime boundaries, approvals, secrets, and production hardening controls.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {settings.map((item) => (
          <Card key={item.label} className="p-5">
            <div className="flex gap-4">
              <span className="grid size-10 place-items-center rounded-md bg-muted text-accent">
                <item.icon className="size-5" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-bold">{item.label}</h2>
                  <Badge tone="success">{item.value}</Badge>
                </div>
                <p className="mt-2 text-sm text-foreground/60">{item.detail}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
