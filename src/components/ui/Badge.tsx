import { clsx } from 'clsx'
import type { ReactNode } from 'react'

export function Badge({
  children,
  className,
  mono = false,
}: {
  children: ReactNode
  className?: string
  mono?: boolean
}) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink-soft',
        mono && 'font-mono',
        className,
      )}
    >
      {children}
    </span>
  )
}
