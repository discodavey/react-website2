import { render, screen } from '@testing-library/react'
import Home from './page'

describe('Home', () => {
  it('renders an h1 with content', () => {
    render(<Home />)

    const heading = screen.getByRole('heading', { level: 1 })

    expect(heading).toBeInTheDocument()
    expect(heading).not.toBeEmptyDOMElement()
  })
})
