'use client'
import {motion, useScroll, useTransform} from 'framer-motion'
import {useRef} from 'react'

export default function HorizontalProjects() {
    const targetRef = useRef(null)
    // buat prog scroll di area section doang
    const {scrollYProgress} = useScroll({
        target: targetRef,
    })

    const x = useTransform(scrollYProgress, [0,1], ["1%", "-75%"])

        return (
            <section ref={targetRef} className="relative h-[300vh] bg-zinc-950">
                <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                    <motion.div style={{ x }} className="flex gap-8 px-8">
                        <Card title="Slot Project 1" color="bg-blue-900"/>
                        <Card title="Slot Project 2" color="bg-blue-900"/>
                        <Card title="Slot Project 3" color="bg-blue-900"/>
                        <Card title="Slot Project 4" color="bg-blue-900"/>
                    </motion.div>
                </div>
            </section>
        )
}

function Card({title, color}: {title: string, color: string}) {
    return (
        <div className={'group relative h-[450px] w-[700px] overflow-hiddne rounded-3xl ${color} flex items-center justify-center border border-white/10'}>
            <h2 className="text-4xl font-bold text-white/50">{title}</h2>
            <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"/>
        </div>
    )
}