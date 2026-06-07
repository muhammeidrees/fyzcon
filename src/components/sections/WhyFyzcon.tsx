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
    <section className="py-16 md:py-24 lg:py-32 bg-background overflow-hidden relative border-b border-border">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center lg:items-start">
          
          <div className="w-full lg:w-1/3 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center lg:items-start"
            >
              <div className="flex items-center gap-3 mb-4 md:mb-6">
                <div className="w-8 md:w-12 h-[2px] bg-secondary hidden lg:block"></div>
                <h2 className="text-[10px] md:text-xs font-semibold tracking-[0.2em] text-primary uppercase">Why Choose Us</h2>
                <div className="w-8 md:w-12 h-[2px] bg-secondary lg:hidden"></div>
              </div>
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading font-medium text-primary mb-4 md:mb-6 leading-tight tracking-tight">Built for Modern Businesses</h3>
              <p className="text-muted-foreground text-base md:text-lg mb-6 md:mb-8 leading-relaxed font-light max-w-2xl">
                We blend deep financial expertise with modern technology to deliver an unparalleled service experience, setting the standard for professional advisory.
              </p>
              <div className="w-16 md:w-20 h-1 bg-secondary" />
            </motion.div>
          </div>

          <div className="w-full lg:w-2/3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              {reasons.map((reason, index) => {
                const Icon = reason.icon
                return (
                  <motion.div
                    key={reason.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="p-6 md:p-8 border border-border bg-card hover:border-border/80 hover:shadow-md transition-all duration-300 group rounded-none flex flex-col h-full"
                  >
                    <div className="h-10 w-10 md:h-12 md:w-12 bg-primary/5 flex items-center justify-center text-primary mb-4 md:mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300 rounded-none shrink-0">
                      <Icon size={20} strokeWidth={1.5} className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <h4 className="text-lg md:text-xl font-heading font-medium text-primary mb-2 transition-colors duration-300 tracking-tight">{reason.title}</h4>
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-light flex-1">{reason.description}</p>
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
