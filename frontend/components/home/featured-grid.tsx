import React from "react"
import Link from "next/link"
import { ProductCard } from "@/components/ui/product-card"

const featuredProducts = [
  {
    id: "1",
    title: "Brydence UI Kit - SaaS Dashboard",
    category: "UI Kit",
    price: 49,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "2",
    title: "EcoConnect Website Template",
    category: "Web Template",
    price: 29,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "3",
    title: "FinanceFlow Mobile App Design",
    category: "Mobile UI",
    price: 39,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "4",
    title: "Minimalist Portfolio Theme",
    category: "WordPress",
    price: 19,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop",
  },
   {
    id: "5",
    title: "Minimalist Portfolio Theme",
    category: "WordPress",
    price: 19,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop",
  },
   {
    id: "6",
    title: "Minimalist Portfolio Theme",
    category: "WordPress",
    price: 19,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop",
  },
   {
    id: "7",
    title: "Minimalist Portfolio Theme",
    category: "WordPress",
    price: 19,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop",
  },
   {
    id: "8",
    title: "Minimalist Portfolio Theme",
    category: "WordPress",
    price: 19,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop",
  },
]

export function FeaturedGrid() {
  return (
    <section className="py-24 bg-secondary/10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-poppins">Latest Templates</h2>
            <p className="text-muted-foreground">The most recent additions to our premium library.</p>
          </div>
           
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
