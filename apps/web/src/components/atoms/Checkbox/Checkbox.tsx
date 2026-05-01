import type { InputHTMLAttributes } from 'react'

export type CheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type'
>

const baseClass =
  'h-4 w-4 shrink-0 cursor-pointer rounded border border-border bg-surface accent-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

export function Checkbox({ className = '', id, ...rest }: CheckboxProps) {
  return (
    <input id={id} className={`${baseClass} ${className}`.trim()} type="checkbox" {...rest} />
  )
}
