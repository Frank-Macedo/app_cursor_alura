import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { AuthFooter } from './AuthFooter'

describe('AuthFooter', () => {
  it('renders question and cta', () => {
    render(
      <MemoryRouter>
        <AuthFooter
          question="Ainda não tem conta?"
          ctaLabel="Crie seu cadastro!"
          to="/register"
        />
      </MemoryRouter>,
    )
    expect(screen.getByText(/Ainda não tem conta/i)).toBeInTheDocument()
    const cta = screen.getByRole('link', { name: /Crie seu cadastro/i })
    expect(cta).toHaveAttribute('href', '/register')
  })
})
