import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { Trainers } from "@/components/trainers"
import { Classes } from "@/components/classes"
import { Testimonials } from "@/components/testimonials"
import { Gallery } from "@/components/gallery"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <Navbar />
      <Hero />
      <Services />
      <Trainers />
      <Classes />
      <Testimonials />
      <Gallery />
      <CTASection />
      <Footer />
    </main>
  )
}
