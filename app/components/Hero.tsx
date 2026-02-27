'use client'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function Hero() {
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
    })

  // Logika Parallax: Teks turun lebih cepat (50%) daripada background (20%)
    const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])

    return (
    <div ref={ref} className="relative h-screen overflow-hidden flex items-center justify-center bg-zinc-950">
      {/* Background Layer (Bisa diganti gambar nanti) */}
      <motion.div 
        style={{ y: bgY }} 
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072')] bg-cover bg-center opacity-20" 
      />
      
      {/* Text Layer */}
      <motion.div style={{ y: textY }} className="relative z-10 text-center px-4">
        <h1 className="text-6xl md:text-8xl font-extrabold text-white tracking-tighter mb-4">
          INFORMATICS <br/> <span className="text-zinc-500">ENGINEER.</span>
        </h1>
        <p className="text-xl text-zinc-400 max-w-lg mx-auto">
          Crafting systems, analyzing data, and building digital experiences.
        </p>
      </motion.div>
    </div>
  )
}