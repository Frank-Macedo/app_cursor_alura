import type { ButtonHTMLAttributes } from 'react'
import { SocialIcon, type SocialProvider } from '../../atoms/SocialIcon/SocialIcon'

export type SocialProviderButtonProps = {
  provider: SocialProvider
  label: string
  /** Oculta o rótulo visual quando o botão já tem nome acessível via aria-label */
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
      className={`inline-flex shrink-0 flex-col items-center justify-center gap-1 rounded-md px-2 py-2 text-xs text-text transition hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`.trim()}
      {...rest}
    >
      <span className="inline-flex text-text" aria-hidden>
        <SocialIcon provider={provider} className="text-text" />
      </span>
      {!hideLabel ? <span>{label}</span> : null}
    </button>
  )
}
