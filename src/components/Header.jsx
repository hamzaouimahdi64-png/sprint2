function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#" aria-label="NAJM, retour en haut">
          <span className="brand-mark">NAJ</span>
          <span className="brand-name">NAJM <b>/ Sprint Hub</b></span>
        </a>
        <nav className="main-nav" aria-label="Navigation principale">
          <a href="#programme">Programme</a>
          <a href="#projet">Projet</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="button button-dark header-button" href="#contact">Rejoindre</a>
      </div>
    </header>
  )
}

export default Header
