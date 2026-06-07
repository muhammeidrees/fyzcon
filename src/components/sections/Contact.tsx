"use client"

import { motion } from "framer-motion"
import { Send, Calendar, MessageSquare, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function Contact() {
  return (
    <section id="contact" className="py-32 bg-muted relative overflow-hidden border-b border-border">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-12">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-[2px] bg-secondary"></div>
              <h2 className="text-xs font-semibold tracking-widest text-primary uppercase">Get in touch</h2>
            </div>
            <h3 className="text-4xl md:text-5xl font-heading font-medium text-primary mb-6 tracking-tight">Let&apos;s build your empire.</h3>
            <p className="text-muted-foreground text-lg mb-10 max-w-md font-light leading-relaxed">
              Book a private consultation with our executive advisors. Confidentiality and precision guaranteed.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-14">
              <Button size="lg" className="rounded-none shadow-sm gap-2 uppercase tracking-wider font-semibold text-xs" onClick={() => window.open('https://wa.me/911234567890', '_blank')}>
                <MessageSquare size={16} />
                WhatsApp Advisory
              </Button>
              <Button size="lg" variant="outline" className="rounded-none gap-2 border-border text-primary hover:bg-background hover:text-secondary uppercase tracking-wider font-semibold text-xs transition-colors" onClick={() => window.open('https://calendly.com/', '_blank')}>
                <Calendar size={16} />
                Schedule Meeting
              </Button>
            </div>

            <div className="space-y-4 pt-8 border-t border-border">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-none bg-card border border-border flex items-center justify-center text-primary shadow-sm">
                  <Phone size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-widest mb-1">Direct Line</p>
                  <p className="text-lg font-heading font-medium text-primary">+91 98765 43210</p>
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
            <Card className="border-border shadow-lg bg-card rounded-none p-2 md:p-4">
              <CardHeader className="pb-8">
                <CardTitle className="text-2xl font-heading font-medium text-primary">Confidential Inquiry</CardTitle>
                <CardDescription className="text-base font-light">Direct your request to our senior partners.</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-5">
                  <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-widest text-primary">First Name</label>
                      <Input placeholder="John" className="bg-background rounded-none border-border focus-visible:ring-secondary" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-widest text-primary">Last Name</label>
                      <Input placeholder="Doe" className="bg-background rounded-none border-border focus-visible:ring-secondary" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-widest text-primary">Corporate Email</label>
                    <Input type="email" placeholder="john@company.com" className="bg-background rounded-none border-border focus-visible:ring-secondary" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-widest text-primary">Mandate Type</label>
                    <select className="flex h-10 w-full rounded-none border border-border bg-background px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-secondary disabled:cursor-not-allowed disabled:opacity-50">
                      <option>Taxation & Structuring</option>
                      <option>Cross-border Compliance</option>
                      <option>Virtual CFO / Board Advisory</option>
                      <option>M&A Due Diligence</option>
                      <option>Other Strategic Needs</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-widest text-primary">Brief Description</label>
                    <Textarea placeholder="Outline your requirements..." className="min-h-[120px] bg-background rounded-none border-border focus-visible:ring-secondary resize-none" />
                  </div>
                  <Button className="w-full rounded-none gap-2 uppercase tracking-widest font-semibold text-xs mt-4" size="lg">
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
