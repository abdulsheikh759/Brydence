"use client"

import { motion } from "framer-motion"
import { Search } from "lucide-react"

export function Hero() {
  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
      {/* Background Orbs for Premium Feel */}
      <div className="absolute top-0 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 -right-20 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Headline - Matching Reference */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight mb-10 leading-[1.2] text-foreground/90"
          >
            Create Web apps & Websites with <span className="text-orange-500">fully coded</span> <br className="hidden md:block" />
            UI Kits, Templates & Themes
          </motion.h1>

          {/* Search Bar - Matching Reference */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative max-w-2xl mx-auto mb-10"
          >
            <div className="relative group">
              <input
                type="text"
                placeholder="e.g. React, Figma, Tailwind"
                className="w-full h-16 md:h-20 pl-8 pr-16 rounded-2xl border-2 border-border bg-background shadow-2xl shadow-primary/5 text-lg md:text-xl focus:outline-none focus:border-primary/50 transition-all placeholder:text-muted-foreground/60"
              />
              <div className="absolute right-6 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                <Search className="h-7 w-7" />
              </div>
            </div>
          </motion.div>

          {/* Sub-text - Matching Reference */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center justify-center gap-2"
          >
            <span className="text-orange-500 font-bold text-lg">70,000+</span>
            <span className="text-muted-foreground font-medium text-lg">Happy Individuals & Agencies.</span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

