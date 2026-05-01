import loginBanner from '../../assets/banner-login.png'
import { AuthBanner } from '../../components/organisms/AuthBanner/AuthBanner'
import { AuthFooter } from '../../components/organisms/AuthFooter/AuthFooter'
import { AuthLayout } from '../../components/templates/AuthLayout/AuthLayout'
import { Heading } from '../../components/atoms/Heading/Heading'
import { Text } from '../../components/atoms/Text/Text'

export function RegisterPage() {
  return (
    <AuthLayout
      banner={
        <AuthBanner src={loginBanner} alt="Code Connect" />
      }
      content={
        <>
          <Heading level={1} className="mb-1">
            Cadastro
          </Heading>
          <Text className="mb-6" variant="muted">
            Em breve.
          </Text>
          <AuthFooter
            question="Já tem conta?"
            ctaLabel="Faça login"
            to="/login"
          />
        </>
      }
    />
  )
}
