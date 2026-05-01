import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DividerWithText } from './DividerWithText'

describe('DividerWithText', () => {
  it('renders text', () => {
    render(<DividerWithText>ou</DividerWithText>)
    expect(screen.getByText('ou')).toBeInTheDocument()
  })
})
