import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonProps = {
  children: ReactNode
  iconRight?: ReactNode
  loading?: boolean
} & ButtonHTMLAttributes<HTMLButtonElement>

const baseClass =
  'inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-bg transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto min-h-[2.75rem]'

const primaryClass = 'bg-accent text-bg hover:bg-accent-hover'

export function Button({
  children,
  className = '',
  iconRight,
  loading,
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
      {loading ? 'Entrando…' : children}
      {iconRight && !loading ? (
        <span className="inline-flex shrink-0" aria-hidden>
          {iconRight}
        </span>
      ) : null}
    </button>
  )
}
