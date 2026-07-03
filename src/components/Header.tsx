import { UsageMeter } from './UsageMeter'
import { Badge } from './ui/Badge'

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-canvas/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-2.5">
          <Wordmark />
          <Badge mono className="hidden sm:inline-flex">
            Free
          </Badge>
        </div>
        <UsageMeter />
      </div>
    </header>
  )
}

function Wordmark() {
  return (
    <div className="flex items-center gap-2">
      <span
        aria-hidden
        className="grid h-7 w-7 place-items-center rounded-[7px] bg-primary"
      >
        <svg width="18" height="18" viewBox="0 0 32 32">
          <rect x="8" y="9" width="3.4" height="14" rx="1.7" fill="#fff" />
          <rect x="14" y="9" width="2.6" height="14" rx="1.3" fill="#E1306C" />
          <rect x="18" y="9" width="2.6" height="14" rx="1.3" fill="#FF3B30" />
          <rect x="22" y="9" width="2.6" height="14" rx="1.3" fill="#F59E0B" />
        </svg>
      </span>
      <span className="font-display text-lg font-bold tracking-tight text-ink">
        Repurpose<span className="text-primary">Kit</span>
      </span>
    </div>
  )
}
