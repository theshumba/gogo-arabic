import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'

const CARD1 = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4'
const CARD2 = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260324_151826_c7218672-6e92-402c-9e45-f1e0f454bdc4.mp4'

function Card({ src, tag, title, desc, delay = 0 }:{src:string;tag:string;title:string;desc:string;delay?:number}){
  return (
    <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay }} className="liquid-glass rounded-3xl overflow-hidden group">
      <div className="aspect-video overflow-hidden">
        <video className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={src} muted autoPlay loop playsInline preload="auto" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
      </div>
      <div className="p-6 md:p-8">
        <div className="flex items-center justify-between">
          <div className="text-white/40 text-xs tracking-widest uppercase">{tag}</div>
          <div className="liquid-glass rounded-full p-2"><ArrowUpRight size={16} /></div>
        </div>
        <h4 className="text-white text-xl md:text-2xl mb-3 tracking-tight">{title}</h4>
        <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  )
}

export default function ServicesSection(){
  return (
    <section className="bg-black py-28 md:py-40 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-3xl md:text-5xl text-white tracking-tight">What we do</h3>
          <div className="hidden md:block text-white/40 text-sm">Our services</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <Card src={CARD1} tag="Strategy" title="Research & Insight" desc="We dig deep into data, culture, and human behavior to surface the insights that drive meaningful, lasting change." delay={0} />
          <Card src={CARD2} tag="Craft" title="Design & Execution" desc="From concept to launch, we obsess over every detail to deliver experiences that feel effortless and look extraordinary." delay={0.15} />
        </div>
      </div>
    </section>
  )
}
