import { DividerWithText } from '../../molecules/DividerWithText/DividerWithText'
import { SocialProviderButton } from '../../molecules/SocialProviderButton/SocialProviderButton'
import type { SocialProvider } from '../../atoms/SocialIcon/SocialIcon'

export type SocialProviderItem = {
  id: string
  provider: SocialProvider
  label: string
  hideLabel?: boolean
}

export type SocialProvidersGroupProps = {
  providers: SocialProviderItem[]
  dividerLabel?: string
}

export function SocialProvidersGroup({
  providers,
  dividerLabel = 'ou entre com',
}: SocialProvidersGroupProps) {
  return (
    <div>
      <DividerWithText>{dividerLabel}</DividerWithText>
      <ul
        className="mt-2 flex list-none flex-row flex-wrap items-start justify-center gap-4 p-0 sm:gap-6"
      >
        {providers.map((p) => (
          <li key={p.id} className="m-0">
            <SocialProviderButton
              provider={p.provider}
              label={p.label}
              type="button"
              hideLabel={p.hideLabel}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
