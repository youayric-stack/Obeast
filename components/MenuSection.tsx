'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const MENU = [
  {
    title: 'ENTRÉES',
    items: [
      { name: 'Tonine fumée au foin', desc: 'Crème de burrata, chou-rave, haricots verts, fraise fermentée et gelée au vinaigre de fleur de sureau', price: '16', starred: true },
      { name: 'Pressé de poulet fermier et gésiers confits', desc: 'Légumes de saison et salade de pommes de terre à la moutarde ancienne', price: '16', starred: true },
      { name: 'Turbot mariné', desc: 'Bavarois de fenouil au sésame, fenouil nouveau bio et orange sanguine, infusion de lavande et badiane', price: '24', starred: false },
      { name: 'Burrata & tomate ancienne', desc: "Huile d'olive des Pouilles, fleur de sel, basilic frais", price: '13', starred: false },
      { name: 'Velouté de châtaigne', desc: 'Crème montée au café, lardons fumés, huile de noisette torréfiée', price: '12', starred: false },
      { name: 'Tartare de daurade royale', desc: 'Concombre, avocat, gingembre frais, ponzu maison, sésame noir', price: '17', starred: true },
      { name: 'Foie gras de canard mi-cuit', desc: 'Chutney de figues rôties, brioche toastée, fleur de sel de Guérande', price: '18', starred: false },
    ],
  },
  {
    title: 'PLATS',
    items: [
      { name: 'Poisson du Marché', desc: 'Selon arrivage, légumes de saison, beurre blanc aux herbes', price: '26', starred: true },
      { name: "Gigot d'agneau rôti au binchotan", desc: 'Jus corsé, légumes racines, condiment anchois et câpres', price: '26', starred: true },
      { name: 'Avocado & Halloumi', desc: 'Pain de seigle grillé, avocat écrasé, halloumi doré, oeuf poché, miel de thym', price: '17', starred: false },
      { name: 'Spaghetti Carbonara', desc: "Guanciale croustillant, pecorino romano, jaune d'oeuf confit, poivre noir concassé", price: '19', starred: false },
      { name: 'Poulet rôti lentement', desc: 'Jus de volaille réduit, légumes de saison, pomme de terre grenaille', price: '22', starred: false },
      { name: 'Côte de veau de lait rôtie', desc: 'Gnocchi à la ricotta, champignons de Paris, jus de veau à la sauge', price: '28', starred: true },
      { name: 'Risotto aux cèpes et truffe noire', desc: 'Parmesan 24 mois, beurre noisette, copeaux de truffe noire du Périgord', price: '24', starred: false },
      { name: "Magret de canard au miel d'épices", desc: 'Purée de patate douce fumée, jus réduit aux cerises, fleur de thym', price: '25', starred: false },
    ],
  },
  {
    title: 'DESSERTS',
    items: [
      { name: 'Fondant au chocolat', desc: 'Coeur coulant Valrhona 70%, glace vanille bourbon, sauce caramel beurre salé', price: '10', starred: false },
      { name: 'Tarte tatin', desc: 'Pommes caramélisées, pâte feuilletée maison, crème fraîche épaisse', price: '9', starred: false },
      { name: 'Panna cotta', desc: "Fleur d'oranger, coulis de fruits rouges, tuile amande", price: '8', starred: false },
      { name: 'Sélection de fromages', desc: 'Trois fromages affinés du moment, confiture maison, pain aux noix', price: '12', starred: false },
      { name: 'Soufflé au Grand Marnier', desc: "Crème anglaise à la vanille de Tahiti, zeste d'orange confite", price: '11', starred: false },
      { name: 'Île flottante revisitée', desc: 'Meringue légère, crème brûlée au caramel, pralin maison, amandes effilées', price: '9', starred: false },
    ],
  },
]

