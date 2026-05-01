import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TextLink } from './TextLink'

describe('TextLink', () => {
  it('uses href for external anchor', () => {
    render(
      <TextLink href="https://example.com" target="_blank" rel="noreferrer">
        Link
      </TextLink>,
    )
    const a = screen.getByRole('link', { name: 'Link' })
    expect(a).toHaveAttribute('href', 'https://example.com')
  })
})
