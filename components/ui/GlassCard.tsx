"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

type GlassCardProps = {
  children: React.ReactNode
  className?: string
  /** Adds the animated gradient border treatment. */
  gradient?: boolean
  /** Lift + glow on hover. */
  interactive?: boolean
  onClick?: () => void
}

export function GlassCard({
  children,
  className,
  gradient,
  interactive,
  onClick,
}: GlassCardProps) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={interactive ? { y: -6 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className={cn(
        "relative rounded-3xl p-6",
        gradient ? "border-gradient" : "glass",
        interactive && "cursor-pointer hover:shadow-float",
        "shadow-card",
        className,
      )}
    >
      {children}
    </motion.div>
  )
}
