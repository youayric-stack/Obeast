'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import ImageReveal from './ImageReveal'
import AnimatedTitle from './AnimatedTitle'
import AnimatedText from './AnimatedText'


function DezoomImage({ src, alt, naturalWidth, naturalHeight, className, delay }: {
  src: string; alt: string; naturalWidth: number; naturalHeight: number; className?: string; delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rawScale = useTransform(scrollYProgress, [0, 0.6], [1.18, 1.0])
  const scale = useSpring(rawScale, { stiffness: 60, damping: 20, restDelta: 0.0001 })

  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ''}`}>
      <motion.div style={{ scale, willChange: 'transform' }}>
        <ImageReveal src={src} alt={alt} naturalWidth={naturalWidth} naturalHeight={naturalHeight} delay={delay} />
      </motion.div>
    </div>
  )
}

function StickyImage() {
  return (
    <div className="hidden md:block w-1/2">
      <div className="sticky top-0 h-screen relative overflow-hidden">
        <img
          src="/images/image-05.jpg"
          alt="Ambiance du restaurant"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center bottom' }}
        />
      </div>
    </div>
  )
}

export default function StickyScrollSection() {
  return (
    <section className="bg-[#F9FBFA] max-w-[1400px] mx-auto px-4 md:px-0">
      <div className="flex flex-col md:flex-row">

        {/* LEFT — scrollable content */}
        <div className="w-full md:w-1/2 py-20 md:py-32 space-y-16 md:space-y-24" style={{ paddingLeft: '3rem', paddingRight: '2rem' }}>

          <DezoomImage
            src="/images/image-04.jpg"
            alt="Salle du restaurant"
            naturalWidth={5799}
            naturalHeight={3605}
            className="w-[92%]"
            delay={0.1}
          />

          <div className="space-y-8 pr-0 md:pr-8" style={{ marginTop: '5rem', marginBottom: '5rem' }}>
            <AnimatedTitle
              text="PENSÉE DANS LES DÉTAILS"
              className="font-serif text-4xl md:text-5xl text-[#1c1a17] leading-tight"
            />
            <div style={{ marginTop: '3rem' }} className="space-y-5">
              <AnimatedText delay={0.2}>
                <p className="font-sans text-sm md:text-base text-[#8a7f72] leading-relaxed max-w-[52ch]">
                  Depuis notre ouverture, Obeast cultive l&apos;art de recevoir avec soin.
                  Chaque table est une scène, chaque repas une conversation.
                  La lumière, les matières, le silence entre les mots — tout est pensé pour que l&apos;instant existe pleinement.
                </p>
              </AnimatedText>
              <AnimatedText delay={0.35}>
                <p className="font-sans text-sm md:text-base text-[#8a7f72] leading-relaxed max-w-[52ch]">
                  La salle accueille jusqu&apos;à 42 couverts dans une ambiance intime.
                  Réservez votre table pour un dîner ou un déjeuner hors du temps.
                </p>
              </AnimatedText>
            </div>
          </div>

          <DezoomImage
            src="/images/image-06.jpg"
            alt="Détail de la salle"
            naturalWidth={7728}
            naturalHeight={5152}
            className="w-[92%]"
            delay={0.15}
          />
        </div>

        {/* RIGHT — sticky image */}
        <StickyImage />

      </div>
    </section>
  )
}
