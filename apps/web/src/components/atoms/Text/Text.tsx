import type { HTMLAttributes, ReactNode } from 'react'

export type TextProps = {
  children: ReactNode
  /** @default 'default' */
  variant?: 'default' | 'muted'
} & HTMLAttributes<HTMLParagraphElement>

export function Text({ children, variant = 'default', className = '', ...rest }: TextProps) {
  const tone =
    variant === 'muted' ? 'text-text-muted' : 'text-text'
  return (
    <p className={`text-sm ${tone} ${className}`.trim()} {...rest}>
      {children}
    </p>
  )
}
