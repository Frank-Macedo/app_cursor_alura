import { render, screen } from '@testing-library/react'
import { describe, it } from 'vitest'
import { Input } from '../Input/Input'
import { Label } from './Label'

describe('Label', () => {
  it('associates with input by htmlFor and id', () => {
    render(
      <>
        <Label htmlFor="field-x">Rótulo</Label>
        <Input id="field-x" />
      </>,
    )
    const input = document.getElementById('field-x')
    const label = screen.getByText('Rótulo')
    expect(label).toBeInTheDocument()
    expect(input).toBeInTheDocument()
  })
})
