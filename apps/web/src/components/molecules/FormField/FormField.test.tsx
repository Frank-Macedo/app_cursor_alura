import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { FormField } from './FormField'

describe('FormField', () => {
  it('associates label to input with htmlFor and id', () => {
    render(
      <FormField
        id="x-user"
        label="E-mail"
        inputProps={{ placeholder: 'a@a.com' }}
      />,
    )
    const input = document.getElementById('x-user') as HTMLInputElement
    expect(input).toBeInTheDocument()
    const label = screen.getByText('E-mail', { selector: 'label' })
    expect(label).toHaveAttribute('for', 'x-user')
  })
})
