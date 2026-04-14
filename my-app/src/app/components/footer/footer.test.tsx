import { render, screen } from '@testing-library/react'
import Footer from './footer'

describe('Footer', () => {
  it('renders with content', () => {
    render(<Footer />)

    const footer = screen.getByRole('contentinfo')

    expect(footer).toBeInTheDocument()
    expect(footer).not.toBeEmptyDOMElement()
  })
})
