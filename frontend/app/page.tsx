import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Hero } from "@/components/home/hero"
import { TechBar } from "@/components/home/tech-bar"
import { FeaturedGrid } from "@/components/home/featured-grid"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow">
        <Hero />
        <TechBar />
        <FeaturedGrid />
      </main>

      <Footer />
    </div>
  )
}
