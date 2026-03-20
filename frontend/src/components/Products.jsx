import useScrollReveal from '../hooks/useScrollReveal'

const products = [
  {
    id: 'product-cakes',
    name: 'Cakes',
    img: '/images/cakes.png',
    badge: 'Bestseller',
    desc: 'From classic vanilla to rich chocolate — our cakes are the centerpiece of every celebration.',
    tag: 'Custom Orders Available',
  },
  {
    id: 'product-pastries',
    name: 'Pastries',
    img: '/images/pastries.png',
    badge: 'Fresh Daily',
    desc: 'Flaky croissants, delicate éclairs, and buttery puff pastries baked to golden perfection.',
    tag: 'Morning Specials',
  },
  {
    id: 'product-cookies',
    name: 'Cookies',
    img: '/images/cookies.png',
    badge: 'Popular',
    desc: 'Crunchy, chewy, and irresistibly delicious — our cookies are impossible to eat just one.',
    tag: 'Gift Boxes Available',
  },
  {
    id: 'product-bread',
    name: 'Bread',
    img: '/images/bread.png',
    badge: 'Organic',
    desc: 'From soft sandwich loaves to crusty artisan sourdough — fresh out of the oven, every day.',
    tag: 'Daily Fresh Batches',
  },
  {
    id: 'product-patties',
    name: 'Patties',
    img: '/images/patties.png',
    badge: 'Hot Item',
    desc: 'Flaky and golden crust filled with spicy aloo or paneer — the perfect savory snack.',
    tag: 'Freshly Baked',
  },
  {
    id: 'product-rusk',
    name: 'Rusk & Toast',
    img: '/images/rusk.png',
    badge: 'Tea Time',
    desc: 'Crispy, twice-baked rusks and toasts, traditionally flavored with cardamom or fennel.',
    tag: 'Perfect With Chai',
  },
  {
    id: 'product-nankhatai',
    name: 'Nankhatai',
    img: '/images/nankhatai.png',
    badge: 'Traditional',
    desc: 'Authentic Indian shortbread cookies that melt in your mouth, topped with nuts.',
    tag: 'Festive Special',
  },
  {
    id: 'product-cream-rolls',
    name: 'Cream Rolls',
    img: '/images/cream-rolls.png',
    badge: 'Sweet',
    desc: 'Crispy puff pastry horns filled with light, sweet vanilla cream.',
    tag: 'Childhood Favorite',
  },
]

export default function Products() {
  const headerRef = useScrollReveal()

  return (
    <section id="products" className="section products">
      <div className="container">
        <div className="section-header scroll-reveal" ref={headerRef}>
          <span className="section-tag">Our Specialties</span>
          <h2 className="section-title">Deliciously Crafted <span className="accent">Products</span></h2>
          <p className="section-desc">Every item is baked fresh daily with love and the finest ingredients</p>
        </div>
        <div className="products-grid">
          {products.map(p => (
            <ProductCard key={p.id} {...p} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProductCard({ id, name, img, badge, desc, tag }) {
  const ref = useScrollReveal()
  return (
    <div className="product-card scroll-reveal" id={id} ref={ref}>
      <div className="product-img-wrap">
        <img src={img} alt={name} loading="lazy" />
        <div className="product-overlay">
          <span className="product-badge">{badge}</span>
        </div>
      </div>
      <div className="product-info">
        <h3>{name}</h3>
        <p>{desc}</p>
        <span className="product-tag">{tag}</span>
      </div>
    </div>
  )
}
