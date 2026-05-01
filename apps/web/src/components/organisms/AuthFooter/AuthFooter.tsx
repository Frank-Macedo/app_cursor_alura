import { TextLink } from '../../atoms/TextLink/TextLink'

export type AuthFooterProps = {
  question: string
  ctaLabel: string
  to: string
}

export function AuthFooter({ question, ctaLabel, to }: AuthFooterProps) {
  return (
    <p className="mt-6 text-center text-sm text-text-muted">
      {question}{' '}
      <TextLink to={to}>{ctaLabel}</TextLink>
      <span className="ml-1 inline text-accent" aria-hidden>
        →
      </span>
    </p>
  )
}
