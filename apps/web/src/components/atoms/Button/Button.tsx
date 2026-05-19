import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonProps = {
  children: ReactNode
  iconRight?: ReactNode
  loading?: boolean
  /** Shown while `loading` is true */
  loadingLabel?: string
} & ButtonHTMLAttributes<HTMLButtonElement>

const baseClass =
  'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-on-accent transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto'

const primaryClass = 'bg-accent hover:bg-accent-hover'

export function Button({
  children,
  className = '',
  iconRight,
  loading,
  loadingLabel = 'Entrando…',
  disabled,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${baseClass} ${primaryClass} ${className}`.trim()}
      disabled={disabled || loading}
      aria-busy={loading ?? false}
      {...rest}
    >
      {loading ? loadingLabel : children}
      {iconRight && !loading ? (
        <span className="inline-flex shrink-0" aria-hidden>
          {iconRight}
        </span>
      ) : null}
    </button>
  )
}
