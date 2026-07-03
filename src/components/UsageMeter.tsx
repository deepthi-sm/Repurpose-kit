import { useApp } from '../context/AppContext'

export function UsageMeter() {
  const { remaining, freeLimit } = useApp()
  const pct = (remaining / freeLimit) * 100
  const low = remaining <= 1

  return (
    <div className="flex items-center gap-2.5">
      <div className="hidden sm:block">
        <div
          className="h-1.5 w-24 overflow-hidden rounded-full bg-line"
          role="progressbar"
          aria-valuenow={remaining}
          aria-valuemin={0}
          aria-valuemax={freeLimit}
          aria-label="Free repurposes remaining"
        >
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${pct}%`,
              background: low ? '#F59E0B' : 'var(--primary)',
            }}
          />
        </div>
      </div>
      <span className="font-mono text-xs text-ink-soft">
        {remaining} of {freeLimit} left
      </span>
    </div>
  )
}
