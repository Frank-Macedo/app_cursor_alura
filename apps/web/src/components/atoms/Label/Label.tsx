import type { LabelHTMLAttributes, ReactNode } from 'react'

export type LabelProps = {
  children: ReactNode
} & LabelHTMLAttributes<HTMLLabelElement>

export function Label({ children, className = '', ...rest }: LabelProps) {
  return (
    <label
      className={`block text-sm font-medium text-text ${className}`.trim()}
      {...rest}
    >
      {children}
    </label>
  )
}
