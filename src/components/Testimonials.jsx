import { TESTIMONIALS } from '../data/content'
import ImageSlot from './ImageSlot'

export default function Testimonials() {
  return (
    <section className="section" id="depoimentos">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Capítulo 07</span>
          <h2>Criadoras reais, mudanças reais</h2>
        </div>
        <div className="testi-grid">
          {TESTIMONIALS.map((t) => (
            <div className="testi-card" key={t.name}>
              <p className="testi-quote">{t.quote}</p>
              <div className="testi-who">
                {/* IMG: foto circular de perfil, criadora sorrindo */}
                <ImageSlot imageSrc={t.imageSrc} alt={t.name} className="testi-avatar" />
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
