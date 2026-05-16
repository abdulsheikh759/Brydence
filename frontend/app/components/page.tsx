import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { PageHeader } from "@/components/layout/page-header"
import { ProductCard } from "@/components/ui/product-card"

const components = [
  {
    id: "c1",
    title: "Premium Navigation Headers",
    category: "Components",
    price: 15,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1541462608141-ad6757d3f10c?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "c2",
    title: "Modern Landing Hero Sections",
    category: "Components",
    price: 19,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "c3",
    title: "SaaS Pricing Tables",
    category: "Components",
    price: 12,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "c4",
    title: "Responsive Footer Designs",
    category: "Components",
    price: 10,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "c5",
    title: "Interactive Data Tables",
    category: "Components",
    price: 25,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "c6",
    title: "Auth & Login Layouts",
    category: "Components",
    price: 14,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop",
  },
]

export default function ComponentsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <PageHeader 
          badge="Library"
          title="UI Components" 
          description="A growing collection of production-ready, accessible, and high-performance React components for your next project."
        />
        
        <section className="py-20 bg-secondary/5">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {components.map((item) => (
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
