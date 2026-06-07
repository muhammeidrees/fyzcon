"use client"

import { motion } from "framer-motion"
import { Users, Briefcase, Laptop, Award, Store } from "lucide-react"

const audiences = [
  { name: "Freelancers & Consultants", icon: Users },
  { name: "Solopreneurs & Startups", icon: Briefcase },
  { name: "Digital Creators", icon: Laptop },
  { name: "Coaches", icon: Award },
  { name: "SMEs", icon: Store },
]

export function WhoWeServe() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-muted border-b border-border">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 md:w-12 h-[2px] bg-secondary"></div>
              <h2 className="text-[10px] md:text-xs font-semibold tracking-[0.2em] text-primary uppercase">Who We Serve</h2>
              <div className="w-8 md:w-12 h-[2px] bg-secondary"></div>
            </div>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading font-medium text-primary tracking-tight">Partnering with Ambitious Minds</h3>
          </motion.div>
        </div>

        <div className="flex flex-col md:flex-row flex-wrap justify-center gap-4 md:gap-6">
          {audiences.map((audience, index) => {
            const Icon = audience.icon
            return (
              <motion.div
                key={audience.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-center justify-center md:justify-start gap-4 px-6 md:px-8 py-4 md:py-5 bg-card border border-border shadow-sm hover:border-border/80 hover:shadow-md transition-all cursor-default group rounded-none w-full md:w-auto"
              >
                <div className="text-primary group-hover:text-secondary transition-colors">
                  <Icon size={20} md:size={24} strokeWidth={1.5} className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <span className="font-light text-primary tracking-wide text-sm md:text-base">{audience.name}</span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
