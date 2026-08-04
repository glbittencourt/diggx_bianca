import Hero from './components/Hero'
import Toc from './components/Toc'
import Symptoms from './components/Symptoms'
import Reveal from './components/Reveal'
import MidCta from './components/MidCta'
import ProductIntro from './components/ProductIntro'
import Modules from './components/Modules'
import ModulesCarousel from './components/ModulesCarousel'
import Bonus from './components/Bonus'
import AboutCreator from './components/AboutCreator'
import Testimonials from './components/Testimonials'
import Offer from './components/Offer'
import Guarantee from './components/Guarantee'
import Faq from './components/Faq'
import FinalCta from './components/FinalCta'
import Footer from './components/Footer'
import StickyCta from './components/StickyCta'
import { OBJECTION_ITEMS } from './data/content'

export default function App() {
  return (
    <>
      <Hero imageSrc="/images/hero.jpg" />
      <Toc />
      <Symptoms />
      <Reveal />
      <MidCta
        text="Se você já entendeu que existe uma estrutura por trás disso, o próximo passo é aprender ela."
        buttonLabel="Quero aprender a estrutura"
      />
      <ProductIntro />
      <Modules />
      <ModulesCarousel />
      <MidCta
        text="Sete módulos. Um caminho claro. Comece a aplicar ainda hoje."
        buttonLabel="Quero começar agora"
      />
      <Bonus />
      <MidCta
        text="Só os bônus já valem mais que o investimento. Some isso ao manual completo."
        buttonLabel="Quero acessar o manual + todos os bônus"
      />
      <AboutCreator />
      <MidCta
        text="Você pode continuar tentando sozinha, ou pode ganhar clareza agora."
        buttonLabel="Quero acessar o manual agora"
      />
      <Testimonials />
      <MidCta
        text="Essas criadoras já estão colhendo os resultados. A próxima pode ser você."
        buttonLabel="Quero garantir o meu acesso"
      />
      <Offer />
      <Guarantee />
      <Faq
        items={OBJECTION_ITEMS}
        id="duvidas"
        eyebrow="Capítulo 09"
        title="7 dúvidas comuns das criadoras"
      />
      <MidCta
        text="A estrutura já existe. Falta você decidir aplicar ela."
        buttonLabel="Quero acessar o manual"
      />
      <Faq />
      <FinalCta />
      <Footer />
      <StickyCta />
    </>
  )
}
