'use client'
import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import ImageReveal from './ImageReveal'
import AnimatedTitle from './AnimatedTitle'
import AnimatedText from './AnimatedText'

function DezoomImage({ src, alt, naturalWidth, naturalHeight, className, delay }: {
  src: string; alt: string; naturalWidth: number; naturalHeight: number; className?: string; delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rawScale = useTransform(scrollYProgress, [0, 1.0], [1.18, 1.0])
  const scale = useSpring(rawScale, { stiffness: 45, damping: 18, restDelta: 0.0001 })

  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ''}`}>
      <motion.div style={{ scale, willChange: 'transform' }}>
        <ImageReveal src={src} alt={alt} naturalWidth={naturalWidth} naturalHeight={naturalHeight} delay={delay} />
      </motion.div>
    </div>
  )
}

export default function StickyScrollSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const imgWrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const section = sectionRef.current
      const imgWrap = imgWrapRef.current
      if (!section || !imgWrap) return

      const rect = section.getBoundingClientRect()
      const vh = window.innerHeight
      let ty = 0

      if (rect.top <= 0 && rect.bottom >= vh) {
        ty = -rect.top
      } else if (rect.bottom < vh) {
        ty = Math.max(0, rect.height - vh)
      }

      imgWrap.style.transform = `translateY(${ty}px)`
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="bg-[#F9FBFA]"
      style={{ position: 'relative', maxWidth: '1400px', margin: '0 auto' }}
    >
      {/* LEFT — content column */}
      <div className="w-full md:w-1/2" style={{ paddingTop: '5rem', paddingBottom: 'var(--sticky-col-pb)', paddingLeft: '1rem', paddingRight: '1rem' }}>

        {/* Image 04 mobile */}
        <div className="md:hidden" style={{ marginLeft: '-1rem', marginRight: '-1rem', marginBottom: '3rem' }}>
          <DezoomImage src="/images/image-04.jpg" alt="Salle du restaurant" naturalWidth={5799} naturalHeight={3605} className="w-full" delay={0.1} />
        </div>
        {/* Image 04 desktop */}
        <div className="hidden md:block">
          <DezoomImage src="/images/image-04.jpg" alt="Salle du restaurant" naturalWidth={5799} naturalHeight={3605} className="w-[92%]" delay={0.1} />
        </div>

        {/* Spacer desktop avant texte */}
        <div className="hidden md:block" style={{ height: '2rem' }} />

        <div style={{ paddingTop: '3rem', paddingBottom: '2.5rem' }}>
          <AnimatedTitle
            text="PENSÉE DANS LES DÉTAILS"
            className="font-serif text-4xl md:text-5xl text-[#1c1a17] leading-tight"
          />
          <div style={{ marginTop: '2rem' }}>
            <AnimatedText delay={0.2}>
              <p className="font-sans text-sm md:text-base text-[#8a7f72] leading-relaxed max-w-[52ch]">
                Depuis notre ouverture, Obeast cultive l&apos;art de recevoir avec soin.
                Chaque table est une scène, chaque repas une conversation.
                La lumière, les matières, le silence entre les mots — tout est pensé pour que l&apos;instant existe pleinement.
              </p>
            </AnimatedText>
            <AnimatedText delay={0.35}>
              <p className="font-sans text-sm md:text-base text-[#8a7f72] leading-relaxed max-w-[52ch]" style={{ marginTop: '1rem' }}>
                La salle accueille jusqu&apos;à 42 couverts dans une ambiance intime.
                Réservez votre table pour un dîner ou un déjeuner hors du temps.
              </p>
            </AnimatedText>
          </div>
        </div>

        {/* Spacer après texte */}
        <div className="md:hidden" style={{ height: '3rem' }} />
        <div className="hidden md:block" style={{ height: '5rem' }} />

        {/* Image 06 mobile */}
        <div className="md:hidden" style={{ marginLeft: '-1rem', marginRight: '-1rem' }}>
          <DezoomImage src="/images/image-06.jpg" alt="Détail de la salle" naturalWidth={7728} naturalHeight={5152} className="w-full" delay={0.15} />
        </div>
        {/* Image 06 desktop */}
        <div className="hidden md:block">
          <DezoomImage src="/images/image-06.jpg" alt="Détail de la salle" naturalWidth={7728} naturalHeight={5152} className="w-[92%]" delay={0.15} />
        </div>

      </div>

      {/* RIGHT — JS-driven sticky image (desktop only) */}
      <div
        ref={imgWrapRef}
        className="hidden md:block"
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '50%',
          height: '100vh',
          overflow: 'hidden',
          willChange: 'transform',
        }}
      >
        <img
          src="/images/image-11.jpg"
          alt="Ambiance du restaurant"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 35%', display: 'block' }}
        />
      </div>

    </section>
  )
}
