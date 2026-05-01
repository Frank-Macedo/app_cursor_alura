import type { HTMLAttributes, ReactNode } from 'react'

export type HeadingProps = {
  level: 1 | 2
  children: ReactNode
} & Omit<HTMLAttributes<HTMLHeadingElement>, 'children'>

const sizes: Record<1 | 2, string> = {
  1: 'text-2xl font-semibold tracking-tight text-text sm:text-3xl',
  2: 'text-xl font-semibold text-text',
}

export function Heading({ level, children, className = '', ...rest }: HeadingProps) {
  const Tag = `h${level}` as const
  const cls = `${sizes[level]} ${className}`.trim()
  return (
    <Tag className={cls} {...rest}>
      {children}
    </Tag>
  )
}
