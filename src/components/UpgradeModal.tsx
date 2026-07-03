import { Check, Sparkles } from 'lucide-react'
import { Modal } from './ui/Modal'
import { Button } from './ui/Button'
import { useApp } from '../context/AppContext'

export function UpgradeModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const { resetCredits, toast } = useApp()

  return (
    <Modal open={open} onClose={onClose} title="You've used your free repurposes" maxWidth="40rem">
      <p className="mb-5 text-sm text-ink-soft">
        You get 5 free repurposes a month. Upgrade for unlimited output across
        every platform — or reset the demo credits to keep exploring.
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        <Tier
          name="Free"
          price="₹0"
          cadence="/mo"
          features={['5 repurposes / month', '2 platforms', 'Basic captions']}
        />
        <Tier
          highlight
          name="Pro"
          price="₹299"
          cadence="/mo"
          features={[
            'Unlimited repurposes',
            'All platforms',
            'Saved brand voices',
            'Performance analytics',
            'Bulk export',
          ]}
        />
      </div>

      <div className="mt-5 flex flex-col gap-3">
        <Button
          className="w-full"
          onClick={() => toast('This is a prototype — upgrade is not wired up.', 'ok')}
        >
          <Sparkles size={16} />
          Upgrade to Pro
        </Button>
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono text-ink-soft">Prototype — no real payment</span>
          <button
            type="button"
            onClick={() => {
              resetCredits()
              toast('Demo credits reset. Keep testing.')
              onClose()
            }}
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Reset demo credits
          </button>
        </div>
      </div>
    </Modal>
  )
}

function Tier({
  name,
  price,
  cadence,
  features,
  highlight = false,
}: {
  name: string
  price: string
  cadence: string
  features: string[]
  highlight?: boolean
}) {
  return (
    <div
      className={
        'rounded-card border p-4 ' +
        (highlight
          ? 'border-primary bg-primary/[0.04] ring-1 ring-primary/20'
          : 'border-line bg-canvas')
      }
    >
      <div className="flex items-baseline justify-between">
        <span className="font-display text-base font-semibold text-ink">{name}</span>
        <span className="font-mono text-sm text-ink">
          <span className="text-lg font-semibold">{price}</span>
          <span className="text-ink-soft">{cadence}</span>
        </span>
      </div>
      <ul className="mt-3 space-y-1.5">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm text-ink-soft">
            <Check
              size={15}
              className="mt-0.5 shrink-0"
              style={{ color: highlight ? 'var(--primary)' : undefined }}
            />
            {f}
          </li>
        ))}
      </ul>
    </div>
  )
}
