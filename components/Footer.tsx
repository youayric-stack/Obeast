export default function Footer() {
  return (
    <footer id="contact" className="bg-[#1c1a17] px-8 md:px-16" style={{ paddingTop: '6rem', paddingBottom: '3rem' }}>
      <div className="max-w-[1400px] mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">

          {/* Brand */}
          <div>
            <p className="font-serif text-3xl text-white mb-4">Obeast</p>
            <p className="font-sans text-base text-white/40 leading-relaxed max-w-[30ch]">
              Cuisine d&apos;auteur au cœur de Paris.
            </p>
          </div>

          {/* Address & Contact */}
          <div>
            <p className="font-sans text-sm tracking-[0.25em] uppercase text-white/30 mb-6">Contact</p>
            <div className="space-y-3">
              <p className="font-sans text-base text-white/60">17 rue Vieille du Temple</p>
              <p className="font-sans text-base text-white/60">75003 Paris, France</p>
              <p className="font-sans text-base text-white/60 mt-4">+33 1 42 74 83 27</p>
              <a
                href="mailto:reservations@obeast.fr"
                className="font-sans text-base text-white/60 hover:text-white transition-colors duration-300 block"
              >
                reservations@obeast.fr
              </a>
            </div>
          </div>

          {/* Hours */}
          <div>
            <p className="font-sans text-sm tracking-[0.25em] uppercase text-white/30 mb-6">Horaires</p>
            <div className="space-y-3">
              <div className="flex justify-between gap-8">
                <p className="font-sans text-base text-white/60">Lundi — Vendredi</p>
                <p className="font-sans text-base text-white/60">08:00 — 00:00</p>
              </div>
              <div className="flex justify-between gap-8">
                <p className="font-sans text-base text-white/60">Samedi — Dimanche</p>
                <p className="font-sans text-base text-white/60">10:00 — 00:00</p>
              </div>
              <p className="font-sans text-sm text-white/30 mt-4">Ouvert 7 jours sur 7</p>
            </div>
          </div>

        </div>

        <div className="mt-16 flex flex-col md:flex-row justify-between gap-4">
          <p className="font-sans text-sm text-white/20">
            &copy; {new Date().getFullYear()} Obeast. Tous droits réservés.
          </p>
          <p className="font-sans text-sm text-white/20">Paris, France</p>
        </div>

      </div>
    </footer>
  )
}
