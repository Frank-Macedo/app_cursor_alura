import type { ComponentProps } from 'react'
import githubSrc from '../../../assets/github.svg'
import googleSrc from '../../../assets/google.png'

export type SocialProvider = 'github' | 'gmail'

export type SocialIconProps = {
  provider: SocialProvider
} & Omit<ComponentProps<'img'>, 'src' | 'alt' | 'width' | 'height'>

const byProvider: Record<SocialProvider, { src: string; className: string }> = {
  github: {
    src: githubSrc,
    className: 'h-5 w-5 object-contain',
  },
  gmail: {
    src: googleSrc,
    className: 'h-9 w-auto max-w-[4.5rem] object-contain',
  },
}

export function SocialIcon({ provider, className = '', ...rest }: SocialIconProps) {
  const { src, className: base } = byProvider[provider]
  return (
    <img
      src={src}
      alt=""
      aria-hidden
      decoding="async"
      className={`${base} ${className}`.trim()}
      {...rest}
    />
  )
}
