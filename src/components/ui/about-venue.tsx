import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export function AboutVenue() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <section
      id="our-story"
      ref={sectionRef}
      className="relative bg-white py-20 md:py-32 px-6 md:px-12 lg:px-24"
    >
      {/* Subtle pink top accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF1493] via-[#FF69B4] to-[#FF1493]" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* Editorial text block */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 lg:order-1"
        >
          {/* Accent rule */}
          <div className="flex items-center gap-4 mb-7">
            <div className="h-0.5 w-10 bg-[#FF1493]" />
            <span className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#C71585]/70">
              The Venue
            </span>
          </div>

          <h2
            className="font-serif font-black text-gray-900 leading-tight mb-6"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}
          >
            A Dreamscape
            <br />
            <em className="font-normal italic text-[#FF1493]">Born in Santa Rosa</em>
          </h2>

          <p className="font-sans text-base md:text-lg text-gray-700 leading-relaxed mb-5 max-w-lg">
            Nestled in the heart of Sonoma County, Café Carrusel is more than a dining destination —
            it's a living artwork. Every wall, every bloom, every carefully arranged carousel detail
            has been curated to transport you somewhere extraordinary.
          </p>

          <p className="font-sans text-base text-gray-600 leading-relaxed mb-8 max-w-lg">
            Our floral carousel aesthetic celebrates joy in its purest form: sun-drenched mornings,
            seasonal blooms, and the quiet magic of a meal shared with people you love. From our
            hand-painted murals to the warmth of locally-sourced ingredients, Carrusel is picture-perfect
            at every angle.
          </p>

          {/* Stat trio */}
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#FF1493]/20">
            {[
              { value: '7AM', label: 'Open daily' },
              { value: '100%', label: 'Local sourcing' },
              { value: 'SoCo', label: 'Sonoma born' },
            ].map(({ value, label }) => (
              <div key={label} className="flex flex-col gap-1">
                <span className="font-serif text-2xl font-black text-[#FF1493]">{value}</span>
                <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-gray-500">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Drone image with parallax */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 lg:order-2 relative overflow-hidden"
          style={{ aspectRatio: '4/3' }}
        >
          {/* Multi-layer gold frame */}
          <div
            className="absolute inset-0 pointer-events-none z-10"
            style={{
              boxShadow: 'inset 0 0 0 1px rgba(217,119,6,0.45), inset 0 0 0 4px rgba(234,179,8,0.15)',
            }}
          />
          {/* Corner ornaments */}
          <span className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-yellow-500/70 z-20" />
          <span className="absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 border-yellow-500/70 z-20" />
          <span className="absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 border-yellow-500/70 z-20" />
          <span className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-yellow-500/70 z-20" />

          <div className="w-full h-full overflow-hidden">
            <motion.img
              src="/Assets/drone.jpeg"
              alt="Aerial view of Café Carrusel in Santa Rosa"
              style={{ y: imgY }}
              className="w-full h-[112%] -mt-[6%] object-cover drag-none select-none"
              draggable={false}
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
