import Anthropic from "@anthropic-ai/sdk"

/** Per the claude-api skill: default to the latest, most capable model. */
export const MODEL = "claude-opus-4-8"

/** True when a key is configured — gates the live-AI features. */
export const aiEnabled = () => !!process.env.ANTHROPIC_API_KEY

/**
 * Returns a configured client, or null when no key is set.
 * Callers fall back to scripted behavior on null.
 */
export function getClient(): Anthropic | null {
  if (!process.env.ANTHROPIC_API_KEY) return null
  return new Anthropic()
}
