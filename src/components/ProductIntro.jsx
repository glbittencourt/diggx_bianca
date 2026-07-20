export default function ProductIntro() {
  return (
    <section className="section" id="manual">
      <div className="wrap product-band">
        <div className="product-mock">
          <span className="product-tag">O manual</span>
          {/* IMG: mockup do e-book / manual em dispositivo (celular ou tablet) mostrando a capa */}
        </div>
        <div>
          <span className="eyebrow">Capítulo 03</span>
          <h2 style={{ fontSize: 'clamp(26px,3.6vw,36px)', marginBottom: 20 }}>
            Um guia estratégico, direto ao ponto.
          </h2>
          <p style={{ color: 'var(--paper-soft)', fontSize: 17, marginBottom: 24 }}>
            Não é um curso longo. Não é teoria. É um manual prático que mostra como estruturar seu perfil para gerar
            oportunidades reais — e evoluir isso para uma renda mais consistente e previsível.
          </p>
          <div className="product-not"><span className="x">×</span> Não é sobre truques virais</div>
          <div className="product-not"><span className="x">×</span> Não é sobre depender do algoritmo</div>
          <div className="product-not"><span className="x">×</span> Não é sobre tendências passageiras</div>
        </div>
      </div>
    </section>
  )
}
