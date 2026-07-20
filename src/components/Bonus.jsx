import { BONUSES } from '../data/content'

const ICONS = [
  // calendário anual
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 9h18" />
    <path d="M8 3v4M16 3v4" />
  </svg>,
  // stories com estratégia
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="7" y="2" width="10" height="20" rx="2" />
    <path d="M10.5 9.5l4 2.5-4 2.5z" fill="currentColor" stroke="none" />
  </svg>,
  // modelo de contrato
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
    <path d="M9 12l2 2 4-4" />
  </svg>,
  // modelo de proposta
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 3h9l3 3v15H6z" />
    <path d="M9 10h6M9 14h6M9 18h3" />
  </svg>,
]

export default function Bonus() {
  return (
    <section className="section" id="bonus">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Capítulo 05</span>
          <h2>Materiais bônus inclusos</h2>
          <p className="sub">Além do manual principal, você recebe gratuitamente:</p>
        </div>
        <div className="bonus-grid">
          {BONUSES.map((b, i) => (
            <div className="bonus-card" key={b.title}>
              <div className="bonus-icon">{ICONS[i]}</div>
              <div className="top">
                <h3>{b.title}</h3>
                <span className="bonus-value">{b.value}</span>
              </div>
              <p className="desc">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
