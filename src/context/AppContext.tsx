import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'

const FREE_LIMIT = 5
const LS_VOICE = 'rk.brandVoice'
const LS_USED = 'rk.used'

export interface Toast {
  id: number
  message: string
  tone: 'ok' | 'error'
}

interface AppState {
  brandVoice: string
  setBrandVoice: (v: string) => void
  freeLimit: number
  used: number
  remaining: number
  spendCredit: () => void
  resetCredits: () => void
  toasts: Toast[]
  toast: (message: string, tone?: Toast['tone']) => void
  dismissToast: (id: number) => void
}

const AppContext = createContext<AppState | null>(null)

function readNumber(key: string, fallback: number): number {
  const raw = localStorage.getItem(key)
  const n = raw == null ? NaN : Number(raw)
  return Number.isFinite(n) ? n : fallback
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [brandVoice, setBrandVoiceState] = useState(
    () => localStorage.getItem(LS_VOICE) ?? '',
  )
  const [used, setUsed] = useState(() => readNumber(LS_USED, 0))
  const [toasts, setToasts] = useState<Toast[]>([])
  const nextId = useRef(1)

  useEffect(() => {
    localStorage.setItem(LS_VOICE, brandVoice)
  }, [brandVoice])

  useEffect(() => {
    localStorage.setItem(LS_USED, String(used))
  }, [used])

  const setBrandVoice = useCallback((v: string) => setBrandVoiceState(v), [])
  const spendCredit = useCallback(
    () => setUsed((u) => Math.min(FREE_LIMIT, u + 1)),
    [],
  )
  const resetCredits = useCallback(() => setUsed(0), [])

  const dismissToast = useCallback(
    (id: number) => setToasts((t) => t.filter((x) => x.id !== id)),
    [],
  )

  const toast = useCallback(
    (message: string, tone: Toast['tone'] = 'ok') => {
      const id = nextId.current++
      setToasts((t) => [...t, { id, message, tone }])
      window.setTimeout(() => dismissToast(id), 3200)
    },
    [dismissToast],
  )

  const value = useMemo<AppState>(
    () => ({
      brandVoice,
      setBrandVoice,
      freeLimit: FREE_LIMIT,
      used,
      remaining: Math.max(0, FREE_LIMIT - used),
      spendCredit,
      resetCredits,
      toasts,
      toast,
      dismissToast,
    }),
    [
      brandVoice,
      setBrandVoice,
      used,
      spendCredit,
      resetCredits,
      toasts,
      toast,
      dismissToast,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp(): AppState {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
