"use client"

import { motion } from "framer-motion"
import { useMemo } from "react"

const COLORS = ["#1F3BEB", "#4F6BFF", "#6366F1", "#8B8BFF", "#3B82F6", "#F59E0B"]

/**
 * Lightweight CSS/motion confetti burst (no canvas dep).
 * Renders ~70 pieces that fly out and fall, then settle.
 */
export function Confetti({ pieces = 70 }: { pieces?: number }) {
  const bits = useMemo(
    () =>
      Array.from({ length: pieces }).map((_, i) => ({
        id: i,
        color: COLORS[i % COLORS.length],
        x: (Math.random() - 0.5) * 600,
        y: Math.random() * -360 - 60,
        rotate: Math.random() * 720 - 360,
        delay: Math.random() * 0.25,
        size: 6 + Math.random() * 8,
        round: Math.random() > 0.5,
      })),
    [pieces],
  )

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-50 flex items-center justify-center overflow-hidden">
      {bits.map((b) => (
        <motion.span
          key={b.id}
          className="absolute"
          style={{
            width: b.size,
            height: b.size,
            background: b.color,
            borderRadius: b.round ? "50%" : "2px",
          }}
          initial={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
          animate={{ opacity: [1, 1, 0], x: b.x, y: [b.y, b.y + 520], rotate: b.rotate }}
          transition={{ duration: 1.8, delay: b.delay, ease: [0.2, 0.6, 0.3, 1] }}
        />
      ))}
    </div>
  )
}
