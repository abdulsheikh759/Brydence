"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Search, Monitor, ShoppingBag, Bird, LogIn } from "lucide-react"
import { Logo } from "@/components/ui/logo"
import { ModeToggle } from "@/components/mode-toggle"
import { cn } from "@/lib/utils"
import { AuthModal } from "@/components/ui/auth-modal"

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Templates", href: "/templates" },
  { name: "Blog", href: "/blogs" },
]

export function Header() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)
  const [isAuthModalOpen, setIsAuthModalOpen] = React.useState(false)
  const pathname = usePathname()

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled ? "glass border-b py-3" : "bg-background/80 backdrop-blur-sm py-4 border-b border-border/40"
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between relative">
          <div className="flex items-center gap-10">
            {/* Logo - Matching Reference Image */}
            <Link href="/">
              <Logo />
            </Link>
          </div>

          {/* Desktop Navigation - Centered, Premium Glassmorphic Pill with White/Glow Text */}
          <nav className="hidden xl:flex items-center gap-1 bg-neutral-950/90 dark:bg-zinc-900/80 border border-white/10 dark:border-white/5 rounded-full p-1 shadow-lg backdrop-blur-md absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2">
            {navItems.map((item) => {
              const isActive = item.href === "/"
                ? pathname === "/" || pathname === "/home"
                : pathname === item.href

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "relative text-[14px] font-medium px-4 py-2 rounded-full transition-all duration-300",
                    isActive
                      ? "text-white"
                      : "text-zinc-400 hover:text-white"
                  )}
                >
                  <span className="relative z-10">{item.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-white/15 rounded-full z-0"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ModeToggle />
            <button 
              onClick={() => setIsAuthModalOpen(true)}
              className="flex items-center gap-2 h-10 px-4 rounded-lg bg-foreground text-background font-bold text-sm hover:opacity-90 transition-all shadow-md active:scale-95 cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>Login</span>
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="xl:hidden h-10 w-10 flex items-center justify-center rounded-lg border border-border bg-background hover:bg-secondary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="xl:hidden absolute top-full left-0 w-full border-b bg-background shadow-xl"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
              <div className="relative mb-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search templates..."
                  className="w-full h-11 pl-10 pr-4 rounded-xl border border-border bg-secondary/30"
                />
              </div>
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-base font-semibold py-3 border-b border-border/40 flex justify-between items-center group"
                >
                  {item.name}
                  <div className="h-6 w-6 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                    <Bird className="h-3 w-3" />
                  </div>
                </Link>
              ))}
              <button
                onClick={() => {
                  setIsOpen(false)
                  setIsAuthModalOpen(true)
                }}
                className="mt-4 h-12 flex items-center justify-center rounded-xl bg-primary text-white font-bold cursor-pointer"
              >
                login
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </header>
  )
}

