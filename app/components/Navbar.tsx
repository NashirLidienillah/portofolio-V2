'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Navbar() {
    const navItems = [
        { name: 'Home', url: '#home' },
        { name: 'Projects', url: '#projects' },
        { name: 'About', url: '#about' },
        ]


        return (
            <motion.nav 
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="fixed top-0 z-50 w-full flex justify-center py-6 pointer-events-none">
            <div className="flex gap-6 rounded-full bg-white/5 border border-white/10 px-6 py-3 backdrop-blur-md pointer-events-auto">
            {navItems.map((item) => (
                <Link 
                key={item.name} 
                href={item.url}
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                    {item.name}
                </Link>
        ))}
        </div>
    </motion.nav>
    )
}