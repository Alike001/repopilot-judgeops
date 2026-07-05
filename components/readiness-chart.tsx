"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { analyticsSeries } from "@/lib/demo-data";

export function ReadinessChart() {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer height="100%" width="100%">
        <AreaChart data={analyticsSeries} margin={{ left: 0, right: 10, top: 10, bottom: 0 }}>
          <defs>
            <linearGradient id="readiness" x1="0" x2="0" y1="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="label" tick={{ fill: "hsl(var(--foreground) / 0.55)", fontSize: 12 }} tickLine={false} />
          <YAxis domain={[0, 100]} tick={{ fill: "hsl(var(--foreground) / 0.55)", fontSize: 12 }} tickLine={false} width={32} />
          <Tooltip
            contentStyle={{
              background: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: 8,
              color: "hsl(var(--foreground))"
            }}
          />
          <Area dataKey="readiness" fill="url(#readiness)" stroke="hsl(var(--accent))" strokeWidth={2} type="monotone" />
          <Area dataKey="reproducibility" fill="transparent" stroke="hsl(var(--warn))" strokeWidth={2} type="monotone" />
          <Area dataKey="delivery" fill="transparent" stroke="hsl(var(--danger))" strokeWidth={2} type="monotone" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
