import { useState } from 'react'
import { clsx } from 'clsx'
import { Check, Copy, RefreshCw } from 'lucide-react'
import { PLATFORM_MAP } from '../config/platforms'
import type { PlatformResult } from '../lib/repurpose'
import { copyText, formatResult } from '../lib/clipboard'
import { IconButton } from './ui/IconButton'
import { useApp } from '../context/AppContext'

interface Props {
  result: PlatformResult
  index: number
  regenerating: boolean
  onRegenerate: () => void
}

export function OutputCard({ result, index, regenerating, onRegenerate }: Props) {
  const meta = PLATFORM_MAP[result.platform]
  const Icon = meta.icon
  const { toast } = useApp()
  const [copied, setCopied] = useState(false)

  // Character count is the full assembled post, measured against the soft limit.
  const full = formatResult(result)
  const count = full.length
  const limit = meta.charLimit
  const over = count - limit
  const near = count >= limit * 0.9 && count <= limit

  const copyAll = async () => {
    const ok = await copyText(full)
    if (ok) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } else {
      toast("Couldn't copy that. Select and copy manually.", 'error')
    }
  }

  const copyField = async (text: string, label: string) => {
    const ok = await copyText(text)
    toast(ok ? `${label} copied.` : `Couldn't copy ${label.toLowerCase()}.`, ok ? 'ok' : 'error')
  }

  return (
    <article
      className="refract relative overflow-hidden rounded-card border border-line bg-surface card-shadow"
      style={{ ['--i' as string]: index }}
    >
      {/* platform accent bar */}
      <div className="h-1 w-full" style={{ background: meta.hue }} />

      <div className="p-4">
        {/* header */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="grid h-7 w-7 place-items-center rounded-md"
              style={{ background: `${meta.hue}14` }}
            >
              <Icon size={15} style={{ color: meta.hue }} />
            </span>
            <span className="font-mono text-xs font-medium uppercase tracking-wide text-ink-soft">
              {meta.label}
            </span>
          </div>
          <div className="flex items-center gap-0.5">
            <IconButton
              label={`Regenerate ${meta.label}`}
              onClick={onRegenerate}
              disabled={regenerating}
            >
              <RefreshCw size={15} className={clsx(regenerating && 'animate-spin')} />
            </IconButton>
            <button
              type="button"
              onClick={copyAll}
              className={clsx(
                'inline-flex items-center gap-1.5 rounded-control px-2.5 py-1.5 text-xs font-semibold transition-colors',
                copied
                  ? 'bg-primary/10 text-primary'
                  : 'border border-line text-ink hover:bg-canvas',
              )}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>

        {regenerating ? (
          <CardSkeleton />
        ) : (
          <div className="space-y-2.5">
            {result.meta && (
              <div>
                <FieldLabel>{meta.metaLabel ?? 'Title'}</FieldLabel>
                <p className="font-display text-sm font-semibold text-ink">
                  {result.meta}
                </p>
              </div>
            )}
            {result.hook && (
              <p className="text-sm font-semibold leading-snug text-ink">
                {result.hook}
              </p>
            )}
            <p
              className="group/body relative cursor-pointer whitespace-pre-line text-sm leading-relaxed text-ink-soft"
              onClick={() => copyField(result.body, 'Body')}
              title="Click to copy body"
            >
              {result.body}
            </p>
            {result.hashtags.length > 0 && (
              <div
                className="flex cursor-pointer flex-wrap gap-1.5"
                onClick={() => copyField(result.hashtags.join(' '), 'Hashtags')}
                title="Click to copy hashtags"
              >
                {result.hashtags.map((h) => (
                  <span
                    key={h}
                    className="rounded-md bg-canvas px-1.5 py-0.5 font-mono text-xs"
                    style={{ color: meta.hue }}
                  >
                    {h}
                  </span>
                ))}
              </div>
            )}
            {result.cta && (
              <p className="text-sm font-medium text-ink">{result.cta}</p>
            )}
          </div>
        )}

        {/* character counter */}
        <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5">
          <span
            className={clsx(
              'font-mono text-xs',
              over > 0 ? 'text-red-500' : near ? 'text-amber-500' : 'text-ink-soft',
            )}
          >
            {count.toLocaleString()} / {limit.toLocaleString()}
          </span>
          {over > 0 && (
            <span className="font-mono text-xs text-red-500">
              Over {meta.label}'s limit by {over.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-0.5 block font-mono text-[11px] uppercase tracking-wide text-ink-soft/70">
      {children}
    </span>
  )
}

function CardSkeleton() {
  return (
    <div className="space-y-2">
      <div className="skeleton h-4 w-3/4 rounded" />
      <div className="skeleton h-3 w-full rounded" />
      <div className="skeleton h-3 w-full rounded" />
      <div className="skeleton h-3 w-2/3 rounded" />
    </div>
  )
}
