import { useRef, useState } from 'react'
import { FAQ_ITEMS } from '../data/content'

export default function Faq({
  items = FAQ_ITEMS,
  id = 'faq',
  eyebrow = 'Capítulo 10',
  title = 'Perguntas frequentes',
}) {
  const [openIndex, setOpenIndex] = useState(null)
  const answerRefs = useRef([])

  const toggle = (i) => {
    setOpenIndex((current) => (current === i ? null : i))
  }

  return (
    <section className="section" id={id}>
      <div className="wrap" style={{ maxWidth: 820 }}>
        <div className="section-head">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
        </div>
        <div className="faq-list">
          {items.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <div className={`faq-item${isOpen ? ' open' : ''}`} key={item.q}>
                <button className="faq-q" onClick={() => toggle(i)}>
                  {item.q} <span className="plus">+</span>
                </button>
                <div
                  className="faq-a"
                  style={{ maxHeight: isOpen ? `${answerRefs.current[i]?.scrollHeight}px` : undefined }}
                >
                  <div className="faq-a-inner" ref={(el) => (answerRefs.current[i] = el)}>
                    {item.a}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
