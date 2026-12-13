/** Hero for the inner pages: big one-word title (accent full stop), lead, optional actions and an extra block (`after`). */
export default function PageHero({ shape, eyebrow, title, lead, align = 'left', children, after }) {
  const word = title.replace(/\.$/, '')
  return (
    <section className={`hero page-hero ${align}`} data-shape={shape} aria-labelledby="page-title">
      <div className="wrap">
        <div className="side">
          {eyebrow && <p className="eyebrow rv">{eyebrow}</p>}
          <h1 id="page-title">
            <span className="line">
              <span className="li">
                {word}
                <span className="acc">.</span>
              </span>
            </span>
          </h1>
          <p className="lead rv">{lead}</p>
          {children && <div className="cta rv">{children}</div>}
          {after}
        </div>
      </div>
    </section>
  )
}
