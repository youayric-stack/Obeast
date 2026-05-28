'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import Image from 'next/image'
import AnimatedText from './AnimatedText'

export default function ExteriorSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end 0.5'] })
  const rawInset = useTransform(scrollYProgress, [0, 1], [8, 0])
  const inset = useSpring(rawInset, { stiffness: 60, damping: 20, restDelta: 0.001 })
  const insetPercent = useTransform(inset, v => `${v}%`)
  const negativeInsetVw = useTransform(inset, v => `-${v}vw`)

  const textRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: scrollText } = useScroll({ target: textRef, offset: ['start end', 'end start'] })
  const textY = useTransform(scrollText, [0, 1], [0, 160])

  return (
    <section ref={sectionRef} className="relative" style={{ minHeight: '100dvh', background: '#F9FBFA' }}>

      <div style={{ minHeight: '100dvh' }}>
        <motion.div
          className="absolute inset-y-0 overflow-hidden"
          style={{ left: insetPercent, right: insetPercent }}
        >
          <motion.div
            className="absolute inset-y-0"
            style={{ left: negativeInsetVw, width: '100vw' }}
          >
            <Image
              src="/images/image-08.jpg"
              alt="Obeast — façade du restaurant"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-[#1c1a17]/55" />
          </motion.div>
        </motion.div>

        <div className="relative z-10 flex items-start justify-center px-8 md:px-16 pt-20 md:pt-32" style={{ minHeight: '100dvh' }}>
          <div className="max-w-[1400px] mx-auto w-full flex flex-col items-center text-center">
            <motion.div ref={textRef} className="max-w-[900px]" style={{ textAlign: 'center', y: textY, willChange: 'transform' }}>
              <AnimatedText delay={0}>
                <p className="font-sans mx-auto" style={{ color: '#F9FBFA', lineHeight: '2', fontSize: 'var(--exterior-font-size)' }}>
                  Un restaurant de quartier qui a choisi de ne pas se ressembler.<br />
                  Installé dans une ancienne boulangerie du 3e arrondissement,<br />
                  Obeast tient le cap depuis son premier service.<br />
                  Une adresse que l&apos;on garde pour soi — et qu&apos;on finit toujours par partager.
                </p>
              </AnimatedText>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
