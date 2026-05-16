import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { PageHeader } from "@/components/layout/page-header"
import { Mail, MessageSquare, Code, Layout } from "lucide-react"

export default function HirePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <PageHeader 
          badge="Services"
          title="Hire Brydence Studio" 
          description="Looking for custom UI/UX design or full-stack development? Our team of experts is ready to bring your vision to life."
        />
        
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-8">What we can build for you</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    { icon: Layout, title: "SaaS Dashboards", desc: "Complex data visualization & clean layouts." },
                    { icon: Code, title: "Next.js Apps", desc: "High-performance full-stack web applications." },
                    { icon: MessageSquare, title: "Design Systems", desc: "Scalable UI kits for your internal teams." },
                    { icon: Mail, title: "Landing Pages", desc: "High-converting marketing sites that sell." },
                  ].map((service, i) => (
                    <div key={i} className="p-6 rounded-2xl border border-border bg-card">
                      <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                        <service.icon className="h-5 w-5 text-primary" />
                      </div>
                      <h4 className="font-bold mb-2">{service.title}</h4>
                      <p className="text-sm text-muted-foreground">{service.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-background rounded-3xl border border-border p-8 md:p-12 shadow-2xl shadow-primary/5">
                <h3 className="text-2xl font-bold mb-6">Send us a message</h3>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold">Full Name</label>
                      <input type="text" className="w-full h-12 rounded-xl bg-secondary/20 border border-border px-4 outline-none focus:border-primary transition-colors" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold">Work Email</label>
                      <input type="email" className="w-full h-12 rounded-xl bg-secondary/20 border border-border px-4 outline-none focus:border-primary transition-colors" placeholder="john@company.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold">Project Type</label>
                    <select className="w-full h-12 rounded-xl bg-secondary/20 border border-border px-4 outline-none focus:border-primary transition-colors appearance-none">
                      <option>UI/UX Design</option>
                      <option>Full-stack Development</option>
                      <option>Design System</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold">Message</label>
                    <textarea className="w-full h-32 rounded-xl bg-secondary/20 border border-border p-4 outline-none focus:border-primary transition-colors resize-none" placeholder="Tell us about your project..."></textarea>
                  </div>
                  <button className="w-full h-14 rounded-xl bg-primary text-white font-bold hover:bg-blue-600 transition-all shadow-lg shadow-primary/25">
                    Submit Request
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
