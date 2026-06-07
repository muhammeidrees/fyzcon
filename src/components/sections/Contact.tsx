"use client"

import { motion } from "framer-motion"
import { Send, Calendar, MessageSquare, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 lg:py-32 bg-muted relative overflow-hidden border-b border-border">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <div className="w-8 md:w-12 h-[2px] bg-secondary"></div>
              <h2 className="text-[10px] md:text-xs font-semibold tracking-widest text-primary uppercase">Get in touch</h2>
            </div>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading font-medium text-primary mb-4 md:mb-6 tracking-tight">Let&apos;s build your empire.</h3>
            <p className="text-muted-foreground text-base md:text-lg mb-8 md:mb-10 max-w-md font-light leading-relaxed">
              Book a private consultation with our executive advisors. Confidentiality and precision guaranteed.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10 md:mb-14">
              <Button size="lg" className="w-full sm:w-auto rounded-none shadow-sm gap-2 uppercase tracking-wider font-semibold text-[10px] md:text-xs" onClick={() => window.open('https://wa.me/911234567890', '_blank')}>
                <MessageSquare size={16} />
                WhatsApp Advisory
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-none gap-2 border-border text-primary hover:bg-background hover:text-secondary uppercase tracking-wider font-semibold text-[10px] md:text-xs transition-colors" onClick={() => window.open('https://calendly.com/', '_blank')}>
                <Calendar size={16} />
                Schedule Meeting
              </Button>
            </div>

            <div className="space-y-4 pt-6 md:pt-8 border-t border-border">
              <div className="flex items-center gap-4 md:gap-5">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-none bg-card border border-border flex items-center justify-center text-primary shadow-sm shrink-0">
                  <Phone size={20} strokeWidth={1.5} className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] md:text-xs text-muted-foreground font-semibold uppercase tracking-widest mb-1">Direct Line</p>
                  <p className="text-base md:text-lg font-heading font-medium text-primary">+91 98765 43210</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="border-border shadow-lg bg-card rounded-none p-4 md:p-6 lg:p-8">
              <CardHeader className="pb-6 md:pb-8 px-0">
                <CardTitle className="text-xl md:text-2xl font-heading font-medium text-primary">Confidential Inquiry</CardTitle>
                <CardDescription className="text-sm md:text-base font-light">Direct your request to our senior partners.</CardDescription>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <form className="space-y-4 md:space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                    <div className="space-y-2">
                      <label className="text-[10px] md:text-xs font-semibold uppercase tracking-widest text-primary">First Name</label>
                      <Input placeholder="John" className="bg-background rounded-none border-border focus-visible:ring-secondary h-10 md:h-12" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] md:text-xs font-semibold uppercase tracking-widest text-primary">Last Name</label>
                      <Input placeholder="Doe" className="bg-background rounded-none border-border focus-visible:ring-secondary h-10 md:h-12" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] md:text-xs font-semibold uppercase tracking-widest text-primary">Corporate Email</label>
                    <Input type="email" placeholder="john@company.com" className="bg-background rounded-none border-border focus-visible:ring-secondary h-10 md:h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] md:text-xs font-semibold uppercase tracking-widest text-primary">Mandate Type</label>
                    <select className="flex h-10 md:h-12 w-full rounded-none border border-border bg-background px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-secondary disabled:cursor-not-allowed disabled:opacity-50">
                      <option>Taxation & Structuring</option>
                      <option>Cross-border Compliance</option>
                      <option>Virtual CFO / Board Advisory</option>
                      <option>M&A Due Diligence</option>
                      <option>Other Strategic Needs</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] md:text-xs font-semibold uppercase tracking-widest text-primary">Brief Description</label>
                    <Textarea placeholder="Outline your requirements..." className="min-h-[100px] md:min-h-[120px] bg-background rounded-none border-border focus-visible:ring-secondary resize-none" />
                  </div>
                  <Button className="w-full rounded-none gap-2 uppercase tracking-widest font-semibold text-[10px] md:text-xs mt-4 md:mt-6 h-12" size="lg">
                    Submit Inquiry <Send size={16} />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
