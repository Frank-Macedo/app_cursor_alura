import type { InputHTMLAttributes } from 'react'

export type InputProps = InputHTMLAttributes<HTMLInputElement>

const baseClass =
  'w-full rounded-lg border border-border bg-input px-3 py-2.5 text-sm text-input-text placeholder:text-input-text/70 focus:border-accent focus:outline focus:outline-2 focus:outline-offset-0 focus:outline-accent/40'

export function Input({ className = '', type = 'text', ...rest }: InputProps) {
  return <input className={`${baseClass} ${className}`.trim()} type={type} {...rest} />
}
