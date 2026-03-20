import useScrollReveal from '../hooks/useScrollReveal'

export default function Contact() {
  const headerRef = useScrollReveal()
  const infoRef = useScrollReveal()
  const mapRef = useScrollReveal()

  const contactCards = [
    {
      icon: 'fa-solid fa-location-dot',
      title: 'Our Address',
      content: <>Dibiyapur Phaphund Road,<br />Indra Nagar, Dibiyapur,<br />Uttar Pradesh</>,
    },
    {
      icon: 'fa-solid fa-phone',
      title: 'Call Us',
      content: <a href="tel:+919548384671">+91 95483 84671</a>,
    },
    {
      icon: 'fa-solid fa-clock',
      title: 'Working Hours',
      content: <>Open 24 Hours<br />Every Day, All Year</>,
    },
    {
      icon: 'fa-brands fa-whatsapp',
      title: 'WhatsApp',
      content: <a href="https://wa.me/919548384671" target="_blank" rel="noopener noreferrer">Send a Message</a>,
    },
  ]

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section-header scroll-reveal" ref={headerRef}>
          <span className="section-tag">Get in Touch</span>
          <h2 className="section-title">Visit Our <span className="accent">Bakery</span></h2>
          <p className="section-desc">We'd love to see you! Come taste the freshness</p>
        </div>
        <div className="contact-grid">
          <div className="contact-info scroll-reveal" ref={infoRef}>
            {contactCards.map((c, i) => (
              <div className="contact-card" key={i}>
                <div className="contact-icon"><i className={c.icon}></i></div>
                <div>
                  <h4>{c.title}</h4>
                  <p>{c.content}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="contact-map scroll-reveal" ref={mapRef}>
            <div className="map-wrapper">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14260.927591632765!2d79.946!3d26.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399be6b456b265ed%3A0xa5bc4a92dcbfc5f6!2sDibiyapur!5e0!3m2!1sen!2sin!4v1709901234567!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Gupta G Bakers Location Map"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
