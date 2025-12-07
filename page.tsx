import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Experience } from "@/components/experience"
import { ReelsGallery } from "@/components/reels-gallery"
import { CreativeGallery } from "@/components/creative-gallery"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <ReelsGallery />
      <CreativeGallery />
      <Contact />
      <Footer />
    </main>
  )
}
