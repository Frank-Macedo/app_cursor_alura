import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SocialIcon } from './SocialIcon'

describe('SocialIcon', () => {
  it('renders github and gmail assets as images', () => {
    const { container, rerender } = render(
      <SocialIcon provider="github" className="x" />,
    )
    const img = container.querySelector('img')
    expect(img).toBeTruthy()
    expect(img).toHaveAttribute('src')
    expect(img).toHaveClass('x')
    rerender(<SocialIcon provider="gmail" />)
    expect(container.querySelector('img')).toHaveAttribute('src')
  })
})
