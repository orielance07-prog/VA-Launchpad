import { NextResponse } from "next/server"
import { getClient, MODEL } from "@/lib/anthropic"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const NICHES = [
  { id: "ecommerce", name: "E-commerce VA" },
  { id: "real-estate", name: "Real Estate VA" },
  { id: "social-media", name: "Social Media VA" },
  { id: "bookkeeping", name: "Bookkeeping VA" },
  { id: "executive", name: "Executive Support" },
  { id: "healthcare", name: "Healthcare VA" },
  { id: "legal", name: "Legal VA" },
]
const IDS = NICHES.map((n) => n.id)

type Body = { answers: { question: string; answer: string }[] }

const schema = {
  type: "object",
  additionalProperties: false,
  properties: {
    nicheId: { type: "string", enum: IDS },
    reasoning: { type: "string" },
    path: { type: "array", items: { type: "string" } },
    confidence: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          nicheId: { type: "string", enum: IDS },
          score: { type: "integer" },
        },
        required: ["nicheId", "score"],
      },
    },
  },
  required: ["nicheId", "reasoning", "path", "confidence"],
}

export async function POST(req: Request) {
  const client = getClient()
  if (!client) return NextResponse.json({ error: "AI disabled" }, { status: 503 })

  let body: Body
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 })
  }

  const transcript = (body.answers ?? [])
    .map((a, i) => `${i + 1}. ${a.question}\n   → ${a.answer}`)
    .join("\n")

  const system = `You are the VA Launchpad niche-matching engine. Based on a short quiz, recommend the single best-fit Virtual Assistant niche for a Filipino freelancer, with a confidence score (0–100) for ALL seven niches.

The seven niches:
${NICHES.map((n) => `- ${n.id}: ${n.name}`).join("\n")}

Rules:
- "nicheId" is the single best match.
- "confidence" must contain exactly one entry per niche id, scores 0–100, with the best match highest.
- "reasoning" is 2–3 warm, encouraging sentences explaining the match in second person ("you").
- "path" is 3 concrete first learning steps for that niche (short phrases).`

  try {
    const res = await client.messages.create({
      model: MODEL,
      max_tokens: 1200,
      thinking: { type: "adaptive" },
      output_config: { effort: "low", format: { type: "json_schema", schema } },
      system,
      messages: [{ role: "user", content: `Quiz answers:\n${transcript}` }],
    })
    const text = res.content.find((b) => b.type === "text")
    const parsed = JSON.parse((text as { text: string } | undefined)?.text ?? "{}")
    return NextResponse.json(parsed)
  } catch (err) {
    return NextResponse.json({ error: "Generation failed" }, { status: 500 })
  }
}
