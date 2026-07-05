import { NextResponse } from "next/server";
import { env } from "@/lib/env";

export function GET() {
  return NextResponse.json({
    status: "ok",
    demoMode: env.REPOPILOT_DEMO_MODE,
    llmConfigured: Boolean(env.OPENAI_API_KEY),
    timestamp: new Date().toISOString()
  });
}
