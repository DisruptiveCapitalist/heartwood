// The Algebra Companion's screens are laid out differently from the rest and
// carry the wordmark as a button rather than a link. Same rule as Wordmark:
// no catalog, no control — just the words.

export default function WordmarkButton({ onCatalog }) {
  const style = {
    fontFamily: 'var(--sans)', fontSize: 11, fontWeight: 700, letterSpacing: '.22em',
    color: 'var(--accent)', background: 'none', border: 0, padding: 0
  }
  if (!onCatalog) return <span style={style}>HEARTWOOD UNIVERSITY</span>
  return (
    <button onClick={onCatalog} className="hw-link" style={{ ...style, cursor: 'pointer' }}>
      HEARTWOOD UNIVERSITY
    </button>
  )
}
