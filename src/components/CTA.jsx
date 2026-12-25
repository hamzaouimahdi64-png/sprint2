function CTA({ title, text, email }) {
  return (
    <section className="cta-section section" id="contact">
      <div className="container">
        <div className="cta-card">
          <p className="cta-kicker">FORMATION WEB · NAJM</p>
          <h2>{title}</h2>
          <p>{text}</p>
          <a className="button button-dark" href={`mailto:${email}`}>Rejoindre la formation</a>
        </div>
      </div>
    </section>
  )
}

export default CTA
