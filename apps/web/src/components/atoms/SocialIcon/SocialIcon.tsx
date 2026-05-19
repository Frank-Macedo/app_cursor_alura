import type { ComponentProps } from 'react'
import githubSrc from '../../../assets/social-github.svg'
import googleSrc from '../../../assets/social-google.svg'

export type SocialProvider = 'github' | 'gmail'

export type SocialIconProps = {
  provider: SocialProvider
} & Omit<ComponentProps<'img'>, 'src' | 'alt' | 'width' | 'height'>

/** Ícones próximos ao Figma; dimensões na escala padrão (size-8 / size-7). */
const byProvider: Record<SocialProvider, { src: string; className: string }> = {
  github: {
    src: githubSrc,
    className: 'size-8 shrink-0 object-contain',
  },
  gmail: {
    src: googleSrc,
    className: 'size-7 shrink-0 object-contain',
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
