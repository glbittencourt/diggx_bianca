import { useEffect, useRef, useState } from 'react'
import { CAROUSEL_SLIDES } from '../data/content'

export default function ModulesCarousel() {
  const trackRef = useRef(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const [activeIndex, setActiveIndex] = useState(0)
  const [dotCount, setDotCount] = useState(1)

  const itemStep = () => {
    const el = trackRef.current
    const item = el?.querySelector('.ig-carousel-item')
    if (!el || !item) return 0
    const gap = 18
    return item.getBoundingClientRect().width + gap
  }

  const updateState = () => {
    const el = trackRef.current
    if (!el) return
    setCanPrev(el.scrollLeft > 4)
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 4)
    const step = itemStep()
    if (step > 0) {
      const maxScroll = el.scrollWidth - el.clientWidth
      setDotCount(Math.round(maxScroll / step) + 1)
      setActiveIndex(Math.round(el.scrollLeft / step))
    }
  }

  useEffect(() => {
    updateState()
    const el = trackRef.current
    el.addEventListener('scroll', updateState, { passive: true })
    window.addEventListener('resize', updateState)
    return () => {
      el.removeEventListener('scroll', updateState)
      window.removeEventListener('resize', updateState)
    }
  }, [])

  const scrollByOne = (direction) => {
    const el = trackRef.current
    if (!el) return
    el.scrollBy({ left: itemStep() * direction, behavior: 'smooth' })
  }

  const scrollToIndex = (index) => {
    const el = trackRef.current
    if (!el) return
    el.scrollTo({ left: itemStep() * index, behavior: 'smooth' })
  }

  return (
    <section className="section" id="carrossel">
      <div className="wrap">
        <span className="eyebrow">Prévia</span>
        <div className="carousel-row">
          <div className="carousel-title">
            <p>O que você vai <em>aprender</em> no manual</p>
          </div>
          <div className="carousel-viewport">
            <button
              type="button"
              className="ig-carousel-arrow ig-carousel-arrow--prev"
              onClick={() => scrollByOne(-1)}
              disabled={!canPrev}
              aria-label="Módulo anterior"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <div className="ig-carousel" ref={trackRef}>
              {CAROUSEL_SLIDES.map((slide) => (
                <div className="ig-carousel-item" key={slide.src}>
                  <img src={slide.src} alt={slide.alt} />
                </div>
              ))}
            </div>
            <button
              type="button"
              className="ig-carousel-arrow ig-carousel-arrow--next"
              onClick={() => scrollByOne(1)}
              disabled={!canNext}
              aria-label="Próximo módulo"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
        <div className="ig-carousel-dots">
          {Array.from({ length: dotCount }).map((_, i) => (
            <button
              key={i}
              type="button"
              className={`ig-dot${i === activeIndex ? ' active' : ''}`}
              onClick={() => scrollToIndex(i)}
              aria-label={`Ir para posição ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
