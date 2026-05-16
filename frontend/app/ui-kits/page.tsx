import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { PageHeader } from "@/components/layout/page-header"
import { ProductCard } from "@/components/ui/product-card"

const kits = [
  {
    id: "uk1",
    title: "SaaS Dashboard UI Kit",
    category: "UI Kit",
    price: 49,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "uk2",
    title: "E-commerce Design System",
    category: "UI Kit",
    price: 59,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "uk3",
    title: "Fintech Mobile Kit",
    category: "UI Kit",
    price: 39,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop",
  },
]

export default function UIKitsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <PageHeader 
          badge="Bundles"
          title="UI Kits" 
          description="Complete design systems and functional bundles crafted specifically for high-growth startups and enterprises."
        />
        
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {kits.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
