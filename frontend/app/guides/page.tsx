import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { PageHeader } from "@/components/layout/page-header"
import Link from "next/link"

const guides = [
  {
    title: "Getting Started with Brydence UI",
    excerpt: "Learn how to integrate our components into your Next.js project in minutes.",
    category: "Tutorial",
    date: "May 12, 2026"
  },
  {
    title: "Customizing Themes & Brand Colors",
    excerpt: "A deep dive into Tailwind CSS configuration and CSS variables for Brydence.",
    category: "Styling",
    date: "May 10, 2026"
  },
  {
    title: "Advanced Framer Motion Animations",
    excerpt: "Make your site feel alive with custom transitions and scroll animations.",
    category: "Animation",
    date: "May 08, 2026"
  }
]

export default function GuidesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <PageHeader 
          badge="Learning"
          title="Developer Guides" 
          description="Master the art of building beautiful interfaces with our expert guides and documentation."
        />
        
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {guides.map((guide, i) => (
                <div key={i} className="p-8 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all group">
                  <span className="text-xs font-bold text-primary uppercase tracking-widest mb-4 block">{guide.category}</span>
                  <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">{guide.title}</h3>
                  <p className="text-muted-foreground mb-6 line-clamp-2">{guide.excerpt}</p>
                  <div className="flex justify-between items-center mt-auto">
                    <span className="text-xs text-muted-foreground">{guide.date}</span>
                    <Link href="#" className="text-sm font-bold text-foreground hover:text-primary transition-colors">Read More →</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
