"use client"

import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"

const trustPillars = [
  "Strategic Financial Expertise",
  "End-to-End Compliance",
  "Personalized Advisory",
  "Transparent Processes",
  "Growth-Focused Solutions",
  "Dedicated Relationship Support"
]

export function Trust() {
  return (
    <section className="py-32 bg-background border-b border-border">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-[2px] bg-secondary" />
                <h2 className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Why FYZCON</h2>
              </div>
              <h3 className="text-4xl md:text-5xl font-heading font-medium text-primary mb-8 tracking-tight leading-[1.1]">
                Why Global Businesses Trust Our Advisory.
              </h3>
              <p className="text-muted-foreground text-lg font-light leading-relaxed mb-8">
                We go beyond traditional accounting. Our approach integrates deep regulatory knowledge with aggressive growth strategies, providing a fortified foundation for your enterprise to scale confidently.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-card p-10 md:p-12 border border-border shadow-xl"
            >
              <ul className="space-y-6">
                {trustPillars.map((pillar, idx) => (
                  <motion.li 
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + (idx * 0.1) }}
                    className="flex items-center text-foreground group"
                  >
                    <CheckCircle2 className="w-6 h-6 text-secondary mr-4 shrink-0 group-hover:scale-110 transition-transform duration-300 bg-background rounded-full shadow-sm" strokeWidth={1.5} />
                    <span className="text-lg font-light tracking-wide group-hover:text-primary transition-colors duration-300">{pillar}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            
          </div>
        </div>
      </div>
    </section>
  )
}
