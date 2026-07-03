import { clsx } from 'clsx'
import { Check } from 'lucide-react'
import { PLATFORMS, type PlatformId } from '../config/platforms'

interface Props {
  selected: PlatformId[]
  onToggle: (id: PlatformId) => void
}

export function PlatformSelector({ selected, onToggle }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {PLATFORMS.map((p) => {
        const on = selected.includes(p.id)
        const Icon = p.icon
        return (
          <button
            key={p.id}
            type="button"
            aria-pressed={on}
            onClick={() => onToggle(p.id)}
            className={clsx(
              'group inline-flex items-center gap-2 rounded-control border px-3 py-2 text-sm font-medium transition-all duration-150 active:scale-[0.97]',
              on
                ? 'bg-surface text-ink shadow-sm'
                : 'border-line bg-surface text-ink-soft hover:border-ink/20 hover:text-ink',
            )}
            style={
              on
                ? { borderColor: p.hue, boxShadow: `inset 0 0 0 1px ${p.hue}` }
                : undefined
            }
          >
            <Icon
              size={16}
              style={{ color: on ? p.hue : undefined }}
              className={clsx(!on && 'text-ink-soft group-hover:text-ink')}
            />
            <span>{p.label}</span>
            {on && <Check size={14} style={{ color: p.hue }} />}
          </button>
        )
      })}
    </div>
  )
}
