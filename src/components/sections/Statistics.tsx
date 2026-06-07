"use client"

import { motion, useInView } from "framer-motion"
import { useEffect, useState, useRef } from "react"

function Counter({ from, to, duration = 2, suffix = "" }: { from: number; to: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(from)
  const nodeRef = useRef<HTMLSpanElement>(null)
  const inView = useInView(nodeRef, { once: true })

  useEffect(() => {
    if (inView) {
      let startTime: number
      let animationFrame: number

      const updateCount = (timestamp: number) => {
        if (!startTime) startTime = timestamp
        const progress = (timestamp - startTime) / (duration * 1000)

        if (progress < 1) {
          setCount(Math.floor(from + (to - from) * progress))
          animationFrame = requestAnimationFrame(updateCount)
        } else {
          setCount(to)
        }
      }

      animationFrame = requestAnimationFrame(updateCount)
      return () => cancelAnimationFrame(animationFrame)
    }
  }, [inView, from, to, duration])

  return <span ref={nodeRef}>{count}{suffix}</span>
}

const stats = [
  { value: 500, suffix: "+", label: "Clients Served" },
  { value: 1000, suffix: "+", label: "Tax Filings" },
  { value: 250, suffix: "+", label: "Business Registrations" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
]

export function Statistics() {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center justify-center p-6 border border-primary-foreground/10 rounded-2xl bg-primary-foreground/5 backdrop-blur-sm"
            >
              <h4 className="text-4xl md:text-5xl font-bold mb-2 text-accent">
                <Counter from={0} to={stat.value} suffix={stat.suffix} />
              </h4>
              <p className="text-primary-foreground/80 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
