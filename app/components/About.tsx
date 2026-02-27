'use client'
import { motion } from 'framer-motion'

export default function About() {
    const skills = [
        "Next.js & React",
        "Data Mining (C4.5)",
        "IoT & Smart Farming",
        "Android Studio",
        "Discord API / Bots",
        "PHP & MySQL",
        "Delphi 7",
        "UI/UX & HCI"
    ]

    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center bg-zinc-950 px-6 py-24">
        <div className="max-w-3xl w-full">
        
            <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-6">
            Behind the Code.
            </motion.h2>
        
            <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-zinc-400 mb-12 leading-relaxed">
            Mahasiswa tingkat akhir Teknik Informatika yang tertarik mengeksplorasi data, pengembangan sistem web, hingga automasi. Suka ngulik dan problem-solving, mulai dari nyusun algoritma klasifikasi sampai modifikasi bot untuk komunitas.
            </motion.p>

        <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
            <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-zinc-300 text-sm backdrop-blur-sm hover:bg-white/10 hover:text-white transition-colors cursor-default">
                    {skill}
                    </motion.div>
            ))}
        </div>
        
        </div>
    </section>
    )
}