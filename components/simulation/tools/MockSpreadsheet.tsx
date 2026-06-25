"use client"

import { useState } from "react"
import { Table2, AlertTriangle, CheckCircle2 } from "lucide-react"
import type { SheetData } from "@/lib/data/missions"
import { cn } from "@/lib/utils"

export function MockSpreadsheet({
  sheet,
  onAction,
  done,
}: {
  sheet: SheetData
  onAction?: () => void
  done?: boolean
}) {
  const [rows, setRows] = useState<string[][]>(sheet.rows.map((r) => [...r]))
  const [acted, setActed] = useState(!!done)

  function update(r: number, c: number, value: string) {
    setRows((prev) => prev.map((row, ri) => (ri === r ? row.map((cell, ci) => (ci === c ? value : cell)) : row)))
  }

  function doAction() {
    setActed(true)
    onAction?.()
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b border-[var(--border)] px-4 py-2.5">
        <Table2 className="size-4 text-[#0F9D58]" />
        <span className="text-sm font-semibold">{sheet.filename}</span>
        {sheet.actionLabel && acted && (
          <span className="ml-auto flex items-center gap-1 text-xs font-semibold text-[var(--emerald-dk)]"><CheckCircle2 className="size-3.5" /> Updated</span>
        )}
        {!(sheet.actionLabel && acted) && <span className="ml-auto text-[0.7rem] text-ink-3">Editable</span>}
      </div>

      <div className="no-scrollbar flex-1 overflow-auto p-3">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              {sheet.columns.map((c) => (
                <th key={c} className="sticky top-0 border border-[var(--border-md)] bg-[var(--page-alt)] px-2.5 py-2 text-left text-[0.7rem] font-bold uppercase tracking-wide text-ink-2">
                  {c}
                </th>
              ))}
              {sheet.actionLabel && <th className="sticky top-0 border border-[var(--border-md)] bg-[var(--page-alt)] px-2.5 py-2" />}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => {
              const flagged = sheet.flagRow === r
              return (
                <tr key={r} className={flagged ? "bg-[rgba(245,158,11,0.08)]" : ""}>
                  {row.map((cell, c) => (
                    <td key={c} className="border border-[var(--border)] p-0">
                      <div className="flex items-center gap-1">
                        {flagged && c === 0 && <AlertTriangle className="ml-1.5 size-3 shrink-0 text-[var(--amber)]" />}
                        <input
                          value={cell}
                          onChange={(e) => update(r, c, e.target.value)}
                          className={cn("w-full bg-transparent px-2.5 py-2 text-ink outline-none focus:bg-[var(--glass-hover)]", flagged && "font-medium")}
                        />
                      </div>
                    </td>
                  ))}
                  {sheet.actionLabel && (
                    <td className="border border-[var(--border)] px-2 py-1 text-center">
                      {flagged && !acted ? (
                        <button onClick={doAction} className="rounded-full bg-brand-gradient px-2.5 py-1 text-[0.65rem] font-bold text-white shadow-soft hover:brightness-110 cursor-pointer">
                          {sheet.actionLabel}
                        </button>
                      ) : flagged && acted ? (
                        <CheckCircle2 className="mx-auto size-4 text-[var(--emerald)]" />
                      ) : null}
                    </td>
                  )}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
