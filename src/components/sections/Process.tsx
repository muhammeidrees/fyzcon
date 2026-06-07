"use client"

import { motion } from "framer-motion"

const steps = [
  {
    number: "01",
    title: "Consultation",
    description: "We understand your business, current financial standing, and future goals through an in-depth consultation.",
  },
  {
    number: "02",
    title: "Planning",
    description: "Our experts design a custom roadmap for your tax, compliance, or business formation needs.",
  },
  {
    number: "03",
    title: "Processing",
    description: "We execute the plan efficiently, handling all the paperwork and filings with absolute precision.",
  },
  {
    number: "04",
    title: "Growth",
    description: "With compliance secured, we provide ongoing advisory to help you scale your business safely.",
  },
]

export function Process() {
  return (
    <section id="process" className="py-32 bg-background border-b border-border">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-[2px] bg-secondary"></div>
              <h2 className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Methodology</h2>
              <div className="w-12 h-[2px] bg-secondary"></div>
            </div>
            <h3 className="text-4xl md:text-5xl font-heading font-medium text-primary tracking-tight">Our Process</h3>
          </motion.div>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Timeline Line */}
          <div className="hidden md:block absolute top-[45px] left-0 w-full h-[1px] bg-border z-0" />

          <div className="grid md:grid-cols-4 gap-12 md:gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 rounded-full bg-card border border-border flex items-center justify-center text-2xl font-heading font-medium text-primary mb-8 shadow-sm group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-lg group-hover:border-primary transition-all duration-500">
                  {step.number}
                </div>
                <h4 className="text-xl font-heading font-medium text-primary mb-4">{step.title}</h4>
                <p className="text-muted-foreground text-sm font-light leading-relaxed px-2">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
