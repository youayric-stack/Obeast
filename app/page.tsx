import Nav from '@/components/Nav'
import HeroWrapper from '@/components/HeroWrapper'
import GallerySection from '@/components/GallerySection'
import MenuSection from '@/components/MenuSection'
import StickyScrollSection from '@/components/StickyScrollSection'
import ChefSection from '@/components/ChefSection'
import ExteriorSection from '@/components/ExteriorSection'
import InteriorSection from '@/components/InteriorSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Nav />
      <HeroWrapper />
      <GallerySection />
      <div className="md:hidden" style={{ height: '4.5rem' }} />
      <div className="hidden md:block h-28" />
      <MenuSection />
      <div className="md:hidden" style={{ height: '3rem' }} />
      <div className="hidden md:block h-28" />
      <StickyScrollSection />
      <div className="md:hidden" style={{ height: '3rem' }} />
      <div className="hidden md:block h-28" />
      <ExteriorSection />
      <div style={{ background: '#1c1a17' }}>
        <div className="md:hidden" style={{ height: '3rem' }} />
        <div className="hidden md:block" style={{ height: '6rem' }} />
        <ChefSection />
        <div style={{ paddingTop: 'var(--chef-to-interior)' }}>
          <InteriorSection />
        </div>
      </div>
      <Footer />
    </main>
  )
}
