import type { HTMLAttributes } from "react";
import Link from "next/link";
import { clsx } from "clsx";

export function Button({
  children,
  className,
  href,
  variant = "primary",
  type = "button"
}: {
  children: React.ReactNode;
  className?: string;
  href?: string;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  type?: "button" | "submit";
}) {
  const classes = clsx(
    "focus-ring inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60",
    variant === "primary" && "bg-accent text-white hover:bg-accent/90 active:bg-accent/80",
    variant === "secondary" && "border border-border bg-card text-foreground hover:border-accent/60 hover:bg-muted",
    variant === "ghost" && "text-foreground/65 hover:bg-muted hover:text-foreground",
    variant === "danger" && "bg-danger text-white hover:bg-danger/90",
    className
  );

  if (href) {
    return (
      <Link className={classes} href={href}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} type={type}>
      {children}
    </button>
  );
}

export function Card({ children, className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={clsx("panel rounded-lg", className)} {...props}>
      {children}
    </div>
  );
}

export function Badge({
  children,
  tone = "neutral"
}: {
  children: React.ReactNode;
  tone?: "neutral" | "success" | "warning" | "danger";
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold",
        tone === "neutral" && "border-border bg-muted text-foreground",
        tone === "success" && "border-accent/30 bg-accent/10 text-accent",
        tone === "warning" && "border-warn/30 bg-warn/10 text-warn",
        tone === "danger" && "border-danger/30 bg-danger/10 text-danger"
      )}
    >
      {children}
    </span>
  );
}

export function Metric({
  label,
  value,
  detail,
  tone = "neutral"
}: {
  label: string;
  value: string;
  detail: string;
  tone?: "neutral" | "success" | "warning" | "danger";
}) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-foreground/55">{label}</p>
          <p className="mt-2 font-mono text-3xl font-bold tracking-tight">{value}</p>
        </div>
        <Badge tone={tone}>{detail}</Badge>
      </div>
    </Card>
  );
}
