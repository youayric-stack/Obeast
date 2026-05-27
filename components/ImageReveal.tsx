'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'

interface Props {
  src: string
  alt: string
  className?: string
  delay?: number
  priority?: boolean
  naturalWidth?: number
  naturalHeight?: number
  wipeFrom?: 'top' | 'bottom'
  overlayColor?: string
}

export default function ImageReveal({ src, alt, className = '', delay = 0, priority = false, naturalWidth, naturalHeight, wipeFrom = 'top', overlayColor = '#F9FBFA' }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="absolute inset-0 z-10"
        style={{ transformOrigin: wipeFrom === 'bottom' ? 'bottom' : 'top', background: overlayColor }}
        initial={{ scaleY: 1 }}
        animate={isInView ? { scaleY: 0 } : { scaleY: 1 }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay }}
      />
      {naturalWidth && naturalHeight ? (
        <Image
          src={src}
          alt={alt}
          width={naturalWidth}
          height={naturalHeight}
          className="w-full h-auto block"
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      )}
    </div>
  )
}
