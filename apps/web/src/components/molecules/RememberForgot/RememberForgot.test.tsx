import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { RememberForgot } from './RememberForgot'

function Wr() {
  const [r, setR] = useState(false)
  return <RememberForgot remember={r} onRememberChange={setR} />
}

describe('RememberForgot', () => {
  it('toggles remember and shows link', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <Wr />
      </MemoryRouter>,
    )
    const cb = screen.getByRole('checkbox', { name: /Lembrar-me/i })
    expect(cb).not.toBeChecked()
    await user.click(cb)
    expect(cb).toBeChecked()
    const link = screen.getByRole('link', { name: /esqueci a senha/i })
    expect(link).toHaveAttribute('href', '/forgot')
  })
})
