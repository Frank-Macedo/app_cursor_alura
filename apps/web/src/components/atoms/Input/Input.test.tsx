import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Input } from './Input'

function UserInput() {
  const [v, setV] = useState('')
  return (
    <Input value={v} onChange={(e) => setV(e.target.value)} aria-label="User" />
  )
}

describe('Input', () => {
  it('accepts text input', async () => {
    const user = userEvent.setup()
    render(<UserInput />)
    const el = screen.getByLabelText('User')
    await user.type(el, 'hello')
    expect(el).toHaveValue('hello')
  })

  it('supports password type', () => {
    render(
      <Input type="password" value="secret" onChange={vi.fn()} aria-label="Senha" />,
    )
    const pwd = screen.getByLabelText('Senha') as HTMLInputElement
    expect(pwd).toHaveAttribute('type', 'password')
  })
})
