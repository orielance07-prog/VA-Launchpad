"use client"

export function BackgroundOrbs() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Orb 1 — Violet (top-left hero anchor) */}
      <div
        className="absolute -top-40 -left-32 size-[52rem] rounded-full blur-[140px] animate-float-slow"
        style={{ background: "radial-gradient(circle, #7C3AED, transparent 68%)", opacity: "var(--orb-a)" }}
      />
      {/* Orb 2 — Indigo/Blue (top-right) */}
      <div
        className="absolute -top-20 -right-40 size-[46rem] rounded-full blur-[130px] animate-float"
        style={{ background: "radial-gradient(circle, #4F46E5, transparent 68%)", opacity: "var(--orb-b)" }}
      />
      {/* Orb 3 — Cyan/Teal (center-right features section) */}
      <div
        className="absolute top-[45%] -right-28 size-[42rem] rounded-full blur-[120px] animate-float-slow"
        style={{ background: "radial-gradient(circle, #06B6D4, transparent 68%)", opacity: "var(--orb-c)" }}
      />
      {/* Orb 4 — Coral/Rose (bottom-left CTA pull) */}
      <div
        className="absolute bottom-[10%] -left-24 size-[44rem] rounded-full blur-[130px] animate-float"
        style={{ background: "radial-gradient(circle, #F43F5E, transparent 68%)", opacity: "var(--orb-d)" }}
      />
      {/* Orb 5 — Amber/Gold (center bottom reward glow) */}
      <div
        className="absolute bottom-0 left-[38%] size-[36rem] rounded-full blur-[110px] animate-float-slow"
        style={{ background: "radial-gradient(circle, #F59E0B, transparent 70%)", opacity: "var(--orb-e)" }}
      />
      {/* Orb 6 — Violet echo (mid-page reinforcement) */}
      <div
        className="absolute top-[28%] left-[20%] size-[30rem] rounded-full blur-[100px] animate-float"
        style={{ background: "radial-gradient(circle, #8B5CF6, transparent 70%)", opacity: "calc(var(--orb-e) * 0.8)" }}
      />

      {/* Faint dot grid */}
      <div
        className="absolute inset-0 opacity-[0.028]"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--ink) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at 50% 40%, black 25%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 40%, black 25%, transparent 75%)",
        }}
      />
    </div>
  )
}
