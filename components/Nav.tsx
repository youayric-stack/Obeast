'use client'
import { motion } from 'framer-motion'

export default function Nav() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.4 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/75 backdrop-blur-md"
    >
      <div className="relative flex items-center px-8 md:px-14 h-20">

        {/* Mobile layout */}
        <div className="flex md:hidden w-full justify-center items-center gap-10">
          <a href="#hero" className="flex items-center gap-2">
            <svg width="36" height="36" viewBox="0 0 22 22" fill="none" className="text-[#0d1b3e]">
              <circle cx="11" cy="11" r="10" stroke="currentColor" strokeWidth="0.8" />
            </svg>
            <span className="font-serif font-bold text-lg tracking-[0.45em] uppercase text-[#0d1b3e]">
              beast
            </span>
          </a>
          <a
            href="#menu"
            className="font-serif font-bold text-lg tracking-[0.25em] uppercase text-[#0d1b3e]"
          >
            La carte
          </a>
        </div>

        {/* Desktop layout */}
        <div className="hidden md:flex flex-1" />

        <motion.a
          href="#hero"
          style={{ x: '-50%' }}
          whileHover={{ scale: 1.13 }}
          transition={{ type: 'spring', stiffness: 280, damping: 18 }}
          className="absolute left-1/2 z-10 hidden md:flex items-center gap-2"
        >
          <svg width="44" height="44" viewBox="0 0 22 22" fill="none" className="text-[#0d1b3e]">
            <circle cx="11" cy="11" r="10" stroke="currentColor" strokeWidth="0.8" />
          </svg>
          <span className="font-serif font-semibold text-3xl tracking-[0.45em] uppercase text-[#0d1b3e]">
            beast
          </span>
        </motion.a>

        <div className="hidden md:flex flex-1 items-center justify-end gap-8 -translate-x-10">
          <motion.a
            href="#menu"
            whileHover={{ scale: 1.18 }}
            transition={{ type: 'spring', stiffness: 280, damping: 18 }}
            className="font-sans font-medium text-sm tracking-[0.25em] uppercase text-[#0d1b3e]/70 hover:text-[#0d1b3e] transition-colors duration-300"
          >
            La carte
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.18 }}
            transition={{ type: 'spring', stiffness: 280, damping: 18 }}
            className="font-sans font-medium text-sm tracking-[0.25em] uppercase text-[#0d1b3e]/70 hover:text-[#0d1b3e] transition-colors duration-300"
          >
            Réservation
          </motion.a>
        </div>

      </div>
    </motion.header>
  )
}
