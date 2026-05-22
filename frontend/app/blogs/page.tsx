"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Search, Calendar, Clock, ArrowRight, User, Sparkles, Filter } from "lucide-react"

const blogCategories = ["All", "Design", "Development", "Marketing", "SaaS"]

const featuredPost = {
  id: "featured",
  title: "Building Scalable Component Libraries with React, Tailwind CSS, & Radix UI",
  excerpt: "Discover the best practices, structures, and optimization patterns for crafting high-performance, accessible, and enterprise-grade React design systems.",
  category: "Development",
  date: "May 20, 2026",
  readTime: "8 min read",
  image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
  author: {
    name: "Marcus Chen",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop"
  }
}

const blogPosts = [
  {
    id: "1",
    title: "10 Layout Hacks to Increase Conversion on SaaS Hero Sections",
    excerpt: "Learn how to structure your hero section grids, headlines, and call-to-action buttons to double your onboarding signups.",
    category: "Design",
    date: "May 18, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    author: {
      name: "Elena Rostova",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=100&auto=format&fit=crop"
    }
  },
  {
    id: "2",
    title: "Understanding Server Components and Suspense in Next.js 15 & 16",
    excerpt: "Deep dive into partial pre-rendering, streaming HTML payloads, and dynamic fetching behaviors of Next.js.",
    category: "Development",
    date: "May 14, 2026",
    readTime: "11 min read",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    author: {
      name: "Marcus Chen",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop"
    }
  },
  {
    id: "3",
    title: "How to Build a Seamless Dark Mode System inside CSS and Tailwind",
    excerpt: "Learn custom utility hacks, CSS variables syncing, and standard practices that support user settings and OS defaults.",
    category: "Design",
    date: "May 10, 2026",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop",
    author: {
      name: "Alex Brydence",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop"
    }
  },
  {
    id: "4",
    title: "Mastering B2B Content Marketing: A Complete Guide for Startups",
    excerpt: "The proven frameworks we used to grow Brydence marketplace traffic from zero to 100k pageviews in under 90 days.",
    category: "Marketing",
    date: "May 06, 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    author: {
      name: "Alex Brydence",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop"
    }
  },
  {
    id: "5",
    title: "The Ultimate Guide to Modern Micro-Animations & Interactivity",
    excerpt: "How to apply subtle hover, click, and layout animations using Framer Motion without hurting DOM rendering performance.",
    category: "Design",
    date: "May 02, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1541462608141-ad6757d3f10c?q=80&w=800&auto=format&fit=crop",
    author: {
      name: "Elena Rostova",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=100&auto=format&fit=crop"
    }
  },
  {
    id: "6",
    title: "Optimizing SaaS Funnels: Core Strategies for High-Conversion Landers",
    excerpt: "Analyzing premium SaaS product pages and templates to extract common high-performing funnel layouts.",
    category: "SaaS",
    date: "Apr 28, 2026",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800&auto=format&fit=crop",
    author: {
      name: "Marcus Chen",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop"
    }
  }
]

