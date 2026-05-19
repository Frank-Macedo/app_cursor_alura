import { useId } from 'react'
import { Checkbox } from '../../atoms/Checkbox/Checkbox'
import { TextLink } from '../../atoms/TextLink/TextLink'

export type RememberForgotProps = {
  remember: boolean
  onRememberChange: (value: boolean) => void
  forgotTo?: string
  forgotLabel?: string
  /** When true, hides the “Esqueci a senha” link (e.g. cadastro). */
  hideForgot?: boolean
}

export function RememberForgot({
  remember,
  onRememberChange,
  forgotTo = '/forgot',
  forgotLabel = 'Esqueci a senha',
  hideForgot = false,
}: RememberForgotProps) {
  const id = useId()
  return (
    <div
      className={`flex flex-wrap items-center gap-2 text-sm ${hideForgot ? 'justify-start' : 'justify-between'}`}
    >
      <div className="flex items-center gap-2 text-text">
        <Checkbox
          id={id}
          checked={remember}
          onChange={(e) => onRememberChange(e.target.checked)}
        />
        <label htmlFor={id} className="cursor-pointer select-none text-text">
          Lembrar-me
        </label>
      </div>
      {hideForgot ? null : <TextLink to={forgotTo}>{forgotLabel}</TextLink>}
    </div>
  )
}
