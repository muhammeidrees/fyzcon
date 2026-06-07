"use client"

import * as React from "react"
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
  const [activeStep, setActiveStep] = React.useState(0)

  React.useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length)
    }, 2500) // Change active step every 2.5 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <section id="process" className="py-16 md:py-24 lg:py-32 bg-background border-b border-border">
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
              <h2 className="text-[10px] md:text-xs font-semibold tracking-[0.2em] text-primary uppercase">Methodology</h2>
              <div className="w-8 md:w-12 h-[2px] bg-secondary"></div>
            </div>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading font-medium text-primary tracking-tight">Our Process</h3>
          </motion.div>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Timeline Line */}
          <div className="hidden md:block absolute top-[45px] left-0 w-full h-[1px] bg-border z-0" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="flex flex-col items-center text-center cursor-pointer"
                onMouseEnter={() => setActiveStep(index)}
              >
                <div 
                  className={`w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center text-xl md:text-2xl font-heading font-medium mb-6 md:mb-8 transition-all duration-500 border ${
                    activeStep === index 
                      ? "bg-primary text-primary-foreground border-primary shadow-lg scale-110" 
                      : "bg-card text-primary border-border shadow-sm"
                  }`}
                >
                  {step.number}
                </div>
                <h4 className="text-lg md:text-xl font-heading font-medium text-primary mb-3 md:mb-4">{step.title}</h4>
                <p className="text-muted-foreground text-xs md:text-sm font-light leading-relaxed px-2 md:px-0 max-w-xs">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
