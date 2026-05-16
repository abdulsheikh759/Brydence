"use client"

import React from "react"
import { motion } from "framer-motion"

const techStacks = [
  { name: "React", color: "text-cyan-400", path: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" }, // Placeholder paths, will use real ones
  { name: "Angular", color: "text-red-600", path: "M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" },
  { name: "Vue", color: "text-emerald-500", path: "M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" },
  { name: "Laravel", color: "text-orange-600", path: "M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" },
  { name: "Figma", color: "text-purple-500", path: "M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" },
]

export function TechBar() {
  return (
    <div className="container mx-auto px-4 -mt-10 relative z-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="bg-background rounded-2xl border border-border/50 shadow-2xl shadow-primary/5 p-6 md:p-8 flex flex-wrap items-center justify-center gap-8 md:gap-16"
      >
        <div className="flex items-center gap-3 group cursor-default">
          <svg className="w-8 h-8 text-[#61DAFB]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="2" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
          <span className="font-bold text-muted-foreground group-hover:text-foreground transition-colors">React</span>
        </div>

        <div className="flex items-center gap-3 group cursor-default">
          <svg className="w-8 h-8 text-[#DD0031]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L20.48 5L19.19 18L12 22L4.81 18L3.52 5L12 2ZM12 4.19L5.59 6.55L6.64 16.59L12 19.81L17.36 16.59L18.41 6.55L12 4.19ZM12 6.4L15.9 15.5H13.9L13.1 13.5H10.9L10.1 15.5H8.1L12 6.4ZM12 8.8L11.4 10.5H12.6L12 8.8Z" />
          </svg>
          <span className="font-bold text-muted-foreground group-hover:text-foreground transition-colors">Angular</span>
        </div>

        <div className="flex items-center gap-3 group cursor-default">
          <svg className="w-8 h-8 text-[#41B883]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L4.5 15H8L12 22L16 15H19.5L12 2Z" />
          </svg>
          <span className="font-bold text-muted-foreground group-hover:text-foreground transition-colors">Vue</span>
        </div>

        <div className="flex items-center gap-3 group cursor-default">
          <svg className="w-8 h-8 text-[#FF2D20]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L10 4V6H8V8H6V10H4V12H2V22H22V12H20V10H18V8H16V6H14V4L12 2Z" />
          </svg>
          <span className="font-bold text-muted-foreground group-hover:text-foreground transition-colors">Laravel</span>
        </div>

        <div className="flex items-center gap-3 group cursor-default">
          <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 5.5a2.5 2.5 0 0 1 5 0v4a2.5 2.5 0 0 1-5 0v-4zM5 14.5a2.5 2.5 0 0 1 5 0v4a2.5 2.5 0 0 1-5 0v-4zM14 5.5a2.5 2.5 0 1 1 5 0v4a2.5 2.5 0 1 1-5 0v-4zM14 14.5a2.5 2.5 0 0 1 5 0v4a2.5 2.5 0 0 1-5 0v-4zM10 9.5a2.5 2.5 0 0 1 5 0" />
          </svg>
          <span className="font-bold text-muted-foreground group-hover:text-foreground transition-colors">Figma</span>
        </div>
      </motion.div>
    </div>
  )
}
