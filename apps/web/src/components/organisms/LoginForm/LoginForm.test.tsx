import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { LoginForm } from './LoginForm'

describe('LoginForm', () => {
  it('submits user, password and remember', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <LoginForm onSubmit={onSubmit} />
      </MemoryRouter>,
    )
    await user.type(screen.getByLabelText('E-mail'), 'a@a.com')
    await user.type(screen.getByLabelText('Senha'), 'secret')
    await user.click(screen.getByRole('checkbox', { name: /Lembrar-me/i }))
    await user.click(screen.getByRole('button', { name: /Entrar na plataforma/i }))
    expect(onSubmit).toHaveBeenCalledWith({
      user: 'a@a.com',
      password: 'secret',
      remember: true,
    })
  })

  it('shows error when fields empty', async () => {
    const onSubmit = vi.fn()
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <LoginForm onSubmit={onSubmit} />
      </MemoryRouter>,
    )
    await user.click(screen.getByRole('button', { name: /Entrar na plataforma/i }))
    expect(
      await screen.findByText(/Preencha e-mail e senha/i),
    ).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })
})
