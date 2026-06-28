import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export function MascotReveal() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const bearScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.15])

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#FF1493] py-24 md:py-36 flex flex-col items-center justify-center overflow-hidden"
      aria-label="Café Carrusel mascot"
    >
      {/* Radial gold glow behind content */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 60%, rgba(234,179,8,0.18) 0%, transparent 70%)',
        }}
      />

      {/* Top gold divider line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-yellow-400/60 to-transparent" />

      {/* Eyebrow */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="font-sans text-[10px] tracking-[0.4em] uppercase text-yellow-300/80 mb-10"
      >
        Meet the Spirit of Carrusel
      </motion.p>

      {/* Bear — scroll-scaling asset */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        {/* Multi-layer gold glow behind bear */}
        <div
          className="absolute inset-0 -m-12 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(251,191,36,0.35) 0%, rgba(251,191,36,0.12) 40%, transparent 70%)',
          }}
        />
        <div
          className="absolute inset-0 -m-4 rounded-full pointer-events-none"
          style={{ boxShadow: '0 0 60px rgba(234,179,8,0.3)' }}
        />
        <motion.img
          src="/Assets/bear.png"
          alt="Café Carrusel's beloved bear mascot"
          className="relative w-64 md:w-80 lg:w-96 h-auto object-contain drag-none select-none drop-shadow-2xl"
          draggable={false}
          style={{ scale: bearScale }}
        />
      </motion.div>

      {/* Tagline beneath */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10 font-serif italic text-lg md:text-xl text-yellow-100/80 text-center max-w-xs"
      >
        "Every breakfast tells a story."
      </motion.p>

      {/* Decorative gold ornament row */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center gap-4 mt-8"
      >
        <div className="h-px w-16 bg-gradient-to-r from-transparent to-yellow-400/50" />
        <div className="w-1.5 h-1.5 bg-yellow-400/60 rotate-45" />
        <div className="h-px w-16 bg-gradient-to-l from-transparent to-yellow-400/50" />
      </motion.div>

      {/* Bottom gold divider line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-yellow-400/60 to-transparent" />
    </section>
  )
}
