import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { PageHeader } from "@/components/layout/page-header"
import { ProductCard } from "@/components/ui/product-card"

const templates = [
  {
    id: "t1",
    title: "Agency Landing Page",
    category: "Template",
    price: 29,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "t2",
    title: "Modern Blog Template",
    category: "Template",
    price: 19,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "t3",
    title: "Startup Multi-page Theme",
    category: "Template",
    price: 39,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
  },
]

export default function TemplatesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <PageHeader 
          badge="Full Sites"
          title="Website Templates" 
          description="Professional, SEO-optimized, and fully responsive website templates for any industry."
        />
        
        <section className="py-20 bg-secondary/5">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {templates.map((item) => (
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
