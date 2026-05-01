import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SocialProviderButton } from './SocialProviderButton'

describe('SocialProviderButton', () => {
  it('calls onClick', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <SocialProviderButton provider="github" label="GitHub" onClick={onClick} />,
    )
    await user.click(screen.getByRole('button', { name: 'GitHub' }))
    expect(onClick).toHaveBeenCalled()
  })
})
