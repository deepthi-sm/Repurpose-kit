import { useEffect, useState } from 'react'
import { Modal } from './ui/Modal'
import { Button } from './ui/Button'
import { useApp } from '../context/AppContext'
import { SAMPLE_BRAND_VOICE } from '../lib/sample'

export function BrandVoiceModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const { brandVoice, setBrandVoice, toast } = useApp()
  const [draft, setDraft] = useState(brandVoice)

  useEffect(() => {
    if (open) setDraft(brandVoice)
  }, [open, brandVoice])

  const save = () => {
    setBrandVoice(draft.trim())
    toast(draft.trim() ? 'Brand voice saved.' : 'Brand voice cleared.')
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Your brand voice">
      <p className="mb-3 text-sm text-ink-soft">
        Describe how you sound. It's applied to every post, so your outputs feel
        like you — not like a template.
      </p>
      <textarea
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        rows={3}
        placeholder={`e.g. ${SAMPLE_BRAND_VOICE}`}
        className="w-full resize-none rounded-control border border-line bg-canvas px-3 py-2.5 text-sm text-ink placeholder:text-ink-soft/60 focus:border-primary"
      />
      <div className="mt-2 flex flex-wrap gap-1.5">
        {['warm, plain-spoken', 'sharp and punchy', 'expert but friendly'].map(
          (preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setDraft(preset)}
              className="rounded-full border border-line px-2.5 py-1 font-mono text-xs text-ink-soft transition-colors hover:border-primary hover:text-primary"
            >
              {preset}
            </button>
          ),
        )}
      </div>
      <div className="mt-5 flex justify-end gap-2">
        <Button variant="ghost" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={save}>Save voice</Button>
      </div>
    </Modal>
  )
}
