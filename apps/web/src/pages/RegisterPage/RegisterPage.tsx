import { useState } from 'react'
import registerBanner from '../../assets/banner-register.png'
import { AuthBanner } from '../../components/organisms/AuthBanner/AuthBanner'
import { AuthFooter } from '../../components/organisms/AuthFooter/AuthFooter'
import {
  RegisterForm,
  type RegisterFormValues,
} from '../../components/organisms/RegisterForm/RegisterForm'
import { SocialProvidersGroup } from '../../components/organisms/SocialProvidersGroup/SocialProvidersGroup'
import { AuthLayout } from '../../components/templates/AuthLayout/AuthLayout'
import { Heading } from '../../components/atoms/Heading/Heading'
import { Text } from '../../components/atoms/Text/Text'
import { registerRequest } from '../../services/auth'

export function RegisterPage() {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(values: RegisterFormValues) {
    setError('')
    setLoading(true)
    const { name, user, password } = values
    try {
      const data = await registerRequest({ name, user, password })
      console.log('cadastro ok', data)
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : 'Não foi possível cadastrar. Tente de novo.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      banner={
        <AuthBanner
          src={registerBanner}
          alt="Ilustração da tela de cadastro do Code Connect"
        />
      }
      content={
        <>
          <Heading level={1} className="mb-1">
            Cadastro
          </Heading>
          <Text className="mb-6 text-xl leading-snug" variant="muted">
            Olá! Preencha seus dados.
          </Text>
          <RegisterForm
            onSubmit={handleSubmit}
            error={error}
            loading={loading}
          />
          <div className="mt-6">
            <SocialProvidersGroup
              dividerLabel="ou entre com outras contas"
              providers={[
                { id: 'github', provider: 'github', label: 'GitHub' },
                {
                  id: 'gmail',
                  provider: 'gmail',
                  label: 'Gmail',
                  hideLabel: true,
                },
              ]}
            />
          </div>
          <AuthFooter
            question="Já tem conta?"
            ctaLabel="Faça seu login!"
            to="/login"
          />
        </>
      }
    />
  )
}
