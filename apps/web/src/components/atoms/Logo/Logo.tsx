import type { ComponentProps } from 'react'
import codeConnectWordmark from '../../../assets/code-connect-logo.svg'

const defaultClass = 'h-6 w-auto select-none sm:h-7'

export type LogoProps = {
  className?: string
} & Omit<ComponentProps<'img'>, 'src' | 'className'>

export function Logo({
  className,
  alt = 'Code Connect',
  width = 200,
  height = 40,
  ...rest
}: LogoProps) {
  return (
    <img
      src={codeConnectWordmark}
      alt={alt}
      width={width}
      height={height}
      className={className ?? defaultClass}
      {...rest}
    />
  )
}
