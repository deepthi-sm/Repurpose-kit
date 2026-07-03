import { PLATFORMS } from '../config/platforms'
import { Button } from './ui/Button'

export function EmptyState({ onTryExample }: { onTryExample: () => void }) {
  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center rounded-card border border-dashed border-line bg-surface/50 px-6 py-12 text-center">
      <Prism />
      <h2 className="mt-6 font-display text-xl font-semibold text-ink">
        One idea, every platform
      </h2>
      <p className="mt-2 max-w-sm text-sm text-ink-soft">
        Paste something. Pick your platforms. Get posts made for each one.
      </p>
      <div className="mt-5">
        <Button onClick={onTryExample}>Try an example</Button>
      </div>
      <div className="mt-6 flex items-center gap-3">
        {PLATFORMS.map((p) => {
          const Icon = p.icon
          return (
            <span
              key={p.id}
              className="grid h-8 w-8 place-items-center rounded-full border border-line bg-surface"
              title={p.label}
            >
              <Icon size={15} style={{ color: p.hue }} />
            </span>
          )
        })}
      </div>
    </div>
  )
}

/** The refraction motif: one white beam splitting into the platform spectrum. */
function Prism() {
  const bars = ['#5B4BF5', '#E1306C', '#FF3B30', '#0E0F13', '#0A66C2', '#F59E0B']
  return (
    <div className="flex h-16 items-end gap-1.5" aria-hidden>
      <div className="mr-1.5 h-16 w-1.5 rounded-full bg-ink" />
      {bars.map((c, i) => (
        <div
          key={c}
          className="w-1.5 rounded-full beam"
          style={{
            background: c,
            height: `${34 + ((i * 13) % 30)}px`,
            ['--i' as string]: i,
          }}
        />
      ))}
    </div>
  )
}
