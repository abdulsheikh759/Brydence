import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { PageHeader } from "@/components/layout/page-header"

const updates = [
  {
    version: "v1.2.0",
    date: "May 15, 2026",
    title: "The Marketplace Update",
    changes: [
      "Launched full marketplace functionality with Product Cards",
      "Added categories for Components, UI Kits, and Templates",
      "Optimized hero section for faster load times"
    ]
  },
  {
    version: "v1.1.0",
    date: "May 01, 2026",
    title: "Core Design System",
    changes: [
      "Implemented Poppins font as the primary typeface",
      "Defined Brydence Blue branding across all UI elements",
      "Added dark mode support via next-themes"
    ]
  }
]

export default function ChangelogPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <PageHeader 
          badge="Evolution"
          title="Product Changelog" 
          description="Stay up to date with the latest features, fixes, and improvements to the Brydence ecosystem."
        />
        
        <section className="py-20 bg-secondary/5">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="space-y-16">
              {updates.map((update, i) => (
                <div key={i} className="relative pl-8 md:pl-0">
                  {/* Timeline Line */}
                  <div className="hidden md:block absolute left-[-40px] top-0 bottom-0 w-px bg-border" />
                  
                  <div className="flex flex-col md:flex-row gap-8 md:gap-16">
                    <div className="md:w-1/4">
                      <span className="text-2xl font-bold text-foreground block mb-1">{update.version}</span>
                      <span className="text-sm text-muted-foreground font-medium uppercase tracking-widest">{update.date}</span>
                    </div>
                    <div className="md:w-3/4">
                      <h3 className="text-2xl font-bold mb-6">{update.title}</h3>
                      <ul className="space-y-4">
                        {update.changes.map((change, j) => (
                          <li key={j} className="flex items-start gap-3 text-muted-foreground leading-relaxed">
                            <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                            {change}
                          </li>
                        ))}
                      </ul>
                    </div>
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
