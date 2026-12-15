import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Highlights } from './components/Highlights'
import { MenuSection } from './components/MenuSection'
import { MobileActionBar } from './components/MobileActionBar'
import { PizzaBuilder } from './components/PizzaBuilder'
import { Story } from './components/Story'
import { Visit } from './components/Visit'

export default function App() {
  return (
    <div className="min-h-dvh bg-cream">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-paper"
      >
        Saltar al contenido
      </a>
      <Header />
      <div className="pb-24 md:pb-0">
        <main id="contenido">
          <Hero />
          <Highlights />
          <PizzaBuilder />
          <MenuSection />
          <Story />
          <Visit />
        </main>
        <Footer />
      </div>
      <MobileActionBar />
    </div>
  )
}
