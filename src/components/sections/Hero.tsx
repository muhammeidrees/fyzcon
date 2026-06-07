"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative bg-background pt-32 pb-16 md:pt-40 md:pb-24 lg:pt-48 lg:pb-32 overflow-hidden border-b border-border">
      <div className="container relative z-10 mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-3 w-fit mx-auto lg:mx-0 mt-8 lg:mt-0">
              <div className="w-8 h-[2px] bg-secondary"></div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Premium Advisory Firm</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-[4.5rem] font-heading font-medium text-primary leading-[1.1] tracking-tight">
              Finance.<br />
              Compliance.<br />
              <span className="italic font-normal text-primary">Growth.</span>
            </h1>

            {/* Gold Accent Line */}
            <div className="w-24 md:w-32 h-[3px] bg-secondary mx-auto lg:mx-0 mt-2"></div>
            
            <p className="text-base md:text-xl text-muted-foreground max-w-[540px] mx-auto lg:mx-0 leading-relaxed font-light mt-4">
              Helping businesses build strong financial foundations through expert taxation, accounting, compliance, registration, and advisory services.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-6 w-full sm:w-auto">
              <Link href="#contact" className="w-full sm:w-auto">
                <Button size="lg" className="w-full rounded-none bg-primary text-primary-foreground hover:bg-secondary shadow-md hover:shadow-lg px-8 md:px-10 h-14 md:h-16 text-sm md:text-base tracking-wide group transition-all duration-300">
                  Book Consultation
                  <ArrowRight className="ml-3 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="#services" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="w-full rounded-none border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground h-14 md:h-16 px-8 md:px-10 text-sm md:text-base tracking-wide transition-all duration-300">
                  Explore Services
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Corporate Image Layout */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative lg:h-[700px] w-full flex items-center justify-center mt-8 lg:mt-0"
          >
            <div className="relative w-full aspect-[4/5] md:aspect-[3/4] lg:aspect-[4/5] max-w-md lg:max-w-none mx-auto">
              {/* Primary Image Placeholder (Unsplash) */}
              <div className="absolute inset-0 bg-card overflow-hidden shadow-2xl border border-border">
                <img 
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                  alt="Executive financial consulting" 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>
              
              {/* Gold Accent Elements */}
              <div className="absolute -bottom-4 -left-4 w-1/3 md:w-1/2 h-1/3 md:h-1/2 border-l border-b border-secondary -z-10" />
              <div className="absolute -top-4 -right-4 w-1/3 md:w-1/2 h-1/3 md:h-1/2 border-t border-r border-secondary -z-10" />

              {/* Minimal Trust Badge */}
              <div className="absolute -left-4 md:-left-6 bottom-8 md:bottom-12 bg-white p-6 md:p-8 shadow-xl border border-border flex flex-col gap-2 z-20 w-48 md:w-64">
                <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-secondary/10 flex items-center justify-center mb-1 md:mb-2">
                  <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-secondary shadow-sm" />
                </div>
                <p className="text-2xl md:text-3xl font-heading font-medium text-primary">Global</p>
                <p className="text-[10px] md:text-xs font-semibold text-muted-foreground uppercase tracking-widest leading-relaxed">Trusted Advisory</p>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  )
}
