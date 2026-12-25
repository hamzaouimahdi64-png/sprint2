const year = new Date().getFullYear()

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="brand footer-brand" href="#" aria-label="NAJM, retour en haut">
          <span className="brand-mark">NAJ</span>
          <span className="brand-name">NAJM</span>
        </a>
        <p>© {year} NAJM — Formation web G1 &amp; G2</p>
        <nav aria-label="Navigation secondaire">
          <a href="#programme">Programme</a>
          <a href="#projet">Projet</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </footer>
  )
}

export default Footer
