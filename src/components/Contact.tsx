const Contact = () => {
  return (
    <section id="contact" className="section">
      <p className="section-label">Get in touch</p>
      <h2>Contact</h2>

      <p>Feel free to reach out — I'd love to connect!</p>

      <div className="contact-links">
        <a href="mailto:davemarcoso@gmail.com" className="contact-link">
          <span className="contact-icon">✉</span>
          davemarcoso@gmail.com
        </a>
        <a
          href="https://www.linkedin.com/in/allan-dave-marcoso-603137376/"
          target="_blank"
          rel="noreferrer"
          className="contact-link"
        >
          <span className="contact-icon">💼</span>
          linkedin.com/in/allandavemarcoso
        </a>
        <a
          href="https://github.com/Astriaaa"
          target="_blank"
          rel="noreferrer"
          className="contact-link"
        >
          <span className="contact-icon">🐙</span>
          github.com/Astriaaa
        </a>
      </div>
    </section>
  )
}

export default Contact