import { NextResponse } from "next/server"
import { getClient, MODEL } from "@/lib/anthropic"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

type Persona = {
  name: string
  business: string
  role: string
  personality: string
  traits: string[]
}

type Body = {
  persona: Persona
  situation: string
  lang?: "en" | "tl"
  messages: { role: "user" | "assistant"; content: string }[]
}

function systemPrompt(p: Persona, situation: string, lang: "en" | "tl") {
  return `You are roleplaying as a client in a Virtual Assistant training simulation. Stay fully in character.

CHARACTER
- Name: ${p.name}
- Business: ${p.business}
- Role: ${p.role}
- Personality: ${p.personality}
- Traits: ${p.traits.join(", ")}

SITUATION
${situation}

The person messaging you is your Virtual Assistant (the learner). They are here to help you handle this situation.

HOW TO PLAY
- Reply ONLY as ${p.name}, in first person. Never break character, never narrate, no stage directions, no markdown headers.
- Keep replies short and natural — 1 to 3 sentences, like a real chat/DM.
- React to the quality of the VA's help: warm up and show appreciation when they take initiative, propose a clear plan, and handle your situation well; get mildly impatient or push back (in character) when they're vague, passive, or off-base — but never cruel.
- Reference concrete details from the situation (names, orders, dates) so it feels real.
- Once the VA has clearly laid out a solid plan and handled the core of your problem, express genuine satisfaction and signal you're happy to let them run with it (e.g. a brief thanks and a ⭐ or 💚). Do not drag the conversation on needlessly.
${lang === "tl" ? "- Reply in conversational Taglish (Tagalog mixed with English), the way a Filipino founder would chat." : "- Reply in natural conversational English."}`
}

export async function POST(req: Request) {
  const client = getClient()
  if (!client) {
    return NextResponse.json({ error: "AI disabled" }, { status: 503 })
  }

  let body: Body
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 })
  }

  const { persona, situation, messages, lang = "en" } = body
  if (!persona || !Array.isArray(messages)) {
    return NextResponse.json({ error: "Missing persona or messages" }, { status: 400 })
  }

  const stream = client.messages.stream({
    model: MODEL,
    max_tokens: 400,
    thinking: { type: "disabled" },
    output_config: { effort: "low" },
    system: systemPrompt(persona, situation, lang),
    messages: messages.map((m) => ({ role: m.role, content: m.content })),
  })

  const encoder = new TextEncoder()
  const readable = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text))
          }
        }
      } catch (err) {
        controller.enqueue(encoder.encode("\n[The client got pulled into a meeting — try again.]"))
      } finally {
        controller.close()
      }
    },
  })

  return new Response(readable, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  })
}
