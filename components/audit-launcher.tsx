"use client";

import { useState } from "react";
import { ArrowRight, Github, Loader2 } from "lucide-react";
import { Button, Card } from "@/components/ui";
import { sampleRepoUrl } from "@/lib/demo-data";

export function AuditLauncher() {
  const [repoUrl, setRepoUrl] = useState(sampleRepoUrl);
  const [loading, setLoading] = useState(false);

  return (
    <Card className="p-5">
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-md bg-accent/10 text-accent">
          <Github className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-bold">Start judge readiness audit</h2>
          <form
            className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]"
            onSubmit={(event) => {
              event.preventDefault();
              setLoading(true);
              window.setTimeout(() => {
                window.location.href = `/dashboard/runs/run_jurix_ready_001?repo=${encodeURIComponent(repoUrl)}`;
              }, 650);
            }}
          >
            <label className="sr-only" htmlFor="repoUrl">
              Repository URL
            </label>
            <input
              id="repoUrl"
              className="focus-ring h-10 rounded-md border border-border bg-background px-3 font-mono text-sm"
              value={repoUrl}
              onChange={(event) => setRepoUrl(event.target.value)}
            />
            <Button type="submit">
              {loading ? <Loader2 className="size-4 animate-spin" /> : <ArrowRight className="size-4" />}
              Run demo audit
            </Button>
          </form>
        </div>
      </div>
    </Card>
  );
}
