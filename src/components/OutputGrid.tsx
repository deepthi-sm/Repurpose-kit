import { PLATFORM_MAP, type PlatformId } from '../config/platforms'
import type { PlatformResult } from '../lib/repurpose'
import { OutputCard } from './OutputCard'

interface Props {
  results: PlatformResult[]
  regenerating: PlatformId | null
  onRegenerate: (id: PlatformId) => void
}

export function OutputGrid({ results, regenerating, onRegenerate }: Props) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {results.map((r, i) => (
        <OutputCard
          key={r.platform}
          result={r}
          index={i}
          regenerating={regenerating === r.platform}
          onRegenerate={() => onRegenerate(r.platform)}
        />
      ))}
    </div>
  )
}

export function LoadingGrid({ platforms }: { platforms: PlatformId[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {platforms.map((id, i) => {
        const meta = PLATFORM_MAP[id]
        return (
          <div
            key={id}
            className="refract overflow-hidden rounded-card border border-line bg-surface card-shadow"
            style={{ ['--i' as string]: i }}
          >
            <div className="h-1 w-full" style={{ background: meta.hue }} />
            <div className="space-y-3 p-4">
              <div className="flex items-center gap-2">
                <div className="skeleton h-7 w-7 rounded-md" />
                <div className="skeleton h-3 w-20 rounded" />
              </div>
              <div className="skeleton h-4 w-3/4 rounded" />
              <div className="skeleton h-3 w-full rounded" />
              <div className="skeleton h-3 w-full rounded" />
              <div className="skeleton h-3 w-1/2 rounded" />
            </div>
          </div>
        )
      })}
    </div>
  )
}
