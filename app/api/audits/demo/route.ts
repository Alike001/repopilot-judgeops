import { NextResponse } from "next/server";
import { buildDemoRun } from "@/lib/audit-engine";

export async function GET() {
  return NextResponse.json(await buildDemoRun());
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { repoUrl?: string };
  return NextResponse.json(await buildDemoRun(body.repoUrl));
}
