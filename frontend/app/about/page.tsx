"use client"

import React from "react"
import { motion } from "framer-motion"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Award, Users, ShieldCheck, Zap, Sparkles } from "lucide-react"

const stats = [
  { value: "70k+", label: "Active Members", desc: "Developers, designer & creators globally" },
  { value: "500+", label: "Premium Products", desc: "UI kits, templates & codebases" },
  { value: "99.2%", label: "Satisfaction Rate", desc: "Rated highly by our developer community" },
  { value: "24/7", label: "Dedicated Support", desc: "Expert engineers ready to assist" },
]

const values = [
  {
    icon: Zap,
    title: "Performance First",
    desc: "Every line of code and design token is optimized for standard-setting speed, modern SEO, and accessible UX.",
  },
  {
    icon: ShieldCheck,
    title: "Premium Integrity",
    desc: "We rigorously review every single template and asset to guarantee clean TypeScript, scalable structures, and beautiful visuals.",
  },
  {
    icon: Users,
    title: "Community Focused",
    desc: "Built by developers, for developers. We actively shape our product roadmap based on feedback from real-world builders.",
  },
]

const team = [
  {
    name: "Alex Brydence",
    role: "Founder & Chief Architect",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
    bio: "Ex-lead designer at Stripe. Passionate about building world-class design systems and developer tools.",
  },
  {
    name: "Marcus Chen",
    role: "Head of Engineering",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
    bio: "TypeScript and Next.js wizard. Loves crafting incredibly fast engines and pixel-perfect layouts.",
  },
  {
    name: "Elena Rostova",
    role: "Director of Product Design",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop",
    bio: "Creating harmonious interfaces for over a decade. Believes that visual storytelling drives conversion.",
  },
]

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow">
        {/* Decorative background gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] max-w-7xl pointer-events-none z-0">
          <div className="absolute top-[10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[140px]" />
          <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-orange-500/5 rounded-full blur-[120px]" />
        </div>

        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden z-10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6 border border-primary/20"
              >
                <Sparkles className="w-3.5 h-3.5" /> Our Story
              </motion.span>
              
              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl md:text-6xl font-extrabold tracking-tight mb-8 leading-[1.15]"
              >
                Empowering teams to ship <br className="hidden md:block" />
                <span className="text-gradient">high-performance</span> digital products.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto"
              >
                Brydence was founded on a simple premise: developer templates shouldn't look generic, and design kits shouldn't have bad code. We build premium, fully-coded UI kits and themes that elevate your developer experience.
              </motion.p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-secondary/5 border-y border-border/30 relative z-10">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-background rounded-2xl p-6 border border-border/40 shadow-sm flex flex-col justify-between hover:border-primary/25 hover:shadow-md transition-all duration-300 group"
                >
                  <div>
                    <div className="text-4xl md:text-5xl font-extrabold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {stat.value}
                    </div>
                    <div className="font-bold text-base mb-1 text-foreground/90">{stat.label}</div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">{stat.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 relative z-10">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-poppins">Our Core Philosophies</h2>
              <p className="text-muted-foreground">What guides our design decisions, layout structures, and engineering standards.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {values.map((val, index) => {
                const Icon = val.icon
                return (
                  <motion.div
                    key={val.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                    className="bg-card rounded-2xl p-8 border border-border/50 shadow-xl hover:shadow-2xl hover:shadow-primary/5 hover:border-primary/30 transition-all duration-300"
                  >
                    <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-foreground">{val.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">{val.desc}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-24 bg-secondary/10 relative z-10">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-poppins">Meet the Innovators</h2>
              <p className="text-muted-foreground">The highly dedicated team behind the templates and features of Brydence.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {team.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-background rounded-2xl overflow-hidden border border-border/50 shadow-md group hover:border-primary/20 hover:shadow-xl transition-all duration-300"
                >
                  <div className="h-64 overflow-hidden relative">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold mb-1 text-foreground">{member.name}</h3>
                    <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-4">{member.role}</div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="py-28 relative overflow-hidden z-10">
          <div className="absolute inset-0 bg-primary/5 dark:bg-primary/2 pointer-events-none" />
          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl mx-auto bg-gradient-to-r from-neutral-900 to-zinc-950 dark:from-zinc-950 dark:to-neutral-900 rounded-3xl p-10 md:p-16 border border-white/10 text-center shadow-2xl relative overflow-hidden">
              {/* Dynamic Glowing light element inside banner */}
              <div className="absolute -top-24 -left-24 w-48 h-48 bg-primary/20 rounded-full blur-[80px]" />
              <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-orange-500/20 rounded-full blur-[80px]" />

              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight relative z-10">
                Ready to accelerate your next <br className="hidden md:block" />
                frontend project?
              </h2>
              <p className="text-zinc-400 text-base md:text-lg mb-10 max-w-xl mx-auto relative z-10">
                Explore our catalog of premium React components and Next.js templates carefully coded to provide an unmatched developer experience.
              </p>
              <div className="flex flex-wrap justify-center gap-4 relative z-10">
                <a 
                  href="/templates" 
                  className="h-12 px-8 flex items-center justify-center rounded-xl bg-white text-black font-bold text-sm hover:bg-zinc-100 transition-all shadow-md active:scale-95"
                >
                  Browse Templates
                </a>
                <a 
                  href="/components" 
                  className="h-12 px-8 flex items-center justify-center rounded-xl bg-transparent text-white border border-white/20 font-bold text-sm hover:bg-white/5 transition-all active:scale-95"
                >
                  Explore Components
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
