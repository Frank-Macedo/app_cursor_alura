import { Logo } from '../../atoms/Logo/Logo'

export type AuthBannerProps = {
  src: string
  alt: string
}

export function AuthBanner({ src, alt }: AuthBannerProps) {
  return (
    <div className="relative min-h-48 w-full overflow-hidden bg-bg md:min-h-full md:w-1/2">
      <img src={src} alt={alt} className="h-full w-full object-cover" />
      <div className="absolute left-0 top-0 w-full p-6">
        <Logo />
      </div>
    </div>
  )
}
