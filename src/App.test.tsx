import { describe, expect, it } from 'vitest'

import { App } from '@/App'
import { render, screen } from '@/test/render'

describe('App', () => {
  it('renders the dashboard shell', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: 'FleetPulse', level: 2 })).toBeInTheDocument()
    expect(screen.getByText('Real-time fleet tracking dashboard')).toBeInTheDocument()
  })

  it('exposes a color mode toggle', () => {
    render(<App />)

    expect(screen.getByRole('button', { name: /mode$/i })).toBeInTheDocument()
  })
})
