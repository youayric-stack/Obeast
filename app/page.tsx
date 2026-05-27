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
      <MenuSection />
      <StickyScrollSection />
      <div style={{ marginTop: '11rem' }}>
        <ExteriorSection />
      </div>
      <div style={{ background: '#1c1a17', paddingTop: '6rem' }}>
        <ChefSection />
        <div style={{ paddingTop: '6rem' }}>
          <InteriorSection />
        </div>
      </div>
      <Footer />
    </main>
  )
}
