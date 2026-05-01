import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Checkbox } from './Checkbox'

function Tog() {
  const [c, setC] = useState(false)
  return (
    <Checkbox
      checked={c}
      onChange={() => setC((x) => !x)}
      aria-label="Lembrar"
    />
  )
}

describe('Checkbox', () => {
  it('toggles', async () => {
    const user = userEvent.setup()
    render(<Tog />)
    const cb = screen.getByRole('checkbox', { name: 'Lembrar' })
    expect(cb).not.toBeChecked()
    await user.click(cb)
    expect(cb).toBeChecked()
  })
})
