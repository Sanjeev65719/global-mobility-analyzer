import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from '../src/App'

describe('App', () => {
  it('renders the review overview and app navigation', async () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )
    expect(await screen.findByRole('heading', { name: 'Review overview' })).toBeInTheDocument()
    expect(screen.getByRole('complementary', { name: 'Workspace navigation' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Components' })).toBeInTheDocument()
  })

  it('opens the component gallery from workspace navigation', async () => {
    render(
      <MemoryRouter initialEntries={['/components']}>
        <App />
      </MemoryRouter>,
    )
    expect(await screen.findByRole('heading', { name: 'Component gallery' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Controls' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Evidence' })).toBeInTheDocument()
  })
})
