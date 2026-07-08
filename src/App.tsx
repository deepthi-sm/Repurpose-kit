import { useCallback, useRef, useState } from 'react'
import { Header } from './components/Header'
import { InputPanel } from './components/InputPanel'
import { EmptyState } from './components/EmptyState'
import { OutputGrid, LoadingGrid } from './components/OutputGrid'
import { UpgradeModal } from './components/UpgradeModal'
import { Toaster } from './components/Toaster'
import { useApp } from './context/AppContext'
import { repurpose, type PlatformResult } from './lib/repurpose'
import { SAMPLE_CONTENT } from './lib/sample'
import type { Goal, PlatformId } from './config/platforms'

type Phase = 'idle' | 'loading' | 'done'

export default function App() {
  const { remaining, spendCredit, toast, brandVoice } = useApp()

  const [content, setContent] = useState('')
  const [platforms, setPlatforms] = useState<PlatformId[]>([
    'instagram',
    'x',
    'linkedin',
  ])
  const [goal, setGoal] = useState<Goal>('grow')

  const [phase, setPhase] = useState<Phase>('idle')
  const [results, setResults] = useState<PlatformResult[]>([])
  const [loadingPlatforms, setLoadingPlatforms] = useState<PlatformId[]>([])
  const [regenerating, setRegenerating] = useState<PlatformId | null>(null)
  const [upgradeOpen, setUpgradeOpen] = useState(false)
  const outputRef = useRef<HTMLDivElement>(null)
  // Bumped on every generation so each run (and each regenerate) is a fresh take.
  const seedRef = useRef(0)

  const togglePlatform = useCallback((id: PlatformId) => {
    setPlatforms((p) =>
      p.includes(id) ? p.filter((x) => x !== id) : [...p, id],
    )
  }, [])

  const loadExample = useCallback(() => {
    setContent(SAMPLE_CONTENT)
    setPlatforms(['instagram', 'youtube_short', 'x', 'linkedin', 'newsletter'])
    toast('Loaded an example. Hit Repurpose.')
  }, [toast])

  const runRepurpose = useCallback(() => {
    if (!content.trim() || platforms.length === 0) return

    // Freemium gate: out of credits → show the upgrade screen instead of the API.
    if (remaining <= 0) {
      setUpgradeOpen(true)
      return
    }

    const selected = [...platforms]
    setLoadingPlatforms(selected)
    setPhase('loading')
    setResults([])

    // Simulated generation latency so loading states are visible.
    window.setTimeout(() => {
      try {
        const out = repurpose({
          content,
          platforms: selected,
          goal,
          brandVoice,
          seed: (seedRef.current += 1),
        })
        setResults(out)
        setPhase('done')
        spendCredit()
        window.requestAnimationFrame(() =>
          outputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
        )
      } catch {
        setPhase('idle')
        toast("Couldn't generate that. Check your content and try again.", 'error')
      }
    }, 900)
  }, [content, platforms, goal, brandVoice, remaining, spendCredit, toast])

  const regenerate = useCallback(
    (id: PlatformId) => {
      setRegenerating(id)
      window.setTimeout(() => {
        try {
          const [fresh] = repurpose({
            content,
            platforms: [id],
            goal,
            brandVoice,
            seed: (seedRef.current += 1),
          })
          setResults((prev) => prev.map((r) => (r.platform === id ? fresh : r)))
        } catch {
          toast("Couldn't regenerate that one. Try again.", 'error')
        } finally {
          setRegenerating(null)
        }
      }, 650)
    },
    [content, goal, brandVoice, toast],
  )

  return (
    <div className="min-h-full">
      <Header />

      <main className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6">
        <Hero />

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,420px)_1fr]">
          <div className="lg:sticky lg:top-20 lg:self-start">
            <InputPanel
              content={content}
              setContent={setContent}
              platforms={platforms}
              onTogglePlatform={togglePlatform}
              goal={goal}
              setGoal={setGoal}
              onRepurpose={runRepurpose}
              onLoadExample={loadExample}
              loading={phase === 'loading'}
            />
          </div>

          <div ref={outputRef} className="scroll-mt-20">
            {phase === 'loading' && <LoadingGrid platforms={loadingPlatforms} />}
            {phase === 'idle' && <EmptyState onTryExample={loadExample} />}
            {phase === 'done' && (
              <OutputGrid
                results={results}
                regenerating={regenerating}
                onRegenerate={regenerate}
              />
            )}
          </div>
        </div>
      </main>

      <Footer />
      <UpgradeModal open={upgradeOpen} onClose={() => setUpgradeOpen(false)} />
      <Toaster />
    </div>
  )
}

function Hero() {
  return (
    <section className="max-w-2xl">
      <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-ink sm:text-[2.75rem]">
        One idea, rewritten for{' '}
        <span className="text-primary">every platform</span>.
      </h1>
      <p className="mt-3 max-w-xl text-base text-ink-soft">
        Paste a script, blog draft, or transcript. RepurposeKit turns it into
        native-feeling posts — hook, caption, hashtags and CTA — for each place
        you publish. Copy, tweak, ship.
      </p>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-center text-xs text-ink-soft sm:flex-row sm:px-6 sm:text-left">
        <span className="font-mono">RepurposeKit — a maker tool for creators</span>
        <span>
          Demo build · outputs are generated on-device, no account needed
        </span>
      </div>
    </footer>
  )
}
