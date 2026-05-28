'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import ImageReveal from './ImageReveal'
import AnimatedTitle from './AnimatedTitle'
import AnimatedText from './AnimatedText'

export default function ChefSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const imageX = useTransform(scrollYProgress, [0, 1], ['-15%', '15%'])

  return (
    <section ref={sectionRef} className="py-20 md:py-32 px-4 md:px-16 overflow-hidden" style={{ background: '#1c1a17' }}>
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-2 items-center" style={{ gap: 'var(--chef-gap)' }}>

          {/* Left — image */}
          <div className="md:pl-36 relative" style={{ zIndex: 0 }}>
            {/* Mobile: image élargie qui déborde sur le texte */}
            <div className="md:hidden" style={{ width: '160%', transform: 'translateX(var(--chef-tx))' }}>
              <ImageReveal
                src="/images/image-07.jpg"
                alt="Chef en cuisine"
                className="aspect-[3/4] w-full"
                delay={0.15}
                wipeFrom="bottom"
                overlayColor="#1c1a17"
              />
            </div>
            {/* Desktop — scroll parallax */}
            <motion.div className="hidden md:block" style={{ x: imageX }}>
              <ImageReveal
                src="/images/image-07.jpg"
                alt="Chef en cuisine"
                className="aspect-[3/4] w-[110%]"
                delay={0.15}
                wipeFrom="bottom"
                overlayColor="#1c1a17"
              />
            </motion.div>
          </div>

          {/* Right — text */}
          <div className="space-y-4 md:space-y-8 relative" style={{ textAlign: 'center', zIndex: 10, transform: 'translateX(var(--chef-tx))', paddingLeft: 'var(--chef-text-pl)', paddingRight: 'var(--chef-text-pr)' }}>
            <AnimatedTitle
              text="Le geste juste"
              className="font-serif text-3xl md:text-4xl text-white leading-tight justify-center"
            />

            <AnimatedText delay={0.2}>
              <p className="font-sans text-white leading-loose" style={{ marginTop: '1rem', fontSize: 'var(--chef-font-size)' }}>
                Rémi cuisine depuis qu&apos;il est gamin.<br />
                Pas de brigade étoilée, pas de grandes maisons —<br />
                juste des années à tâtonner, à goûter,<br />
                à trouver son geste.
              </p>
            </AnimatedText>

            {/* Second paragraph — desktop only */}
            <div className="hidden md:block">
              <AnimatedText delay={0.3}>
                <p className="font-sans text-white leading-loose" style={{ fontSize: 'var(--chef-font-size)' }}>
                  Sa cuisine est franche, directe.<br />
                  Il ne cherche pas à impressionner —<br />
                  il cherche que ce soit bon.
                </p>
              </AnimatedText>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}
