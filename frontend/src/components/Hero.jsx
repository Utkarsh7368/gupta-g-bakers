import { useEffect, useRef } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import useCountUp from '../hooks/useCountUp'

export default function Hero() {
  const parallaxRef = useRef(null)

  useEffect(() => {
    const handleParallax = () => {
      if (window.innerWidth < 768 || !parallaxRef.current) return
      const scrolled = window.scrollY
      const heroHeight = parallaxRef.current.parentElement.offsetHeight
      if (scrolled <= heroHeight) {
        parallaxRef.current.style.transform = `translateY(${scrolled * 0.35}px)`
      }
    }
    window.addEventListener('scroll', handleParallax, { passive: true })
    return () => window.removeEventListener('scroll', handleParallax)
  }, [])

  // Hero entrance animation
  useEffect(() => {
    const timer = setTimeout(() => {
      document.querySelectorAll('.anim-fade-up, .anim-fade-down').forEach(el => {
        el.classList.add('visible')
      })
    }, 300)
    return () => clearTimeout(timer)
  }, [])

  const handleClick = (e, id) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const statsRef = useRef(null)
  const count500 = useCountUp(500, 2000, statsRef)
  const count50 = useCountUp(50, 2000, statsRef)
  const count24 = useCountUp(24, 2000, statsRef)

  return (
    <section id="home" className="hero">
      <div className="hero-parallax" ref={parallaxRef}>
        <img src="/images/hero-banner.png" alt="Bakery Display" className="hero-bg" />
      </div>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-badge anim-fade-down">✦ Est. with Love &amp; Tradition ✦</div>
        <h1 className="hero-title anim-fade-up">
          <span className="hero-title-line">Freshly Baked</span>
          <span className="hero-title-accent">Happiness,</span>
          <span className="hero-title-line">Every Day</span>
        </h1>
        <p className="hero-subtitle anim-fade-up delay-1">
          Handcrafted breads, cakes, and pastries made with the finest ingredients — delivering warmth and joy to Dibiyapur since day one.
        </p>
        <div className="hero-cta anim-fade-up delay-2">
          <a href="#products" className="btn btn-primary" onClick={e => handleClick(e, 'products')}>
            <span>Explore Menu</span>
            <i className="fa-solid fa-arrow-right"></i>
          </a>
          <a href="#contact" className="btn btn-outline" onClick={e => handleClick(e, 'contact')}>
            <span>Visit Us</span>
            <i className="fa-solid fa-location-dot"></i>
          </a>
        </div>
        <div className="hero-stats anim-fade-up delay-3" ref={statsRef}>
          <div className="stat-item">
            <span className="stat-number">{count500}</span><span className="stat-suffix">+</span>
            <span className="stat-label">Happy Customers</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">{count50}</span><span className="stat-suffix">+</span>
            <span className="stat-label">Products</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">{count24}</span><span className="stat-suffix">/7</span>
            <span className="stat-label">Open Always</span>
          </div>
        </div>
      </div>
      <div className="hero-scroll-indicator">
        <span>Scroll Down</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  )
}
