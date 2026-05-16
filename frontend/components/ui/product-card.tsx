import React from "react"
import Link from "next/link"
import { ShoppingCart, Eye, Star } from "lucide-react"

interface ProductCardProps {
  product: {
    id: string
    title: string
    category: string
    price: number
    rating: number
    image: string
  }
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group flex flex-col bg-background rounded-2xl border border-border/50 overflow-hidden hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.title}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <button className="h-10 w-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
            <Eye className="h-5 w-5" />
          </button>
          <button className="h-10 w-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>
        <div className="absolute top-3 left-3 px-2 py-1 rounded bg-white/90 backdrop-blur-sm text-[10px] font-bold text-black uppercase tracking-widest">
          {product.category}
        </div>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-1 text-yellow-500">
            <Star className="h-3 w-3 fill-current" />
            <span className="text-xs font-bold text-foreground">{product.rating}</span>
          </div>
          <span className="text-lg font-bold text-primary">${product.price}</span>
        </div>
        <h3 className="font-bold text-lg mb-4 line-clamp-1 group-hover:text-primary transition-colors">
          {product.title}
        </h3>
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-border/50">
          <span className="text-xs text-muted-foreground font-medium">By Brydence Studio</span>
          <Link href={`/product/${product.id}`} className="text-xs font-bold hover:text-primary transition-colors">
            Preview
          </Link>
        </div>
      </div>
    </div>
  )
}
