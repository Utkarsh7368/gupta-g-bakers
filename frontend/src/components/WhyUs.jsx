import useScrollReveal from '../hooks/useScrollReveal'

const features = [
  { id: 'feature-fresh', icon: 'fa-seedling', title: 'Fresh Ingredients', desc: 'We source only the freshest, highest-quality ingredients for every batch we bake.' },
  { id: 'feature-affordable', icon: 'fa-indian-rupee-sign', title: 'Affordable Prices', desc: 'Premium quality at prices that won\'t break the bank. Luxury baking for everyone.' },
  { id: 'feature-247', icon: 'fa-clock', title: '24/7 Availability', desc: 'Craving something sweet at midnight? We\'re always open to serve you fresh baked goods.' },
  { id: 'feature-trusted', icon: 'fa-award', title: 'Trusted by Locals', desc: 'The most loved bakery in Dibiyapur — chosen by families and businesses alike.' },
]

export default function WhyUs() {
  const headerRef = useScrollReveal()

  return (
    <section id="why-us" className="section why-us">
      <div className="container">
        <div className="section-header scroll-reveal" ref={headerRef}>
          <span className="section-tag">Why Choose Us</span>
          <h2 className="section-title">The <span className="accent">GUPTA.G</span> Difference</h2>
          <p className="section-desc">What makes us the most trusted bakery in Dibiyapur</p>
        </div>
        <div className="features-grid">
          {features.map(f => (
            <FeatureCard key={f.id} {...f} />
          ))}
        </div>
      </div>
    </section>
  )
}

function FeatureCard({ id, icon, title, desc }) {
  const ref = useScrollReveal()
  return (
    <div className="feature-card scroll-reveal" id={id} ref={ref}>
      <div className="feature-icon">
        <i className={`fa-solid ${icon}`}></i>
      </div>
      <h3>{title}</h3>
      <p>{desc}</p>
      <div className="feature-glow"></div>
    </div>
  )
}
