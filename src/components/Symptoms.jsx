import { SYMPTOMS } from '../data/content'

export default function Symptoms() {
  return (
    <section className="section" id="dor">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Capítulo 01</span>
          <h2>O problema não é o seu conteúdo</h2>
          <p className="sub">Se algo disso soa familiar, você não está sozinha — e não é falta de talento.</p>
        </div>
        <div className="symptom-list">
          {SYMPTOMS.map((text, i) => (
            <div className="symptom-item" key={i}>
              <span className="n">{String(i + 1).padStart(2, '0')}</span>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
