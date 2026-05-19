import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { RegisterPage } from './RegisterPage'

describe('RegisterPage', () => {
  const originalFetch = globalThis.fetch
  const log = vi.spyOn(console, 'log').mockImplementation(() => {})

  beforeEach(() => {
    log.mockClear()
  })

  afterEach(() => {
    globalThis.fetch = originalFetch
    log.mockReset()
  })

  it('logs on successful register', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      text: () => Promise.resolve(''),
      json: () => Promise.resolve({ token: 't', user: { username: 'a@a.com' } }),
    } as Response)

    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/register']}>
        <RegisterPage />
      </MemoryRouter>,
    )
    await user.type(screen.getByLabelText('Nome'), 'Ana')
    await user.type(screen.getByLabelText('E-mail'), 'a@a.com')
    await user.type(screen.getByLabelText('Senha'), 'x')
    await user.click(screen.getByRole('button', { name: /Cadastrar/i }))

    await waitFor(() => {
      expect(log).toHaveBeenCalled()
    })
  })

  it('shows message when API fails', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 401,
      statusText: 'Unauthorized',
      text: () => Promise.resolve('Unauthorized'),
    } as Response)

    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/register']}>
        <RegisterPage />
      </MemoryRouter>,
    )
    await user.type(screen.getByLabelText('Nome'), 'Ana')
    await user.type(screen.getByLabelText('E-mail'), 'a@a.com')
    await user.type(screen.getByLabelText('Senha'), 'x')
    await user.click(screen.getByRole('button', { name: /Cadastrar/i }))

    expect(await screen.findByRole('alert')).toBeInTheDocument()
  })
})
