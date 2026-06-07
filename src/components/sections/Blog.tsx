"use client"

import { motion } from "framer-motion"
import { ArrowRight, Calendar } from "lucide-react"
import Link from "next/link"

const posts = [
  {
    title: "5 Tax Saving Strategies for Freelancers in India",
    excerpt: "Learn how to legally minimize your tax burden and maximize your take-home pay as an independent professional.",
    date: "Jun 12, 2026",
    category: "Taxation",
  },
  {
    title: "Complete Guide to GST Registration for Startups",
    excerpt: "Everything you need to know about when and how to register for GST, including required documents and process.",
    date: "May 28, 2026",
    category: "Compliance",
  },
  {
    title: "Why Your Growing Business Needs a Virtual CFO",
    excerpt: "Discover how fractional CFO services can provide strategic financial insights without the full-time cost.",
    date: "May 15, 2026",
    category: "Advisory",
  },
]

export function Blog() {
  return (
    <section id="blog" className="py-16 md:py-24 lg:py-32 bg-background border-b border-border">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6 border-b border-border pb-6 md:pb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 md:w-12 h-[2px] bg-secondary"></div>
              <h2 className="text-[10px] md:text-xs font-semibold tracking-[0.2em] text-primary uppercase">Insights</h2>
            </div>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading font-medium text-primary tracking-tight">Latest from our Blog</h3>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Link href="#" className="inline-flex items-center text-primary font-medium hover:text-secondary transition-colors tracking-wide uppercase text-xs md:text-sm">
              View all articles <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {posts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer flex flex-col h-full"
            >
              <div className="h-48 md:h-56 w-full bg-muted mb-4 md:mb-6 overflow-hidden relative border border-border">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {/* Placeholder for actual image */}
                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/30 font-heading text-sm md:text-base">
                  <span className="font-medium">{post.category} Image</span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 md:gap-4 text-[10px] md:text-xs text-muted-foreground mb-3 md:mb-4 font-medium uppercase tracking-wider">
                <span className="px-2 md:px-3 py-1 bg-primary/5 text-primary border border-primary/10">{post.category}</span>
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3 text-secondary" /> {post.date}</span>
              </div>
              <h4 className="text-xl md:text-2xl font-heading font-medium mb-3 text-primary group-hover:text-secondary transition-colors line-clamp-2 leading-tight">
                {post.title}
              </h4>
              <p className="text-sm md:text-base text-muted-foreground line-clamp-3 font-light leading-relaxed mb-4 flex-1">
                {post.excerpt}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
