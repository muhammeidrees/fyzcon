"use client"

import { motion } from "framer-motion"
import { ArrowRight, Activity } from "lucide-react"
import { Button } from "@/components/ui/button"

export function FinancialHealthHook() {
  return (
    <section className="py-12 md:py-16 lg:py-20 bg-primary border-y-4 border-secondary relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-16 pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center md:text-left"
          >
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <Activity className="text-secondary w-5 h-5 md:w-6 md:h-6" />
              <h2 className="text-xs md:text-sm font-semibold tracking-widest text-secondary uppercase">Free Assessment</h2>
            </div>
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-heading font-medium text-white tracking-tight leading-tight max-w-2xl mx-auto md:mx-0">
              Let&apos;s check the financial health of your company.
            </h3>
            <p className="text-white/70 mt-4 text-sm md:text-base lg:text-lg font-light max-w-xl mx-auto md:mx-0">
              Identify leakages, optimize tax structures, and uncover hidden growth opportunities with our expert diagnostic review.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="shrink-0 w-full md:w-auto"
          >
            <Button size="lg" className="w-full md:w-auto bg-secondary text-primary hover:bg-white hover:text-primary rounded-none font-semibold uppercase tracking-wider text-xs md:text-sm px-6 md:px-8 py-5 md:py-6 h-auto shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300">
              Start Free Assessment <ArrowRight className="ml-2 md:ml-3 w-4 h-4 md:w-5 md:h-5" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
