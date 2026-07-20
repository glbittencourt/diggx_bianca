import Hero from './components/Hero'
import Toc from './components/Toc'
import Symptoms from './components/Symptoms'
import Reveal from './components/Reveal'
import MidCta from './components/MidCta'
import ProductIntro from './components/ProductIntro'
import Modules from './components/Modules'
import ModulesCarousel from './components/ModulesCarousel'
import Bonus from './components/Bonus'
import Testimonials from './components/Testimonials'
import Offer from './components/Offer'
import Guarantee from './components/Guarantee'
import Faq from './components/Faq'
import FinalCta from './components/FinalCta'
import Footer from './components/Footer'
import StickyCta from './components/StickyCta'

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
      <Testimonials />
      <MidCta
        text="Essas criadoras já estão colhendo os resultados. A próxima pode ser você."
        buttonLabel="Quero garantir o meu acesso"
      />
      <Offer />
      <Guarantee />
      <Faq />
      <FinalCta />
      <Footer />
      <StickyCta />
    </>
  )
}
