import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { LoginPage } from './LoginPage'

describe('LoginPage', () => {
  const originalFetch = globalThis.fetch
  const log = vi.spyOn(console, 'log').mockImplementation(() => {})

  beforeEach(() => {
    log.mockClear()
  })

  afterEach(() => {
    globalThis.fetch = originalFetch
    log.mockReset()
  })

  it('logs on successful login', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      text: () => Promise.resolve(''),
      json: () => Promise.resolve({ token: 't', user: { username: 'a' } }),
    } as Response)

    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/login']}>
        <LoginPage />
      </MemoryRouter>,
    )
    await user.type(screen.getByLabelText('E-mail'), 'a@a.com')
    await user.type(screen.getByLabelText('Senha'), 'x')
    await user.click(screen.getByRole('button', { name: /Entrar na plataforma/i }))

    await waitFor(() => {
      expect(log).toHaveBeenCalled()
    })
  })

  it('shows message on 401 from API', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 401,
      statusText: 'Unauthorized',
      text: () => Promise.resolve('Unauthorized'),
    } as Response)

    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/login']}>
        <LoginPage />
      </MemoryRouter>,
    )
    await user.type(screen.getByLabelText('E-mail'), 'a@a.com')
    await user.type(screen.getByLabelText('Senha'), 'x')
    await user.click(screen.getByRole('button', { name: /Entrar na plataforma/i }))

    expect(await screen.findByRole('alert')).toBeInTheDocument()
  })
})
