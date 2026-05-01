import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Heading } from './Heading'

describe('Heading', () => {
  it('renders h1 and h2', () => {
    const { rerender } = render(<Heading level={1}>A</Heading>)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('A')
    rerender(<Heading level={2}>B</Heading>)
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('B')
  })
})
