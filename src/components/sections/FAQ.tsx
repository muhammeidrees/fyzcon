"use client"

import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Do you only work with large corporations?",
    answer: "No! We specialize in empowering freelancers, solopreneurs, and SMEs. We have tailored solutions that fit the budget and requirements of independent professionals as well as growing startups."
  },
  {
    question: "How is FYZCON different from a traditional CA firm?",
    answer: "While we have seasoned CAs and experts on our team, we operate as a modern financial growth partner. We use technology for seamless communication, offer transparent pricing, and focus on strategic business growth rather than just backward-looking compliance."
  },
  {
    question: "What is a Virtual CFO?",
    answer: "A Virtual CFO provides high-level financial strategy, budgeting, forecasting, and advisory services on a part-time or fractional basis. You get the expertise of a Chief Financial Officer without the cost of a full-time executive."
  },
  {
    question: "How long does it take to register a Private Limited Company?",
    answer: "Typically, the entire process takes about 10-15 working days, subject to government processing times and prompt submission of required documents."
  },
  {
    question: "Do you handle GST filings?",
    answer: "Yes, we handle end-to-end GST compliance, including registration, monthly/quarterly filings, annual returns, and advisory."
  }
]

export function FAQ() {
  return (
    <section id="faq" className="py-32 bg-background border-b border-border">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-[2px] bg-secondary"></div>
              <h2 className="text-xs font-semibold tracking-widest text-primary uppercase">FAQ</h2>
              <div className="w-12 h-[2px] bg-secondary"></div>
            </div>
            <h3 className="text-4xl md:text-5xl font-heading font-medium text-primary tracking-tight">Common Questions</h3>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-border">
                <AccordionTrigger className="text-left font-heading font-medium text-lg hover:text-secondary transition-colors text-primary py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base font-light pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
