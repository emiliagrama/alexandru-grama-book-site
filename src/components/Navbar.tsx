import { useState } from 'react'
import '../styles/Navbar.css'

const navLinks = [
  { label: 'Cartea', href: '#cartea' },
  { label: 'Autorul', href: '#autorul' },
  { label: 'Drafturi', href: '#drafturi' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="navbar">
      <nav className="navbar-inner" aria-label="Navigare principală">

        <a
          href="#acasa"
          className="navbar-logo"
          aria-label="Alexandru Grama — Acasă"
          onClick={() => setIsOpen(false)}
        >
          AG<span>.</span>
        </a>

        <button
          type="button"
          className={`navbar-toggle ${isOpen ? 'is-open' : ''}`}
          aria-label={isOpen ? 'Închide meniul' : 'Deschide meniul'}
          aria-expanded={isOpen}
          aria-controls="navbar-menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span />
          <span />
        </button>

        <div
          id="navbar-menu"
          className={`navbar-links ${isOpen ? 'is-open' : ''}`}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="navbar-link"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}

          <a
            href="#order"
            className="navbar-cta"
            onClick={() => setIsOpen(false)}
          >
            Comandă
          </a>
        </div>

      </nav>
    </header>
  )
}