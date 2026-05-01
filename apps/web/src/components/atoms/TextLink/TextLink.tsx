import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'

type Shared = {
  children: ReactNode
  className?: string
}

type Router = Shared & { to: LinkProps['to'] } & Omit<LinkProps, 'to' | 'className' | 'children'>

type External = Shared & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className' | 'children'>

export type TextLinkProps = Router | External

const linkClass = 'text-accent underline underline-offset-2 hover:text-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

export function TextLink(props: TextLinkProps) {
  if ('to' in props) {
    const { to, children, className = '', ...rest } = props
    const c = `text-sm font-medium ${linkClass} ${className}`.trim()
    return (
      <Link to={to} className={c} {...rest}>
        {children}
      </Link>
    )
  }
  const { href, children, className = '', ...rest } = props
  const c = `text-sm font-medium ${linkClass} ${className}`.trim()
  return (
    <a href={href} className={c} {...rest}>
      {children}
    </a>
  )
}