function TextReveal({ text, className, duration = 0.75, stagger = 0.055, by = 'words' }: {
  text: string; className?: string; duration?: number; stagger?: number; by?: 'words' | 'chars'
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const tokens = by === 'chars' ? text.split('') : text.split(' ')

  return (
    <span ref={ref} className={`inline-flex flex-wrap ${className ?? ''}`} style={{ gap: by === 'chars' ? '0' : '0.3em' }}>
      {tokens.map((token, i) => (
        <span key={i} className="overflow-hidden inline-block" style={{ verticalAlign: 'bottom' }}>
          <motion.span
            className="inline-block"
            initial={{ y: '115%' }}
            animate={isInView ? { y: '0%' } : { y: '115%' }}
            transition={{ duration, ease: [0.76, 0, 0.24, 1], delay: i * stagger }}
          >
            {token === ' ' ? ' ' : token}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

function ItemReveal({ name, starred, price, desc, delay }: {
  name: string; starred: boolean; price: string; desc: string; delay: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <div ref={ref} style={{ paddingTop: 'var(--menu-item-py)', paddingBottom: 'var(--menu-item-py)' }}>
      {/* Mobile layout: name wraps, price on its own line */}
      <div className="md:hidden">
        <motion.p
          className="font-serif text-2xl text-[#1c1a17]"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay }}
        >
          {starred ? '* ' : ''}{name}
        </motion.p>
        <div className="flex items-center mt-1">
          <motion.div
            className="flex-1 h-px bg-[#b89a6a] mr-2"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: delay + 0.1 }}
            style={{ transformOrigin: 'left' }}
          />
          <motion.span
            className="font-serif text-base text-[#1c1a17] shrink-0 tabular-nums"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: delay + 0.15 }}
          >
            {price} €
          </motion.span>
        </div>
      </div>
      {/* Desktop layout: single row with separator */}
      <div className="hidden md:flex items-center">
        <span className="font-serif text-3xl text-[#1c1a17] shrink-0 overflow-hidden" style={{ verticalAlign: 'bottom' }}>
          <motion.span
            className="inline-block"
            initial={{ y: '115%' }}
            animate={isInView ? { y: '0%' } : { y: '115%' }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1], delay }}
          >
            {starred ? '* ' : ''}{name}
          </motion.span>
        </span>
        <motion.div
          className="flex-1 h-px bg-[#b89a6a] mx-10"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: delay + 0.1 }}
          style={{ transformOrigin: 'left' }}
        />
        <span className="font-serif text-3xl text-[#1c1a17] shrink-0 tabular-nums overflow-hidden" style={{ verticalAlign: 'bottom' }}>
          <motion.span
            className="inline-block"
            initial={{ y: '115%' }}
            animate={isInView ? { y: '0%' } : { y: '115%' }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1], delay: delay + 0.15 }}
          >
            {price} €
          </motion.span>
        </span>
      </div>
      {desc && (
        <motion.p
          className="font-sans text-base text-[#b89a6a] leading-relaxed mt-3"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: delay + 0.25 }}
        >
          {desc}
        </motion.p>
      )}
    </div>
  )
}

export default function MenuSection() {
  return (
    <section id="menu" className="bg-[#F9FBFA] flex justify-center pt-16 pb-12 md:pt-0 md:pb-0">
      <div className="w-full max-w-[780px]" style={{ paddingLeft: '2rem', paddingRight: '2rem' }}>

        <h1
          className="font-serif text-5xl md:text-8xl tracking-[0.2em] text-[#1c1a17] text-center"
          style={{ marginBottom: 'var(--menu-h1-mb)' }}
        >
          <TextReveal text="LA CARTE" by="chars" duration={1.2} stagger={0.07} />
        </h1>

        {MENU.map((section, si) => (
          <div key={section.title}>
            {si > 0 && <div className="md:hidden" style={{ height: '3rem' }} />}
            {si > 0 && <div className="hidden md:block" style={{ height: '5rem' }} />}

            <h2
              className="font-serif text-4xl md:text-6xl tracking-[0.1em] md:tracking-[0.2em] text-[#1c1a17] text-center"
              style={{ marginBottom: '2rem' }}
            >
              <TextReveal text={section.title} by="chars" duration={1.1} stagger={0.06} />
            </h2>

            {section.items.map((item, i) => (
              <ItemReveal
                key={item.name}
                name={item.name}
                starred={item.starred}
                price={item.price}
                desc={item.desc}
                delay={i * 0.04}
              />
            ))}

          </div>
        ))}

      </div>
    </section>
  )
}
