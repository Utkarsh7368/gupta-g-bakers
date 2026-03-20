import useScrollReveal from '../hooks/useScrollReveal'

export default function About() {
  const imgRef = useScrollReveal()
  const contentRef = useScrollReveal()

  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about-grid">
          <div className="about-images scroll-reveal" ref={imgRef}>
            <div className="about-img-main">
              <img src="/images/hero-banner.png" alt="Inside our bakery" loading="lazy" />
            </div>
            <div className="about-img-float">
              <img src="/images/cakes.png" alt="Our specialty cake" loading="lazy" />
            </div>
            <div className="about-experience-badge">
              <span className="exp-number">100%</span>
              <span className="exp-text">Fresh &amp; Pure</span>
            </div>
          </div>
          <div className="about-content scroll-reveal" ref={contentRef}>
            <span className="section-tag">Our Story</span>
            <h2 className="section-title">
              Crafting Delicious<br /><span className="accent">Memories</span> Since Day One
            </h2>
            <p className="about-text">
              At <strong>GUPTA.G BAKERS (गुप्ता जी बेकर्स)</strong>, we believe every bite should tell a story of quality, tradition, and love. Nestled in the heart of Dibiyapur, we bring you the freshest baked goods made from carefully selected ingredients.
            </p>
            <p className="about-text">
              From our signature cakes to artisan breads, each product is crafted with passion and precision — offering an unforgettable experience that keeps our customers coming back for more.
            </p>
            <div className="about-features">
              {[
                { icon: 'fa-wheat-awn', title: 'Premium Quality', desc: 'Only the finest ingredients' },
                { icon: 'fa-heart', title: 'Made with Love', desc: 'Traditional family recipes' },
                { icon: 'fa-hand-holding-heart', title: 'Community Trust', desc: 'Loved by Dibiyapur' },
              ].map((f, i) => (
                <div className="about-feature" key={i}>
                  <div className="feature-icon-sm"><i className={`fa-solid ${f.icon}`}></i></div>
                  <div>
                    <h4>{f.title}</h4>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
