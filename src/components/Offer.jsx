import { OFFER_ITEMS, OFFER_TOTAL, OFFER_PRICE } from '../data/content'
import Button from './Button'

export default function Offer() {
  return (
    <section className="section" id="oferta">
      <div className="wrap">
        <div className="offer on-light">
          <span className="eyebrow">Capítulo 08 — Investimento</span>
          <div className="offer-grid">
            <div>
              <h2 style={{ fontSize: 'clamp(24px,3.2vw,32px)', maxWidth: 480 }}>
                Tudo que você recebe hoje
              </h2>
              <ul className="offer-list">
                {OFFER_ITEMS.map((item) => (
                  <li key={item.label}>
                    <span>{item.label}</span>
                    <span className="val">{item.value}</span>
                  </li>
                ))}
              </ul>
              <p className="offer-total">Valor total: <span className="strike">{OFFER_TOTAL}</span></p>
            </div>
            <div className="offer-price-box">
              <p className="from">{OFFER_TOTAL}</p>
              <p className="price"><sup>R$</sup>{OFFER_PRICE}</p>
              <p className="offer-note">Valor bem menor do que uma única parceria simples com uma marca</p>
              <p className="terms">Pagamento único · Acesso imediato</p>
              <div className="offer-cta">
                <Button>Garantir meu acesso</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
