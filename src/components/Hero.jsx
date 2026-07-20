import Button from './Button'
import ImageSlot from './ImageSlot'

export default function Hero({ imageSrc }) {
  return (
    <header className="hero">
      <div className="wrap hero-grid">
        <div>
          <span className="stamp" style={{ color: 'var(--gold)', marginBottom: 24, display: 'inline-block' }}>
            Manual Nº 001 · Edição 2026
          </span>
          <h1 style={{ marginTop: 22 }}>
            Seu perfil pode virar <em>renda</em>. A pergunta é se você sabe a estrutura por trás disso.
          </h1>
          <p className="sub">
            Criadoras menores que você já fecham parcerias pagas com regularidade — não por sorte, mas porque
            entenderam o lado estratégico da influência. Este manual mostra exatamente como.
          </p>
          <div className="hero-cta-row">
            <Button>Quero acessar o manual</Button>
          </div>
          <p className="hero-note">Acesso imediato · Pagamento único de R$97 · Garantia de 7 dias</p>
        </div>
        <div className="hero-card">
          <div className="hero-card-inner">
            {/* IMG: foto vertical de uma criadora de conteúdo sorrindo, celular ou câmera em mãos, luz natural, tom aspiracional */}
            <ImageSlot imageSrc={imageSrc} alt="Criadora de conteúdo" />
            <div className="hero-card-caption">
              <span>Fig. 01</span>
              <span>Perfil → Ativo</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
