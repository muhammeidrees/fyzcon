"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const testimonials = [
  {
    name: "Arjun Nair",
    role: "Founder, TechScale",
    content: "FYZCON completely transformed how we handle our compliance. Their virtual CFO service gave us the financial clarity we needed to secure our seed funding.",
    initials: "AN"
  },
  {
    name: "Priya Sharma",
    role: "Freelance Designer",
    content: "As a freelancer, taxes were always a nightmare. FYZCON made the entire GST registration and filing process seamless. Highly recommended!",
    initials: "PS"
  },
  {
    name: "Mohammed Rafi",
    role: "CEO, RetailMax",
    content: "The best financial advisory firm I've worked with. Their team is proactive, knowledgeable, and always available to answer our queries.",
    initials: "MR"
  },
]

export function Testimonials() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-background border-b border-border overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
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
              <h2 className="text-[10px] md:text-xs font-semibold tracking-widest text-primary uppercase">Testimonials</h2>
              <div className="w-8 md:w-12 h-[2px] bg-secondary"></div>
            </div>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading font-medium text-primary tracking-tight">Trusted by Entrepreneurs</h3>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="basis-full md:basis-1/2 lg:basis-1/2">
                  <div className="p-2 h-full">
                    <div className="relative p-8 md:p-10 border border-border bg-card shadow-sm h-full flex flex-col group hover:shadow-md hover:border-border/80 transition-all duration-300">
                      <Quote className="absolute top-6 right-6 md:top-8 md:right-8 text-muted w-10 h-10 md:w-12 md:h-12 transition-colors duration-300 group-hover:text-primary/10" />
                      <p className="text-sm md:text-base text-muted-foreground font-light leading-relaxed mb-6 md:mb-8 flex-1 relative z-10">
                        &quot;{testimonial.content}&quot;
                      </p>
                      <div className="flex items-center gap-4 md:gap-5 pt-6 border-t border-border mt-auto">
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/5 flex items-center justify-center text-primary font-heading font-medium text-base md:text-lg rounded-sm group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300 shrink-0">
                          {testimonial.initials}
                        </div>
                        <div>
                          <h5 className="text-sm md:text-base font-heading font-medium text-primary tracking-wide">{testimonial.name}</h5>
                          <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-widest mt-1">{testimonial.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center mt-8 md:mt-12 gap-4">
              <CarouselPrevious className="static transform-none bg-card border-border hover:bg-muted hover:text-primary" />
              <CarouselNext className="static transform-none bg-card border-border hover:bg-muted hover:text-primary" />
            </div>
          </Carousel>
        </motion.div>
      </div>
    </section>
  )
}
