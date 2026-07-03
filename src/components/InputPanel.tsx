import { useState } from 'react'
import { Link2, Pencil, Sparkles, Wand2, X } from 'lucide-react'
import { Button } from './ui/Button'
import { PlatformSelector } from './PlatformSelector'
import { BrandVoiceModal } from './BrandVoiceModal'
import { GOALS, type Goal, type PlatformId } from '../config/platforms'
import { useApp } from '../context/AppContext'
import { clsx } from 'clsx'

interface Props {
  content: string
  setContent: (v: string) => void
  platforms: PlatformId[]
  onTogglePlatform: (id: PlatformId) => void
  goal: Goal
  setGoal: (g: Goal) => void
  onRepurpose: () => void
  onLoadExample: () => void
  loading: boolean
}

export function InputPanel(props: Props) {
  const { brandVoice, setBrandVoice } = useApp()
  const [voiceOpen, setVoiceOpen] = useState(false)

  const words = props.content.trim()
    ? props.content.trim().split(/\s+/).length
    : 0
  const canRepurpose =
    props.content.trim().length > 0 && props.platforms.length > 0 && !props.loading

  return (
    <div className="rounded-card border border-line bg-surface p-4 card-shadow sm:p-5">
      {/* Content */}
      <label htmlFor="content" className="mb-2 block text-sm font-semibold text-ink">
        Your content
      </label>
      <div className="relative">
        <textarea
          id="content"
          value={props.content}
          onChange={(e) => props.setContent(e.target.value)}
          rows={7}
          placeholder="Paste a script, blog draft, or video transcript…"
          className="w-full resize-y rounded-control border border-line bg-canvas px-3.5 py-3 text-sm leading-relaxed text-ink placeholder:text-ink-soft/60 focus:border-primary"
        />
        <span className="pointer-events-none absolute bottom-2.5 right-3 font-mono text-xs text-ink-soft">
          {words} {words === 1 ? 'word' : 'words'}
        </span>
      </div>

      {/* YouTube link — deferred */}
      <div className="mt-2.5 flex items-center gap-2 rounded-control border border-dashed border-line bg-canvas/60 px-3 py-2 text-sm text-ink-soft/70">
        <Link2 size={15} className="shrink-0" />
        <span className="truncate">Paste from YouTube link</span>
        <span className="ml-auto rounded-full bg-line px-2 py-0.5 font-mono text-[11px] text-ink-soft">
          coming soon
        </span>
      </div>

      {/* Platforms */}
      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-semibold text-ink">Platforms</span>
          <span className="font-mono text-xs text-ink-soft">
            {props.platforms.length} selected
          </span>
        </div>
        <PlatformSelector
          selected={props.platforms}
          onToggle={props.onTogglePlatform}
        />
      </div>

      {/* Goal */}
      <div className="mt-5">
        <span className="mb-2 block text-sm font-semibold text-ink">Goal</span>
        <div className="inline-flex rounded-control border border-line bg-canvas p-1">
          {GOALS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => props.setGoal(g.id)}
              className={clsx(
                'rounded-[6px] px-3 py-1.5 text-sm font-medium transition-colors',
                props.goal === g.id
                  ? 'bg-surface text-ink shadow-sm'
                  : 'text-ink-soft hover:text-ink',
              )}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      {/* Brand voice */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {brandVoice ? (
          <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-primary/30 bg-primary/[0.06] px-2.5 py-1 font-mono text-xs text-primary">
            <Wand2 size={13} />
            <span className="truncate">{brandVoice}</span>
            <button
              type="button"
              aria-label="Clear brand voice"
              onClick={() => setBrandVoice('')}
              className="ml-0.5 rounded-full p-0.5 hover:bg-primary/10"
            >
              <X size={12} />
            </button>
          </span>
        ) : null}
        <button
          type="button"
          onClick={() => setVoiceOpen(true)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-primary"
        >
          <Pencil size={13} />
          {brandVoice ? 'Edit brand voice' : 'Add brand voice'}
        </button>
      </div>

      {/* Actions */}
      <div className="mt-5 flex items-center gap-2">
        <Button
          className="flex-1"
          disabled={!canRepurpose}
          onClick={props.onRepurpose}
        >
          <Sparkles size={16} />
          {props.loading ? 'Repurposing…' : 'Repurpose'}
        </Button>
        <Button variant="ghost" onClick={props.onLoadExample} disabled={props.loading}>
          Try an example
        </Button>
      </div>

      <BrandVoiceModal open={voiceOpen} onClose={() => setVoiceOpen(false)} />
    </div>
  )
}
