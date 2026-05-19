import { useState } from 'react'
import loginBanner from '../../assets/banner-login.png'
import { AuthBanner } from '../../components/organisms/AuthBanner/AuthBanner'
import { AuthFooter } from '../../components/organisms/AuthFooter/AuthFooter'
import {
  LoginForm,
  type LoginFormValues,
} from '../../components/organisms/LoginForm/LoginForm'
import { SocialProvidersGroup } from '../../components/organisms/SocialProvidersGroup/SocialProvidersGroup'
import { AuthLayout } from '../../components/templates/AuthLayout/AuthLayout'
import { Heading } from '../../components/atoms/Heading/Heading'
import { Text } from '../../components/atoms/Text/Text'
import { loginRequest } from '../../services/auth'

export function LoginPage() {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(values: LoginFormValues) {
    setError('')
    setLoading(true)
    const { user, password } = values
    try {
      const data = await loginRequest({ user, password })
      console.log('login ok', data)
    } catch (e) {
      setError(
        e instanceof Error ? e.message : 'Não foi possível entrar. Tente de novo.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      banner={
        <AuthBanner
          src={loginBanner}
          alt="Ilustração de boas-vindas ao Code Connect"
        />
      }
      content={
        <>
          <Heading level={1} className="mb-1">
            Login
          </Heading>
          <Text className="mb-6 text-xl leading-snug" variant="muted">
            Boas-vindas! Faça seu login.
          </Text>
          <LoginForm
            onSubmit={handleSubmit}
            error={error}
            loading={loading}
          />
          <div className="mt-6">
            <SocialProvidersGroup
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
            question="Ainda não tem conta?"
            ctaLabel="Crie seu cadastro!"
            to="/register"
          />
        </>
      }
    />
  )
}
