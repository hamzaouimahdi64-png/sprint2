import SectionTitle from './SectionTitle'

function Project() {
  const points = ['Vite + React', 'JSX & props', 'CSS responsive', 'Livraison GitHub']

  return (
    <section className="project section" id="projet">
      <div className="container project-grid">
        <div>
          <SectionTitle
            kicker="PROJET DU SPRINT 02"
            title="Une landing page en React."
            light
          />
          <ul className="project-list">
            {points.map((point) => (
              <li key={point}><span aria-hidden="true">✓</span>{point}</li>
            ))}
          </ul>
        </div>
        <div className="code-card" aria-label="Exemple de structure React">
          <div className="code-lines">
            <span><b>src/</b></span>
            <span>components/</span>
            <span>App.jsx</span>
            <span>index.css</span>
            <span>main.jsx</span>
          </div>
          <span className="code-badge">Vite + React</span>
        </div>
      </div>
    </section>
  )
}

export default Project
