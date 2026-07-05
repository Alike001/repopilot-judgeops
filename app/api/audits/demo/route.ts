import { NextResponse } from "next/server";
import { buildDemoRun } from "@/lib/audit-engine";

export function GET() {
  return NextResponse.json(buildDemoRun());
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { repoUrl?: string };
  return NextResponse.json(buildDemoRun(body.repoUrl));
}
