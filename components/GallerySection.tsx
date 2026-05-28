'use client'
import Image from 'next/image'
import { useRef, useState, useEffect, type CSSProperties } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'

function ZoomImage({ src, alt, width, height, sizes, wrapperClassName, imageClassName, imageStyle, fillMode, offset = ['start end', 'end start'], delay = 0, wipeFrom = 'top' }: {
  src: string
  alt: string
  width: number
  height: number
  sizes: string
  wrapperClassName?: string
  imageClassName?: string
  imageStyle?: CSSProperties
  fillMode?: boolean
  offset?: [string, string]
  delay?: number
  wipeFrom?: 'top' | 'bottom'
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [revealed, setRevealed] = useState(false)
  const revealedRef = useRef(false)
  const { scrollYProgress } = useScroll({ target: ref, offset: offset as any })
  const rawScale = useTransform(scrollYProgress, [0, 0.6], [0.88, 1.05])
  const scale = useSpring(rawScale, { stiffness: 60, damping: 20, restDelta: 0.0001 })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const check = () => {
      if (revealedRef.current) return
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.92) {
        revealedRef.current = true
        setRevealed(true)
      }
    }
    if (window.scrollY > window.innerHeight * 0.5) check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])

  return (
    <div ref={ref} className={`overflow-hidden relative ${wrapperClassName ?? ''}`}>
      <motion.div
        className="absolute inset-0 z-10 bg-[#F9FBFA]"
        initial={{ scaleY: 1 }}
        animate={revealed ? { scaleY: 0 } : { scaleY: 1 }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay }}
        style={{ transformOrigin: wipeFrom === 'bottom' ? 'bottom' : 'top' }}
      />
      <motion.div style={{ scale, willChange: 'transform' }} className={fillMode ? 'relative w-full h-full' : undefined}>
        {fillMode ? (
          <Image src={src} alt={alt} fill className={imageClassName ?? 'object-cover'} style={imageStyle} sizes={sizes} />
        ) : (
          <Image src={src} alt={alt} width={width} height={height} className={imageClassName ?? 'w-full h-auto block'} style={imageStyle} sizes={sizes} />
        )}
      </motion.div>
    </div>
  )
}

export default function GallerySection() {
  return (
    <section className="relative z-10 bg-[#F9FBFA] w-full pt-16 pb-16 md:pt-24 md:pb-0 mt-16 md:mt-24">
      <div className="max-w-[1300px] mx-auto px-8 md:px-28">

        {/* Mobile: stacked */}
        <div className="flex flex-col gap-6 md:hidden">
          <ZoomImage
            src="/images/image-01.jpg"
            alt="Avocado toast, halloumi grillé et oeuf poché"
            width={2832} height={4240}
            sizes="100vw"
            wrapperClassName="w-full h-[65vw]"
            fillMode
            imageStyle={{ objectPosition: 'center 60%' }}
            wipeFrom="bottom"
          />
          <ZoomImage
            src="/images/image-02.jpg"
            alt="Fondant au chocolat, glace vanille"
            width={8170} height={5449}
            sizes="100vw"
            wrapperClassName="w-full"
          />
          <ZoomImage
            src="/images/image-03.jpg"
            alt="Chef en cuisine"
            width={2488} height={4416}
            sizes="100vw"
            wrapperClassName="w-full h-[65vw]"
            fillMode
            imageStyle={{ objectPosition: 'center 70%' }}
            wipeFrom="bottom"
          />
        </div>

        {/* Desktop: collage */}
        <div className="hidden md:block">

          {/* Row 1 */}
          <div className="flex items-center gap-10 ml-[30%]">

            <ZoomImage
              src="/images/image-01.jpg"
              alt="Avocado toast, halloumi grillé et oeuf poché"
              width={2832}
              height={4240}
              sizes="34vw"
              offset={['start 0.95', 'end 0.1']}
              wrapperClassName="w-[52%] shrink-0 relative left-[6%] translate-y-[8%]"
              wipeFrom="bottom"
            />

            <ZoomImage
              src="/images/image-02.jpg"
              alt="Fondant au chocolat, glace vanille"
              width={8170}
              height={5449}
              sizes="42vw"
              offset={['start 0.95', 'end 0.1']}
              wrapperClassName="w-[42%] shrink-0 relative left-[6%] translate-y-[22%]"
            />

          </div>

          {/* Row 2 */}
          <div className="flex">
            <div className="w-[10%] shrink-0" />
            <div className="w-[36%] shrink-0 flex flex-col justify-center pr-10 overflow-hidden">
              <motion.p
                className="font-sans text-2xl text-[#0d1b3e] leading-snug tracking-tight whitespace-nowrap"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
              >
                Une cuisine qui raconte l&apos;essentiel.
              </motion.p>
              <motion.p
                className="font-sans text-lg text-[#0d1b3e]/55 mt-4 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
              >
                Chaque assiette, une intention.
              </motion.p>
            </div>
            <ZoomImage
              src="/images/image-03.jpg"
              alt="Chef en cuisine"
              width={2488}
              height={4416}
              sizes="44vw"
              offset={['start 1', 'end 0.3']}
              wrapperClassName="w-[44%] relative z-10 -mt-[35%]"
              wipeFrom="bottom"
            />
          </div>

        </div>

      </div>
    </section>
  )
}
