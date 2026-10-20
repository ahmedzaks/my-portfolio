import { Awards } from "@/components/portfolio/awards"
import { Clients } from "@/components/portfolio/clients"
import { CvProvider } from "@/components/portfolio/cv-dialog"
import { Faq } from "@/components/portfolio/faq"
import { Footer } from "@/components/portfolio/footer"
import { Header } from "@/components/portfolio/header"
import { Hero } from "@/components/portfolio/hero"
import { Services } from "@/components/portfolio/services"
import { SmoothScroll } from "@/components/portfolio/smooth-scroll"
import { Testimonials } from "@/components/portfolio/testimonials"
import { WhyMe } from "@/components/portfolio/why-me"
import { Work } from "@/components/portfolio/work"

export function App() {
  return (
    <SmoothScroll>
      <CvProvider>
        <Header />
        <main>
          <Hero />
          <Work />
          <WhyMe />
          <Services />
          <Awards />
          <Clients />
          <Testimonials />
          <Faq />
        </main>
        <Footer />
      </CvProvider>
    </SmoothScroll>
  )
}

export default App
