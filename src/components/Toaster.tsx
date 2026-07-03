import { CheckCircle2, AlertCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'

export function Toaster() {
  const { toasts, dismissToast } = useApp()
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex flex-col items-center gap-2 px-4">
      {toasts.map((t) => (
        <button
          key={t.id}
          onClick={() => dismissToast(t.id)}
          className="pointer-events-auto flex max-w-sm items-center gap-2.5 rounded-control border border-line bg-ink px-3.5 py-2.5 text-sm text-surface shadow-lg fade-up"
        >
          {t.tone === 'error' ? (
            <AlertCircle size={16} className="shrink-0 text-red-400" />
          ) : (
            <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
          )}
          <span className="text-left">{t.message}</span>
        </button>
      ))}
    </div>
  )
}
