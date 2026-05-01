import { FormEvent, useState } from 'react'
import { Button } from '../../atoms/Button/Button'
import { FormField } from '../../molecules/FormField/FormField'
import { RememberForgot } from '../../molecules/RememberForgot/RememberForgot'

export type LoginFormValues = {
  user: string
  password: string
  remember: boolean
}

export type LoginFormProps = {
  onSubmit: (values: LoginFormValues) => void | Promise<void>
  error?: string
  loading?: boolean
}

const userId = 'login-user'
const passId = 'login-password'

export function LoginForm({ onSubmit, error, loading }: LoginFormProps) {
  const [user, setUser] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [clientError, setClientError] = useState('')

  const serverError = error?.trim() ?? ''
  const displayError = serverError || clientError

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setClientError('')
    if (!user.trim() || !password) {
      setClientError('Preencha e-mail e senha.')
      return
    }
    await onSubmit({ user: user.trim(), password, remember })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {displayError ? (
        <p className="text-sm text-red-400" role="alert">
          {displayError}
        </p>
      ) : null}
      <FormField
        id={userId}
        label="E-mail"
        inputProps={{
          name: 'user',
          value: user,
          onChange: (e) => setUser(e.target.value),
          type: 'email',
          autoComplete: 'email',
        }}
      />
      <FormField
        id={passId}
        label="Senha"
        inputProps={{
          name: 'password',
          value: password,
          onChange: (e) => setPassword(e.target.value),
          type: 'password',
          autoComplete: 'current-password',
        }}
      />
      <RememberForgot remember={remember} onRememberChange={setRemember} />
      <Button type="submit" className="w-full" loading={loading}>
        Entrar na plataforma
      </Button>
    </form>
  )
}
