"use client"

import { motion } from "framer-motion"
import { Building2, Calculator, FileText, LineChart, ArrowRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  {
    title: "Tax & Compliance",
    description: "Comprehensive tax planning and regulatory compliance management for corporations and high-net-worth individuals.",
    icon: FileText,
    features: ["Corporate Tax Planning", "Regulatory Compliance", "GST & Indirect Tax", "Audit Representation"],
  },
  {
    title: "Business Formation",
    description: "Strategic structuring and incorporation services to optimize liability and tax efficiency.",
    icon: Building2,
    features: ["Corporate Restructuring", "LLP & Pvt Ltd Setup", "Cross-Border Entities", "Governance Advisory"],
  },
  {
    title: "Accounting & CFO",
    description: "Executive financial leadership providing strategic oversight, cash flow modeling, and performance metrics.",
    icon: Calculator,
    features: ["Strategic Financial Modeling", "Board Reporting", "Treasury Management", "Capital Allocation"],
  },
  {
    title: "Business Advisory",
    description: "Data-driven consulting to accelerate market expansion, operational efficiency, and enterprise valuation.",
    icon: LineChart,
    features: ["M&A Due Diligence", "Market Entry Strategy", "Valuation Analysis", "Risk Management"],
  },
]

export function Services() {
  return (
    <section id="services" className="py-16 md:py-24 lg:py-32 bg-background border-b border-border">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-4xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 md:w-12 h-[2px] bg-secondary"></div>
              <h2 className="text-[10px] md:text-xs font-semibold tracking-[0.2em] text-primary uppercase">Expertise</h2>
              <div className="w-8 md:w-12 h-[2px] bg-secondary"></div>
            </div>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading font-medium text-foreground mb-4 md:mb-6 tracking-tight">Our Core Services</h3>
            <p className="text-base md:text-lg lg:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl px-4 md:px-0">
              Delivering strategic foresight and rigorous financial discipline for enterprises demanding excellence.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                className="group h-full flex flex-col"
              >
                <Card className="h-full flex flex-col border border-border bg-card shadow-sm hover:shadow-xl hover:border-border/50 hover:-translate-y-2 transition-all duration-500 rounded-none relative overflow-hidden">
                  {/* Hover Gold Accent Line */}
                  <div className="absolute top-0 left-0 w-full h-[3px] bg-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  
                  <CardHeader className="pb-6 pt-8 md:pt-10 px-6 md:px-8">
                    <div className="mb-6 md:mb-8 text-primary group-hover:scale-110 transition-transform duration-500 origin-left">
                      <Icon size={32} md:size={36} strokeWidth={1.5} className="w-8 h-8 md:w-9 md:h-9" />
                    </div>
                    <CardTitle className="text-xl md:text-2xl font-heading font-medium text-primary mb-3 md:mb-4 tracking-tight">{service.title}</CardTitle>
                    <CardDescription className="text-sm md:text-base text-muted-foreground leading-relaxed font-light">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="px-6 md:px-8 pb-8 md:pb-10 flex flex-col flex-1">
                    <ul className="space-y-3 md:space-y-4 mb-8 flex-1">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center text-xs md:text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                          <div className="w-1.5 h-1.5 rounded-none bg-border group-hover:bg-secondary mr-3 md:mr-4 shrink-0 transition-colors duration-300" />
                          <span className="font-light tracking-wide">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center text-xs md:text-sm font-medium tracking-wider text-primary group-hover:text-secondary transition-colors duration-300 uppercase mt-auto pt-4 border-t border-border">
                      Learn More
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
