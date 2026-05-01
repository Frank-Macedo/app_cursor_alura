import type { ButtonHTMLAttributes } from 'react'
import { SocialIcon, type SocialProvider } from '../../atoms/SocialIcon/SocialIcon'

export type SocialProviderButtonProps = {
  provider: SocialProvider
  label: string
  /** Se a imagem do ícone já exibe o nome (ex. google.png com “Gmail”) */
  hideLabel?: boolean
} & ButtonHTMLAttributes<HTMLButtonElement>

export function SocialProviderButton({
  provider,
  label,
  hideLabel = false,
  type = 'button',
  className = '',
  'aria-label': ariaLabel,
  ...rest
}: SocialProviderButtonProps) {
  const accessibleName = hideLabel
    ? (ariaLabel ?? `Entrar com ${label}`)
    : ariaLabel

  return (
    <button
      type={type}
      aria-label={accessibleName}
      className={`flex w-full flex-col items-center justify-center gap-1 rounded-lg border border-border bg-surface px-4 py-3 text-xs text-text transition hover:border-accent/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`.trim()}
      {...rest}
    >
      <span className="inline-flex text-text" aria-hidden>
        <SocialIcon provider={provider} className="text-text" />
      </span>
      {!hideLabel ? <span>{label}</span> : null}
    </button>
  )
}
