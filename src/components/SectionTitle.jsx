function SectionTitle({ kicker, title, text, light = false }) {
  return (
    <div className={`section-title${light ? ' section-title-light' : ''}`}>
      <p className="section-kicker">{kicker}</p>
      <h2>{title}</h2>
      {text && <p className="section-text">{text}</p>}
    </div>
  )
}

export default SectionTitle
