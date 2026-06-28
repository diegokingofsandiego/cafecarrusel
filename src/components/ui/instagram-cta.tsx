import { motion } from 'framer-motion'

const IG_URL = 'https://www.instagram.com/cafe_carrusel/?hl=en'

export function InstagramCta() {
  return (
    <section
      className="relative bg-[#FF1493] py-20 md:py-28 px-6 overflow-hidden"
      aria-label="Follow us on Instagram"
    >
      {/* Radial gold halo */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 50%, rgba(234,179,8,0.16) 0%, transparent 70%)',
        }}
      />

      {/* Decorative blurred blob — depth */}
      <div
        className="absolute -top-20 -right-20 w-96 h-96 rounded-full pointer-events-none opacity-20"
        style={{ background: '#C71585', filter: 'blur(80px)' }}
      />
      <div
        className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full pointer-events-none opacity-15"
        style={{ background: '#EAB308', filter: 'blur(80px)' }}
      />

      <div className="relative max-w-3xl mx-auto flex flex-col items-center text-center">

        {/* Instagram SVG icon — large */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <div
            className="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center border-2 border-white/30"
            style={{
              background: 'rgba(255,255,255,0.14)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              boxShadow: '0 0 40px rgba(255,255,255,0.15), inset 0 1px 0 rgba(255,255,255,0.3)',
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-10 h-10 md:w-12 md:h-12 text-white"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5.5"
                stroke="currentColor" strokeWidth="1.8" />
              <circle cx="12" cy="12" r="4.8"
                stroke="currentColor" strokeWidth="1.8" />
              <circle cx="17.5" cy="6.5" r="1.35" fill="currentColor" />
            </svg>
          </div>
        </motion.div>

        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-sans text-[10px] tracking-[0.42em] uppercase text-yellow-300/80 mb-4"
        >
          Follow Along
        </motion.p>

        {/* Main headline */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif font-black text-white leading-tight mb-5"
          style={{ fontSize: 'clamp(2rem, 5.5vw, 3.75rem)' }}
        >
          Picture Perfect.{' '}
          <em className="italic font-normal text-yellow-300">Every Single Time.</em>
        </motion.h2>

        {/* Sub-copy */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="font-sans text-base md:text-lg text-white/75 leading-relaxed max-w-xl mb-3"
        >
          Our plates were made to be photographed. Follow
          along for daily bites, hand-arranged blooms, and the
          carousel magic happening inside our doors — right now.
        </motion.p>

        {/* Handle */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif italic text-yellow-300/90 text-lg md:text-xl mb-10 tracking-wide"
        >
          @cafe_carrusel
        </motion.p>

        {/* CTA Button */}
        <motion.a
          href={IG_URL}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="group relative inline-flex items-center gap-3 px-10 py-5
                     bg-white text-[#C71585] font-sans text-[12px] font-bold
                     tracking-[0.3em] uppercase cursor-pointer
                     transition-colors duration-200 hover:bg-yellow-400 hover:text-white"
          style={{ boxShadow: '0 0 35px rgba(255,255,255,0.35), 0 8px 32px rgba(0,0,0,0.15)' }}
          aria-label="Follow Café Carrusel on Instagram"
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="5.5"
              stroke="currentColor" strokeWidth="1.8" />
            <circle cx="12" cy="12" r="4.8"
              stroke="currentColor" strokeWidth="1.8" />
            <circle cx="17.5" cy="6.5" r="1.35" fill="currentColor" />
          </svg>
          Follow Us on Instagram
        </motion.a>

        {/* Decorative bottom rule */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-4 mt-12"
        >
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-white/30" />
          <div className="w-1.5 h-1.5 bg-yellow-400/60 rotate-45" />
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-white/30" />
        </motion.div>
      </div>
    </section>
  )
}
