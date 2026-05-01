import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AuthLayout } from './AuthLayout'

describe('AuthLayout', () => {
  it('renders banner and content slots', () => {
    render(
      <AuthLayout
        banner={<div>Banner</div>}
        content={<div>Form</div>}
      />,
    )
    expect(screen.getByText('Banner')).toBeInTheDocument()
    expect(screen.getByText('Form')).toBeInTheDocument()
  })
})
