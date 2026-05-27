'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import ImageReveal from './ImageReveal'
import AnimatedTitle from './AnimatedTitle'
import AnimatedText from './AnimatedText'

export default function ChefSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const imageX = useTransform(scrollYProgress, [0, 1], ['-60px', '60px'])

  return (
    <section ref={sectionRef} className="py-20 md:py-32 px-4 md:px-16 overflow-hidden" style={{ background: '#1c1a17' }}>
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">

          {/* Left — image */}
          <motion.div style={{ paddingLeft: '9rem', x: imageX, willChange: 'transform' }}>
            <ImageReveal
              src="/images/image-07.jpg"
              alt="Chef en cuisine"
              className="aspect-[3/4] w-[120%]"
              delay={0.15}
              wipeFrom="bottom"
              overlayColor="#1c1a17"
            />
          </motion.div>

          {/* Right — text */}
          <div className="space-y-8 px-6 md:pl-10 md:pr-20" style={{ textAlign: 'center' }}>
            <AnimatedTitle
              text="Le geste juste"
              className="font-serif text-5xl md:text-6xl text-white leading-tight justify-center"
            />

            <AnimatedText delay={0.2}>
              <p className="font-sans text-white/50 leading-loose" style={{ marginTop: '2rem', fontSize: '1.05rem' }}>
                Rémi cuisine depuis qu&apos;il est gamin.<br />
                Pas de brigade étoilée, pas de grandes maisons —<br />
                juste des années à tâtonner, à goûter,<br />
                à trouver son geste.
              </p>
            </AnimatedText>

            <AnimatedText delay={0.3}>
              <p className="font-sans text-white/50 leading-loose" style={{ fontSize: '1.05rem' }}>
                Sa cuisine est franche, directe.<br />
                Il ne cherche pas à impressionner —<br />
                il cherche que ce soit bon.
              </p>
            </AnimatedText>

          </div>

        </div>
      </div>
    </section>
  )
}
