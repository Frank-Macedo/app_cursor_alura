import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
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

  it('renders a main landmark for the content', () => {
    render(
      <AuthLayout
        banner={<div>Banner</div>}
        content={<div>Form</div>}
      />,
    )
    expect(screen.getByRole('main')).toBeInTheDocument()
  })

  it('has no axe violations', async () => {
    const { container } = render(
      <AuthLayout
        banner={<div>Banner</div>}
        content={<div>Form</div>}
      />,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
