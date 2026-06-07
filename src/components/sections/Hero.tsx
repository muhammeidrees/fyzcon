"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative bg-background pt-32 pb-24 md:pt-48 md:pb-32 overflow-hidden border-b border-border">
      <div className="container relative z-10 mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-3 w-fit mx-auto lg:mx-0">
              <div className="w-8 h-[2px] bg-secondary"></div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Premium Advisory Firm</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-medium text-primary leading-[1.1] tracking-tight">
              Finance.<br />
              Compliance.<br />
              <span className="italic font-normal text-primary">Growth.</span>
            </h1>

            {/* Gold Accent Line */}
            <div className="w-32 h-[3px] bg-secondary mx-auto lg:mx-0 mt-2"></div>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-[540px] mx-auto lg:mx-0 leading-relaxed font-light mt-4">
              Helping businesses build strong financial foundations through expert taxation, accounting, compliance, registration, and advisory services.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start mt-6">
              <Link href="#contact">
                <Button size="lg" className="rounded-none bg-primary text-primary-foreground hover:bg-secondary shadow-md hover:shadow-lg px-10 h-16 text-base tracking-wide group transition-all duration-300">
                  Book Consultation
                  <ArrowRight className="ml-3 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="#services">
                <Button size="lg" variant="outline" className="rounded-none border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground h-16 px-10 text-base tracking-wide transition-all duration-300">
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
            className="relative lg:h-[700px] w-full flex items-center justify-center"
          >
            <div className="relative w-full aspect-[4/5] md:aspect-[3/4] lg:aspect-[4/5]">
              {/* Primary Image Placeholder (Unsplash) */}
              <div className="absolute inset-0 bg-card overflow-hidden shadow-2xl border border-border">
                <img 
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                  alt="Executive financial consulting" 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              
              {/* Gold Accent Elements */}
              <div className="absolute -bottom-4 -left-4 w-1/2 h-1/2 border-l border-b border-secondary -z-10" />
              <div className="absolute -top-4 -right-4 w-1/2 h-1/2 border-t border-r border-secondary -z-10" />

              {/* Minimal Trust Badge */}
              <div className="absolute -left-6 bottom-12 bg-white p-8 shadow-xl border border-border hidden md:flex flex-col gap-2 z-20 w-64">
                <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center mb-2">
                  <div className="w-2 h-2 rounded-full bg-secondary shadow-sm" />
                </div>
                <p className="text-3xl font-heading font-medium text-primary">Global</p>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest leading-relaxed">Trusted Financial Advisory</p>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  )
}
