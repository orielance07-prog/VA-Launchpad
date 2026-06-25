"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

type Variant = "primary" | "secondary" | "ghost" | "warm" | "energy" | "teal"
type Size = "sm" | "md" | "lg"

const base =
  "relative inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap cursor-pointer"

const variants: Record<Variant, string> = {
  primary:
    "text-white bg-brand-gradient shadow-card hover:shadow-glow-violet hover:brightness-110",
  secondary:
    "text-ink border border-[var(--border-md)] glass hover:bg-[var(--glass-hover)]",
  ghost:
    "text-ink-2 hover:text-ink hover:bg-[var(--glass-hover)]",
  warm:
    "text-white bg-warm-gradient shadow-card hover:shadow-glow-amber hover:brightness-110",
  energy:
    "text-white bg-energy-gradient shadow-card hover:shadow-glow-coral hover:brightness-110",
  teal:
    "text-white bg-teal-gradient shadow-card hover:shadow-glow-teal hover:brightness-110",
}

const sizes: Record<Size, string> = {
  sm: "text-sm px-4 py-2",
  md: "text-[0.95rem] px-5 py-2.5",
  lg: "text-base px-7 py-3.5",
}

type ButtonProps = {
  variant?: Variant
  size?: Size
  className?: string
  children: React.ReactNode
  href?: string
  onClick?: () => void
  type?: "button" | "submit"
  disabled?: boolean
  ariaLabel?: string
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  href,
  onClick,
  type = "button",
  disabled,
  ariaLabel,
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className)

  if (href) {
    return (
      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="inline-block">
        <Link href={href} className={classes} aria-label={ariaLabel}>
          {children}
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={classes}
      onClick={onClick}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </motion.button>
  )
}
