import { MODULES, PEEK_ITEMS } from '../data/content'
import ImageSlot from './ImageSlot'

export default function Modules() {
  return (
    <section className="section" id="modulos">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Capítulo 04</span>
          <h2>O que você vai aprender</h2>
          <p className="sub">Sete frentes que transformam um perfil pessoal em uma operação capaz de gerar renda.</p>
        </div>
        <div className="modules">
          {MODULES.map((m) => (
            <div className="module-row" key={m.num}>
              <span className="num">{m.num}</span>
              <h3>{m.title}</h3>
              <span className="leader"></span>
              <span className="cap">{m.cap}</span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 64 }}>
          <p className="eyebrow" style={{ marginBottom: 24 }}>Por dentro do manual</p>
          <div className="peek-grid">
            {PEEK_ITEMS.map((item) => (
              <div className="peek-item" key={item.label}>
                <ImageSlot imageSrc={item.imageSrc} alt={item.label} />
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
