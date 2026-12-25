function Hero() {
  const stats = [['7', 'sprints'], ['5', 'jours / sprint'], ['2', 'groupes']]

  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">FORMATION WEB · 2026–2027</p>
          <h1>Une semaine.<br />Un sprint. Un projet.</h1>
          <p className="hero-text">
            Apprendre à créer des interfaces modernes, rapides et accessibles
            avec React, une semaine à la fois.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#programme">Découvrir le programme</a>
            <a className="button button-light" href="#projet">Voir le projet React</a>
          </div>
        </div>
        <aside className="stats-card" aria-label="Statistiques de la formation">
          <span className="stats-kicker">FORMATION EN CHIFFRES</span>
          <span className="stats-arrow" aria-hidden="true">↗</span>
          <div className="stats-grid">
            {stats.map(([value, label]) => (
              <div className="stat" key={label}><strong>{value}</strong><span>{label}</span></div>
            ))}
          </div>
          <p className="stats-caption">React · Web moderne · Autonomie</p>
        </aside>
      </div>
    </section>
  )
}

export default Hero
