import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function AboutSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref as any} className="bg-black pt-32 md:pt-44 pb-10 md:pb-14 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.03)_0%,_transparent_70%)] pointer-events-none" />

        <motion.p animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 20 }} transition={{ duration: 0.6 }} className="text-white/40 text-sm tracking-widest uppercase">About Us</motion.p>

        <motion.h2 animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 40 }} transition={{ duration: 0.8, delay: 0.1 }} className="text-4xl md:text-6xl lg:text-7xl text-white leading-[1.1] tracking-tight mt-6">
          <span className="instrument-italic text-white/60">Pioneering then ideas</span>
          <br className="hidden md:block" />
          <span className="instrument-italic text-white/60">minds that then create, build, and inspire.</span>
        </motion.h2>
      </div>
    </section>
  )
}
