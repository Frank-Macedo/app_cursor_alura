import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AuthBanner } from './AuthBanner'

describe('AuthBanner', () => {
  it('uses alt and src on image', () => {
    render(<AuthBanner src="/x.png" alt="Banner" />)
    const img = screen.getByRole('img', { name: 'Banner' })
    expect(img).toHaveAttribute('src', '/x.png')
  })
})
