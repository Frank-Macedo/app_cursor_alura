import type { ReactNode } from 'react'

export type DividerWithTextProps = {
  children: ReactNode
}

export function DividerWithText({ children }: DividerWithTextProps) {
  return (
    <div className="flex items-center gap-3 py-2">
      <span className="h-px flex-1 bg-border" aria-hidden />
      <span className="shrink-0 text-xs text-text-muted">{children}</span>
      <span className="h-px flex-1 bg-border" aria-hidden />
    </div>
  )
}
