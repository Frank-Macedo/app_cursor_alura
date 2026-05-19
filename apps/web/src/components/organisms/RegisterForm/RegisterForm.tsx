import { FormEvent, useState } from 'react'
import { Button } from '../../atoms/Button/Button'
import { FormField } from '../../molecules/FormField/FormField'
import { RememberForgot } from '../../molecules/RememberForgot/RememberForgot'

export type RegisterFormValues = {
  name: string
  user: string
  password: string
  remember: boolean
}

export type RegisterFormProps = {
  onSubmit: (values: RegisterFormValues) => void | Promise<void>
  error?: string
  loading?: boolean
}

const nameId = 'register-name'
const emailId = 'register-email'
const passId = 'register-password'

export function RegisterForm({ onSubmit, error, loading }: RegisterFormProps) {
  const [name, setName] = useState('')
  const [user, setUser] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [clientError, setClientError] = useState('')

  const serverError = error?.trim() ?? ''
  const displayError = serverError || clientError

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setClientError('')
    if (!name.trim() || !user.trim() || !password) {
      setClientError('Preencha nome, e-mail e senha.')
      return
    }
    await onSubmit({
      name: name.trim(),
      user: user.trim(),
      password,
      remember,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {displayError ? (
        <p className="text-sm text-danger" role="alert">
          {displayError}
        </p>
      ) : null}
      <FormField
        id={nameId}
        label="Nome"
        inputProps={{
          name: 'name',
          value: name,
          onChange: (e) => setName(e.target.value),
          type: 'text',
          autoComplete: 'name',
          placeholder: 'Nome completo',
        }}
      />
      <FormField
        id={emailId}
        label="E-mail"
        inputProps={{
          name: 'email',
          value: user,
          onChange: (e) => setUser(e.target.value),
          type: 'email',
          autoComplete: 'email',
          placeholder: 'Digite seu email',
        }}
      />
      <div className="space-y-4">
        <FormField
          id={passId}
          label="Senha"
          inputProps={{
            name: 'password',
            value: password,
            onChange: (e) => setPassword(e.target.value),
            type: 'password',
            autoComplete: 'new-password',
          }}
        />
        <RememberForgot
          remember={remember}
          onRememberChange={setRemember}
          hideForgot
        />
      </div>
      <Button
        type="submit"
        className="w-full"
        loading={loading}
        loadingLabel="Cadastrando…"
        iconRight={<span aria-hidden>→</span>}
      >
        Cadastrar
      </Button>
    </form>
  )
}
