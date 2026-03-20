import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)

      const sections = document.querySelectorAll('section[id]')
      let current = 'home'
      sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 120) {
          current = section.id
        }
      })
      setActiveSection(current)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = (e, id) => {
    e.preventDefault()
    setMobileOpen(false)
    document.body.style.overflow = ''
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const toggleMobile = () => {
    setMobileOpen(prev => {
      document.body.style.overflow = !prev ? 'hidden' : ''
      return !prev
    })
  }

  const links = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'products', label: 'Products' },
    { id: 'why-us', label: 'Why Us' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'contact', label: 'Contact' },
  ]

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
      <div className="nav-container">
        <a href="#" className="nav-logo" onClick={e => handleLinkClick(e, 'home')}>
          <span className="logo-icon">🍞</span>
          <div className="logo-text">
            <span className="logo-main">GUPTA.G BAKERS</span>
            <span className="logo-sub">गुप्ता जी बेकर्स</span>
          </div>
        </a>
        <ul className={`nav-links${mobileOpen ? ' open' : ''}`}>
          {links.map(link => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`nav-link${activeSection === link.id ? ' active' : ''}`}
                onClick={e => handleLinkClick(e, link.id)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          className={`nav-toggle${mobileOpen ? ' active' : ''}`}
          onClick={toggleMobile}
          aria-label="Toggle navigation menu"
        >
          <span className="hamburger"></span>
        </button>
      </div>
    </nav>
  )
}
