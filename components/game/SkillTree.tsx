"use client"

import { motion } from "framer-motion"
import { Check, Lock, Zap } from "lucide-react"
import { skillTree, type SkillNode } from "@/lib/data/player"
import { cn } from "@/lib/utils"

function NodeDot({ node, last }: { node: SkillNode; last: boolean }) {
  const styles = {
    mastered: "bg-gradient-to-br from-[#1F3BEB] to-[#4F6BFF] text-white",
    active: "bg-gradient-to-br from-[#6366F1] to-[#8B8BFF] text-white ring-4 ring-[rgba(99,102,241,0.22)]",
    locked: "bg-[var(--page-alt)] text-ink-3",
  }[node.state]

  return (
    <div className="flex items-center">
      <div className="flex flex-col items-center">
        <motion.span
          whileHover={{ scale: 1.08 }}
          className={cn("grid size-11 place-items-center rounded-2xl shadow-card", styles)}
        >
          {node.state === "mastered" ? (
            <Check className="size-5" strokeWidth={3} />
          ) : node.state === "active" ? (
            <Zap className="size-5" fill="currentColor" />
          ) : (
            <Lock className="size-4" />
          )}
        </motion.span>
        <span className="mt-2 w-20 text-center text-[0.7rem] font-semibold leading-tight text-ink-2">
          {node.name}
        </span>
      </div>
      {!last && (
        <div
          className={cn(
            "mx-1 h-0.5 w-6 sm:w-10",
            node.state === "mastered" ? "bg-[var(--emerald)]" : "bg-[var(--border-strong)]",
          )}
        />
      )}
    </div>
  )
}

export function SkillTree() {
  return (
    <div className="space-y-6">
      {skillTree.map((branch) => (
        <div key={branch.name}>
          <h4 className="mb-3 text-sm font-bold tracking-tight text-ink-2">{branch.name}</h4>
          <div className="no-scrollbar flex items-start overflow-x-auto pb-1">
            {branch.nodes.map((n, i) => (
              <NodeDot key={n.id} node={n} last={i === branch.nodes.length - 1} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
