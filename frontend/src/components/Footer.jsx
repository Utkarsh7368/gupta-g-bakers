export default function Footer() {
  const handleClick = (e, id) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" className="nav-logo" onClick={e => handleClick(e, 'home')}>
              <span className="logo-icon">🍞</span>
              <div className="logo-text">
                <span className="logo-main">GUPTA.G BAKERS</span>
                <span className="logo-sub">गुप्ता जी बेकर्स</span>
              </div>
            </a>
            <p>Bringing freshly baked happiness to Dibiyapur, every single day. Quality, tradition, and love in every bite.</p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              {['home', 'about', 'products', 'contact'].map(id => (
                <li key={id}>
                  <a href={`#${id}`} onClick={e => handleClick(e, id)}>
                    {id === 'home' ? 'Home' : id === 'about' ? 'About Us' : id === 'products' ? 'Our Products' : 'Contact'}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-hours">
            <h4>Hours</h4>
            <ul>
              <li>Monday - Sunday</li>
              <li><strong>Open 24 Hours</strong></li>
              <li>Including Holidays</li>
            </ul>
          </div>
          <div className="footer-social">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a href="#" className="social-icon" aria-label="Facebook"><i className="fa-brands fa-facebook-f"></i></a>
              <a href="#" className="social-icon" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
              <a href="https://wa.me/919548384671" className="social-icon" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-whatsapp"></i></a>
              <a href="#" className="social-icon" aria-label="YouTube"><i className="fa-brands fa-youtube"></i></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 GUPTA.G BAKERS (गुप्ता जी बेकर्स). All Rights Reserved.</p>
          <p>Made with <i className="fa-solid fa-heart" style={{ color: '#c7956d' }}></i> in Dibiyapur</p>
        </div>
      </div>
    </footer>
  )
}
