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
    <section className="py-16 md:py-24 lg:py-32 bg-background border-b border-border">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-4 md:mb-6">
                <div className="w-8 md:w-12 h-[2px] bg-secondary" />
                <h2 className="text-[10px] md:text-xs font-semibold tracking-[0.2em] text-primary uppercase">Why FYZCON</h2>
              </div>
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading font-medium text-primary mb-6 md:mb-8 tracking-tight leading-[1.1]">
                Why Global Businesses Trust Our Advisory.
              </h3>
              <p className="text-muted-foreground text-base md:text-lg font-light leading-relaxed mb-6 md:mb-8">
                We go beyond traditional accounting. Our approach integrates deep regulatory knowledge with aggressive growth strategies, providing a fortified foundation for your enterprise to scale confidently.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-card p-6 md:p-10 lg:p-12 border border-border shadow-xl"
            >
              <ul className="space-y-4 md:space-y-6">
                {trustPillars.map((pillar, idx) => (
                  <motion.li 
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + (idx * 0.1) }}
                    className="flex items-center text-foreground group"
                  >
                    <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-secondary mr-3 md:mr-4 shrink-0 group-hover:scale-110 transition-transform duration-300 bg-background rounded-full shadow-sm" strokeWidth={1.5} />
                    <span className="text-base md:text-lg font-light tracking-wide group-hover:text-primary transition-colors duration-300">{pillar}</span>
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
