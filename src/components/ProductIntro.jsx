import ImageSlot from './ImageSlot'

export default function ProductIntro() {
  return (
    <section className="section" id="manual">
      <div className="wrap product-band">
        <div className="product-mock">
          <span className="product-tag">O manual</span>
          <ImageSlot imageSrc="/images/manual-mockup.jpg" alt="Criadora de conteúdo aplicando a estratégia do manual" />
        </div>
        <div>
          <span className="eyebrow">Capítulo 03</span>
          <h2 style={{ fontSize: 'clamp(26px,3.6vw,36px)', marginBottom: 20 }}>
            Um guia estratégico, direto ao ponto.
          </h2>
          <p style={{ color: 'var(--paper-soft)', fontSize: 17, marginBottom: 24 }}>
            Para criadoras que querem transformar seus perfis em algo mais profissional e monetizável. Nele, você
            entenderá como estruturar sua presença digital para gerar oportunidades com marcas, explorar diferentes
            formas de monetização e construir uma fonte de renda cada vez mais consistente ao longo do tempo.
          </p>
          <div className="product-not"><span className="x">×</span> Não é sobre truques virais</div>
          <div className="product-not"><span className="x">×</span> Não é sobre depender do algoritmo</div>
          <div className="product-not"><span className="x">×</span> Não é sobre tendências passageiras</div>
        </div>
      </div>
    </section>
  )
}
