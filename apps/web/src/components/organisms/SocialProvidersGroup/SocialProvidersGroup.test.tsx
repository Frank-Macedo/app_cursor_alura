import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SocialProvidersGroup } from './SocialProvidersGroup'

describe('SocialProvidersGroup', () => {
  it('renders provider buttons', () => {
    render(
      <SocialProvidersGroup
        providers={[
          { id: '1', provider: 'github', label: 'GitHub' },
          { id: '2', provider: 'gmail', label: 'Gmail', hideLabel: true },
        ]}
      />,
    )
    expect(screen.getByText('ou entre com')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'GitHub' })).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /Entrar com Gmail/i }),
    ).toBeInTheDocument()
  })
})
