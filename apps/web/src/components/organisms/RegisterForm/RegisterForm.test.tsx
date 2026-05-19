import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { RegisterForm } from './RegisterForm'

describe('RegisterForm', () => {
  it('submits name, email, password and remember', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <RegisterForm onSubmit={onSubmit} />
      </MemoryRouter>,
    )
    await user.type(screen.getByLabelText('Nome'), 'Ana Silva')
    await user.type(screen.getByLabelText('E-mail'), 'ana@example.com')
    await user.type(screen.getByLabelText('Senha'), 'secret')
    await user.click(screen.getByRole('checkbox', { name: /Lembrar-me/i }))
    await user.click(screen.getByRole('button', { name: /Cadastrar/i }))
    expect(onSubmit).toHaveBeenCalledWith({
      name: 'Ana Silva',
      user: 'ana@example.com',
      password: 'secret',
      remember: true,
    })
  })

  it('shows error when fields empty', async () => {
    const onSubmit = vi.fn()
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <RegisterForm onSubmit={onSubmit} />
      </MemoryRouter>,
    )
    await user.click(screen.getByRole('button', { name: /Cadastrar/i }))
    expect(
      await screen.findByText(/Preencha nome, e-mail e senha/i),
    ).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('does not show forgot-password link', () => {
    render(
      <MemoryRouter>
        <RegisterForm onSubmit={vi.fn()} />
      </MemoryRouter>,
    )
    expect(screen.queryByRole('link', { name: /Esqueci a senha/i })).toBeNull()
  })
})
