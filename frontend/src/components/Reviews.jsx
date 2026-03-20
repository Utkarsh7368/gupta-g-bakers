import { useState, useEffect, useRef, useCallback } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'

const reviews = [
  {
    stars: 5,
    text: '"The best bakery in Dibiyapur! Their chocolate cake is absolutely heavenly. My family orders from here for every celebration. Highly recommended!"',
    initials: 'RK',
    name: 'Rajesh Kumar',
    role: 'Regular Customer',
  },
  {
    stars: 5,
    text: '"Fresh bread every morning and the pastries are to die for! The prices are so reasonable for such premium quality. Open 24/7 is such a blessing!"',
    initials: 'PS',
    name: 'Priya Sharma',
    role: 'Food Enthusiast',
  },
  {
    stars: 4.5,
    text: '"Ordered a custom birthday cake for my daughter and it was absolutely stunning! The design and taste both were perfect. Thank you, Gupta G Bakers!"',
    initials: 'AG',
    name: 'Amit Gupta',
    role: 'Loyal Customer',
  },
  {
    stars: 5,
    text: '"The cookies and biscuits from Gupta G Bakers are my go-to gifts. Everyone loves them! The packaging is premium too. 5 stars all the way!"',
    initials: 'SM',
    name: 'Sunita Mishra',
    role: 'Gift Lover',
  },
  {
    stars: 5,
    text: '"We order bread and cakes for our restaurant from Gupta G Bakers. The consistency and quality is unmatched. Truly the best wholesale bakery partner!"',
    initials: 'VT',
    name: 'Vikram Tiwari',
    role: 'Restaurant Owner',
  },
]

function Stars({ count }) {
  const full = Math.floor(count)
  const half = count % 1 >= 0.5
  return (
    <div className="review-stars">
      {Array.from({ length: full }, (_, i) => (
        <i key={i} className="fa-solid fa-star"></i>
      ))}
      {half && <i className="fa-solid fa-star-half-stroke"></i>}
    </div>
  )
}

export default function Reviews() {
  const headerRef = useScrollReveal()
  const trackRef = useRef(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [cardsPerView, setCardsPerView] = useState(3)
  const autoPlayRef = useRef(null)

  const updateCardsPerView = useCallback(() => {
    if (window.innerWidth <= 768) return 1
    if (window.innerWidth <= 1024) return 2
    return 3
  }, [])

  useEffect(() => {
    const handleResize = () => {
      const perView = updateCardsPerView()
      setCardsPerView(perView)
      setCurrentIndex(prev => Math.min(prev, Math.max(0, reviews.length - perView)))
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [updateCardsPerView])

  const totalSlides = Math.max(1, reviews.length - cardsPerView + 1)

  const goToSlide = useCallback((index) => {
    setCurrentIndex(Math.max(0, Math.min(index, totalSlides - 1)))
  }, [totalSlides])

  const nextSlide = useCallback(() => {
    setCurrentIndex(prev => (prev >= totalSlides - 1 ? 0 : prev + 1))
  }, [totalSlides])

  const prevSlide = useCallback(() => {
    setCurrentIndex(prev => (prev <= 0 ? totalSlides - 1 : prev - 1))
  }, [totalSlides])

  // Auto-play
  useEffect(() => {
    autoPlayRef.current = setInterval(nextSlide, 4500)
    return () => clearInterval(autoPlayRef.current)
  }, [nextSlide])

  const resetAutoPlay = () => {
    clearInterval(autoPlayRef.current)
    autoPlayRef.current = setInterval(nextSlide, 4500)
  }

  // Calculate translation
  useEffect(() => {
    if (!trackRef.current) return
    const card = trackRef.current.querySelector('.review-card')
    if (!card) return
    const gap = 24
    const cardWidth = card.offsetWidth + gap
    trackRef.current.style.transform = `translateX(-${currentIndex * cardWidth}px)`
  }, [currentIndex, cardsPerView])

  // Touch/swipe
  const touchStart = useRef(0)
  const handleTouchStart = (e) => { touchStart.current = e.changedTouches[0].screenX }
  const handleTouchEnd = (e) => {
    const diff = touchStart.current - e.changedTouches[0].screenX
    if (Math.abs(diff) > 50) {
      diff > 0 ? nextSlide() : prevSlide()
      resetAutoPlay()
    }
  }

  return (
    <section id="reviews" className="section reviews">
      <div className="container">
        <div className="section-header scroll-reveal" ref={headerRef}>
          <span className="section-tag">Testimonials</span>
          <h2 className="section-title">What Our Customers <span className="accent">Say</span></h2>
          <p className="section-desc">Real stories from our valued customers</p>
        </div>
        <div className="reviews-carousel">
          <div
            className="reviews-track"
            ref={trackRef}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {reviews.map((r, i) => (
              <div className="review-card" key={i}>
                <Stars count={r.stars} />
                <p className="review-text">{r.text}</p>
                <div className="review-author">
                  <div className="author-avatar">{r.initials}</div>
                  <div>
                    <h4>{r.name}</h4>
                    <span>{r.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="carousel-controls">
            <button className="carousel-btn prev" onClick={() => { prevSlide(); resetAutoPlay() }} aria-label="Previous review">
              <i className="fa-solid fa-chevron-left"></i>
            </button>
            <div className="carousel-dots">
              {Array.from({ length: totalSlides }, (_, i) => (
                <button
                  key={i}
                  className={`carousel-dot${i === currentIndex ? ' active' : ''}`}
                  onClick={() => { goToSlide(i); resetAutoPlay() }}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
            <button className="carousel-btn next" onClick={() => { nextSlide(); resetAutoPlay() }} aria-label="Next review">
              <i className="fa-solid fa-chevron-right"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
