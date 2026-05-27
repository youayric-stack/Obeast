'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import ImageReveal from './ImageReveal'

export default function InteriorSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section className="px-4 md:px-16 py-20 md:py-32" style={{ background: '#1c1a17' }}>
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">

          {/* Left — texte */}
          <div ref={ref} className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="flex items-center whitespace-nowrap" style={{ fontSize: '13vw', gap: '0.18em' }}>
                <svg
                  viewBox="0 0 22 22"
                  fill="none"
                  className="text-white flex-shrink-0"
                  style={{ width: '0.88em', height: '0.88em' }}
                >
                  <circle cx="11" cy="11" r="10" stroke="currentColor" strokeWidth="0.8" />
                </svg>
                <span className="font-serif font-semibold leading-none text-white uppercase" style={{ letterSpacing: '0.2em' }}>
                  beast
                </span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
            >
              <p className="font-serif font-semibold leading-none text-white uppercase whitespace-nowrap"
                style={{ fontSize: '13vw', letterSpacing: '0.2em', marginLeft: '0.53em' }}>
                Paris
              </p>
            </motion.div>
          </div>

          {/* Right — image */}
          <div style={{ marginLeft: '-8rem', paddingRight: '3.5rem' }}>
            <ImageReveal
              src="/images/image-09.jpg"
              alt="Salle du restaurant Obeast"
              className="aspect-[3/4] w-[110%]"
              delay={0.2}
              overlayColor="#1c1a17"
              wipeFrom="bottom"
            />
          </div>

        </div>
      </div>
    </section>
  )
}
