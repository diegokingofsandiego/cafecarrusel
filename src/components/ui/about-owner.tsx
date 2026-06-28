import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export function AboutOwner() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])

  return (
    <section
      ref={sectionRef}
      className="relative bg-white py-20 md:py-32 px-6 md:px-12 lg:px-24"
    >
      {/* Subtle pink top accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF1493] via-[#FF69B4] to-[#FF1493]" />

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* Owner portrait with luxury frame */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center"
          style={{ aspectRatio: '3/4', maxHeight: '580px' }}
        >
          {/* Gold multi-layer glow */}
          <div
            className="absolute inset-0 pointer-events-none z-10"
            style={{
              boxShadow:
                '0 0 60px rgba(217,119,6,0.18), 0 0 0 1px rgba(217,119,6,0.30), inset 0 0 0 1px rgba(234,179,8,0.20)',
            }}
          />
          {/* Corner ornaments */}
          <span className="absolute top-3 left-3 w-7 h-7 border-t-2 border-l-2 border-yellow-500/70 z-20" />
          <span className="absolute top-3 right-3 w-7 h-7 border-t-2 border-r-2 border-yellow-500/70 z-20" />
          <span className="absolute bottom-3 left-3 w-7 h-7 border-b-2 border-l-2 border-yellow-500/70 z-20" />
          <span className="absolute bottom-3 right-3 w-7 h-7 border-b-2 border-r-2 border-yellow-500/70 z-20" />

          <div className="w-full h-full overflow-hidden">
            <motion.img
              src="/Assets/upfront.jpeg"
              alt="Café Carrusel owner and founder"
              style={{ y: imgY }}
              className="w-full h-[110%] -mt-[5%] object-cover drag-none select-none"
              draggable={false}
            />
          </div>
        </motion.div>

        {/* Narrative text */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Accent rule */}
          <div className="flex items-center gap-4 mb-7">
            <div className="h-0.5 w-10 bg-[#FF1493]" />
            <span className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#C71585]/70">
              The Engine
            </span>
          </div>

          <h2
            className="font-serif font-black text-gray-900 leading-tight mb-6"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}
          >
            Crafted by
            <br />
            <em className="font-normal italic text-[#FF1493]">Family &amp; Fire</em>
          </h2>

          {/* Pull quote */}
          <blockquote className="relative pl-5 mb-6 border-l-4 border-[#FF1493]/60">
            <p className="font-serif italic text-xl md:text-2xl text-gray-700 leading-snug">
              "I cook the way my grandmother loved — boldly, generously, and always from the heart."
            </p>
          </blockquote>

          <p className="font-sans text-base md:text-lg text-gray-700 leading-relaxed mb-5 max-w-lg">
            Café Carrusel is the culmination of a lifelong culinary journey — one that bridges two
            traditions with grace and ambition. Our founder brings deep roots in American breakfast
            classics together with the vibrant, soulful spirit of the Mexi-brunch table.
          </p>

          <p className="font-sans text-base text-gray-600 leading-relaxed mb-10 max-w-lg">
            Every chilaquil, every stack of golden pancakes, every hand-pressed tortilla reflects
            years of mastery and an unwavering belief: that the best meals are the ones that make
            you feel completely at home, even somewhere brand new.
          </p>

          {/* CTA link */}
          <a
            href="https://order.toasttab.com/online/cafe-carrusel"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 font-sans text-xs tracking-[0.25em]
                       uppercase text-[#C71585] border-b-2 border-[#FF1493]/30
                       hover:border-[#FF1493] transition-colors duration-200 pb-1 cursor-pointer font-semibold"
          >
            Order &amp; Visit Us
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
