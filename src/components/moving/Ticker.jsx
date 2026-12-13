import useMedia from '../../hooks/useMedia'

/**
 * Vertical "insights" wall: columns of cards drifting up and down at
 * different speeds (CSS animation, paused on hover). One column on phones.
 * Reduced motion: the columns sit still and show each card once.
 */
export default function Ticker({ items, label }) {
  const narrow = useMedia('(max-width: 799px)')
  const n = narrow ? 1 : 3
  const cols = Array.from({ length: n }, (_, c) => items.filter((_, i) => i % n === c))

  const card = (it, key) => (
    <article className="tk-card" key={key}>
      <span className="tk-kind">{it.kind}</span>
      <h3>{it.title}</h3>
      <p>{it.body}</p>
    </article>
  )

  return (
    <div className="ticker" role="group" aria-label={label}>
      {cols.map((col, c) => (
        <div className={`tk-col${c % 2 ? ' down' : ''}`} key={c} style={{ '--dur': `${34 + c * 9}s` }}>
          <div className="tk-inner">
            {col.map((it) => card(it, it.title))}
            <div className="tk-dup" aria-hidden="true">
              {col.map((it) => card(it, 'dup-' + it.title))}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
