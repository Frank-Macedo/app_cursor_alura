import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Text } from './Text'

describe('Text', () => {
  it('renders paragraph', () => {
    render(<Text>Body</Text>)
    expect(screen.getByText('Body')).toBeInTheDocument()
  })
})
