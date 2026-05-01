import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Logo } from './Logo'

describe('Logo', () => {
  it('exposes code connect branding', () => {
    render(<Logo alt="Code Connect" />)
    const img = screen.getByRole('img', { name: 'Code Connect' })
    expect(img).toHaveAttribute('src')
  })
})
