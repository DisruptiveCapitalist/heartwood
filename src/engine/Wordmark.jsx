// "HEARTWOOD UNIVERSITY", top left of every screen.
//
// In the university it is the way back to the catalog. In a standalone class
// there is no catalog to go back to, so it is the same words as plain text —
// the class still comes from Heartwood, and saying so is not a dead link.
//
// One component because four screens used to carry four copies of this markup,
// and a link that goes nowhere is exactly the kind of thing that survives in
// the copy nobody re-reads.

export default function Wordmark({ onCatalog }) {
  const style = {
    fontFamily: 'var(--sans)', fontSize: 11, fontWeight: 700,
    letterSpacing: '.22em', color: 'var(--accent)', textDecoration: 'none'
  }
  if (!onCatalog) return <span style={style}>HEARTWOOD UNIVERSITY</span>
  return (
    <a href="#/" onClick={(e) => { e.preventDefault(); onCatalog() }} style={style}>
      HEARTWOOD UNIVERSITY
    </a>
  )
}
