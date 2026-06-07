"use client"

import { motion } from "framer-motion"

export function About() {
  return (
    <section id="about" className="py-16 md:py-24 lg:py-32 bg-muted text-foreground relative overflow-hidden border-b border-border">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 skew-x-12 translate-x-32" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 md:gap-16 lg:gap-24 items-center">
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5"
            >
              <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8">
                <div className="w-8 md:w-12 h-[2px] bg-secondary" />
                <h2 className="text-[10px] md:text-xs font-semibold tracking-[0.2em] text-primary uppercase">Corporate Profile</h2>
              </div>
              
              <h3 className="text-3xl md:text-5xl lg:text-6xl font-heading font-medium leading-[1.1] text-foreground tracking-tight">
                Architecting <br className="hidden md:block" />
                Financial <br className="hidden md:block" />
                <span className="italic font-normal text-primary">Excellence.</span>
              </h3>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-7"
            >
              <div className="prose prose-lg max-w-none font-light leading-relaxed text-muted-foreground">
                <p className="text-lg md:text-xl lg:text-2xl text-foreground font-medium mb-6 md:mb-8 leading-snug">
                  FYZCON is a premier advisory firm empowering global enterprises through authoritative taxation, regulatory compliance, and strategic financial foresight.
                </p>
                <div className="grid sm:grid-cols-2 gap-8 md:gap-10 pt-6 md:pt-8 border-t border-border mt-8 md:mt-12">
                  <div>
                    <h4 className="text-base md:text-lg font-heading font-semibold mb-3 md:mb-4 text-primary uppercase tracking-wider">Our Mandate</h4>
                    <p className="text-sm md:text-base leading-relaxed text-muted-foreground">
                      To engineer sophisticated financial frameworks that allow executives to focus exclusively on operational scale and market dominance, insulated from regulatory friction.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-base md:text-lg font-heading font-semibold mb-3 md:mb-4 text-primary uppercase tracking-wider">Our Trajectory</h4>
                    <p className="text-sm md:text-base leading-relaxed text-muted-foreground">
                      Establishing the global gold standard for executive-level financial consulting, marrying deep institutional knowledge with aggressive growth strategies.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
            
          </div>
        </div>
      </div>
    </section>
  )
}
