import { clsx } from 'clsx'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost'
  children: ReactNode
}

export function Button({
  variant = 'primary',
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-control px-4 py-2.5 text-sm font-semibold transition-all duration-150 disabled:cursor-not-allowed disabled:opacity-50',
        variant === 'primary' &&
          'bg-primary text-primary-ink shadow-sm hover:brightness-110 active:scale-[0.98] disabled:hover:brightness-100',
        variant === 'ghost' &&
          'border border-line bg-surface text-ink hover:bg-canvas active:scale-[0.98]',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}