export default function BlogsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow pb-24">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] max-w-7xl pointer-events-none z-0">
          <div className="absolute top-[10%] right-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[140px]" />
          <div className="absolute top-[20%] left-[-10%] w-[40%] h-[40%] bg-orange-500/5 rounded-full blur-[120px]" />
        </div>

        {/* Hero header */}
        <section className="relative pt-32 pb-12 z-10">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6 border border-primary/20"
            >
              <Sparkles className="w-3.5 h-3.5" /> Dev & Design Insights
            </motion.span>
            
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight"
            >
              The Brydence <span className="text-gradient">Blog</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto"
            >
              Tutorials, blueprints, and actionable perspectives on building responsive apps, gorgeous user interfaces, and modern templates.
            </motion.p>
          </div>
        </section>

        {/* Featured Post - Large Spotlight Card */}
        {selectedCategory === "All" && searchQuery === "" && (
          <section className="py-8 relative z-10">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-card border border-border/60 rounded-3xl overflow-hidden shadow-2xl shadow-primary/5 max-w-6xl mx-auto group hover:border-primary/20 transition-all duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                  <div className="lg:col-span-7 h-72 lg:h-[450px] relative overflow-hidden">
                    <img 
                      src={featuredPost.image} 
                      alt={featuredPost.title} 
                      className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />
                  </div>
                  <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-6">
                        <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider border border-primary/20">
                          {featuredPost.category}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{featuredPost.readTime}</span>
                        </div>
                      </div>

                      <h2 className="text-2xl md:text-3xl font-extrabold text-foreground mb-4 group-hover:text-primary transition-colors leading-tight">
                        {featuredPost.title}
                      </h2>
                      <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-6">
                        {featuredPost.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-6 border-t border-border/40">
                      <div className="flex items-center gap-3">
                        <img 
                          src={featuredPost.author.image} 
                          alt={featuredPost.author.name} 
                          className="w-8 h-8 rounded-full object-cover ring-2 ring-primary/20"
                        />
                        <div className="text-sm font-semibold text-foreground/90">{featuredPost.author.name}</div>
                      </div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1 font-medium">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{featuredPost.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        )}

        {/* Toolbar: Category Filters & Search */}
        <section className="py-12 relative z-10">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="flex flex-col md:flex-row gap-6 justify-between items-center bg-background border border-border/50 rounded-2xl p-4 shadow-md">
              {/* Category buttons */}
              <div className="flex flex-wrap items-center gap-1.5">
                {blogCategories.map((cat) => {
                  const isActive = cat === selectedCategory
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 active:scale-95 ${
                        isActive
                          ? "bg-foreground text-background shadow-md"
                          : "bg-secondary/40 text-muted-foreground hover:bg-secondary hover:text-foreground"
                      }`}
                    >
                      {cat}
                    </button>
                  )
                })}
              </div>

              {/* Search Box */}
              <div className="relative w-full md:w-80 group">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles..."
                  className="w-full h-10 pl-9 pr-4 rounded-xl border border-border bg-secondary/20 text-sm focus:outline-none focus:border-primary/50 focus:bg-background transition-all placeholder:text-muted-foreground/50"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60 group-focus-within:text-primary transition-colors" />
              </div>
            </div>
          </div>
        </section>

        {/* Main Grid */}
        <section className="relative z-10">
          <div className="container mx-auto px-4 max-w-6xl">
            {filteredPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode="popLayout">
                  {filteredPosts.map((post, index) => (
                    <motion.div
                      key={post.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      className="bg-card border border-border/50 rounded-2xl overflow-hidden shadow-sm group hover:border-primary/20 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        {/* Post Thumbnail */}
                        <div className="h-48 overflow-hidden relative">
                          <img 
                            src={post.image} 
                            alt={post.title} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute top-4 left-4">
                            <span className="px-2.5 py-0.5 rounded-full bg-background/95 backdrop-blur-sm text-foreground text-[10px] font-extrabold uppercase tracking-wider border border-border/20 shadow-sm">
                              {post.category}
                            </span>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-6">
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3 font-medium">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{post.readTime}</span>
                          </div>

                          <h3 className="text-lg font-bold text-foreground mb-3 leading-snug group-hover:text-primary transition-colors line-clamp-2">
                            {post.title}
                          </h3>
                          <p className="text-muted-foreground text-xs leading-relaxed line-clamp-3">
                            {post.excerpt}
                          </p>
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="p-6 pt-0 border-t border-border/30 flex items-center justify-between mt-auto">
                        <div className="flex items-center gap-2">
                          <img 
                            src={post.author.image} 
                            alt={post.author.name} 
                            className="w-6 h-6 rounded-full object-cover ring-2 ring-primary/10"
                          />
                          <span className="text-xs font-semibold text-foreground/80">{post.author.name}</span>
                        </div>
                        <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {post.date}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 bg-secondary/5 rounded-2xl border border-dashed border-border"
              >
                <div className="text-muted-foreground mb-2 text-lg font-medium">No articles found</div>
                <p className="text-muted-foreground/60 text-sm">Try modifying your search or choosing a different filter.</p>
              </motion.div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
