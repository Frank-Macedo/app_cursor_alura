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
}

export function SocialProvidersGroup({ providers }: SocialProvidersGroupProps) {
  return (
    <div>
      <DividerWithText>ou entre com</DividerWithText>
      <ul className="mt-2 grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-2" role="list">
        {providers.map((p) => (
          <li key={p.id} role="listitem" className="m-0">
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
