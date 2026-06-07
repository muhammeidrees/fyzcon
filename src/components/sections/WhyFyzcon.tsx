"use client"

import { motion } from "framer-motion"
import { ShieldCheck, IndianRupee, Zap, HeadphonesIcon, Cpu, TrendingUp } from "lucide-react"

const reasons = [
  {
    title: "Experienced Experts",
    description: "Our team consists of seasoned CAs, CSs, and financial advisors.",
    icon: ShieldCheck,
  },
  {
    title: "Transparent Pricing",
    description: "No hidden fees. Crystal clear pricing models for all services.",
    icon: IndianRupee,
  },
  {
    title: "Fast Turnaround",
    description: "Streamlined processes to ensure your work is done efficiently.",
    icon: Zap,
  },
  {
    title: "Dedicated Support",
    description: "A dedicated relationship manager for your business needs.",
    icon: HeadphonesIcon,
  },
  {
    title: "Technology Driven",
    description: "Modern tech stack for seamless document sharing and tracking.",
    icon: Cpu,
  },
  {
    title: "Business Growth Focused",
    description: "We don't just do compliance; we actively help you scale.",
    icon: TrendingUp,
  },
]

export function WhyFyzcon() {
  return (
    <section className="py-24 bg-background overflow-hidden relative border-b border-border">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          
          <div className="w-full md:w-1/3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-xs font-semibold tracking-widest text-primary uppercase mb-3">Why Choose Us</h2>
              <h3 className="text-3xl md:text-4xl font-heading font-medium text-primary mb-6 leading-tight">Built for Modern Businesses</h3>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed font-light">
                We blend deep financial expertise with modern technology to deliver an unparalleled service experience, setting the standard for professional advisory.
              </p>
              <div className="w-20 h-1 bg-secondary" />
            </motion.div>
          </div>

          <div className="w-full md:w-2/3">
            <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
              {reasons.map((reason, index) => {
                const Icon = reason.icon
                return (
                  <motion.div
                    key={reason.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="p-6 border border-border bg-card hover:border-border/80 hover:shadow-md transition-all duration-300 group"
                  >
                    <div className="h-10 w-10 bg-primary/5 flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300 rounded-sm">
                      <Icon size={20} strokeWidth={1.5} />
                    </div>
                    <h4 className="text-lg font-heading font-medium text-primary mb-2 transition-colors duration-300">{reason.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed font-light">{reason.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  )
}
