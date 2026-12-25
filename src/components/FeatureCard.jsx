function FeatureCard({ number, title, description }) {
  return (
    <article className="feature-card">
      <div className="feature-number"><span>{number}</span><span aria-hidden="true">↗</span></div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}

export default FeatureCard
