import { NextResponse } from "next/server"
import { aiEnabled } from "@/lib/anthropic"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export function GET() {
  return NextResponse.json({ enabled: aiEnabled() })
}
