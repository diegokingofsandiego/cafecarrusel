import { NavHeader }       from './components/ui/nav-header'
import { ScrollingHero }   from './components/ui/scrolling-hero'
import { MascotReveal }    from './components/ui/mascot-reveal'
import { InteractiveMenu } from './components/ui/interactive-menu'
import { ImageDivider }    from './components/ui/image-divider'
import { FortuneScratcher } from './components/ui/fortune-scratcher'
import { AboutVenue }      from './components/ui/about-venue'
import { AboutOwner }      from './components/ui/about-owner'
import { GallerySlider }   from './components/ui/gallery-slider'
import { InstagramCta }    from './components/ui/instagram-cta'
import { Footer }          from './components/ui/footer'
import { ConfettiLayer }   from './components/ui/confetti-layer'

export default function App() {
  return (
    <div className="min-h-dvh bg-[#FF1493]">
      {/* Global tap-triggered confetti canvas */}
      <ConfettiLayer />

      <NavHeader />
      <main>
        <ScrollingHero />
        <MascotReveal />
        <InteractiveMenu />
        <ImageDivider src="/Assets/1.png" />
        <FortuneScratcher />
        <AboutVenue />
        <ImageDivider src="/Assets/3.png" />
        <AboutOwner />
        <ImageDivider src="/Assets/2.png" />
        <GallerySlider />
        <InstagramCta />
      </main>
      <Footer />
    </div>
  )
}
