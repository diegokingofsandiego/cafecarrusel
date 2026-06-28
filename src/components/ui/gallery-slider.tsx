import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const IMAGES = [
  { src: '/Assets/Gallary/cafe1.jpg', alt: 'Café Carrusel interior — warm morning light' },
  { src: '/Assets/Gallary/cafe2inside.jpg', alt: 'Café Carrusel inside — floral carousel décor' },
]

export function GallerySlider() {
  const containerRef = useRef<HTMLDivElement>(null)
  const innerRef     = useRef<HTMLDivElement>(null)
  const [dragWidth, setDragWidth]   = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  useEffect(() => {
    const measure = () => {
      if (containerRef.current && innerRef.current) {
        const scrollable = innerRef.current.scrollWidth - containerRef.current.offsetWidth
        setDragWidth(Math.max(0, scrollable))
      }
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  return (
    <section
      id="gallery"
      className="relative bg-[#FF1493] py-20 md:py-32 overflow-hidden"
    >
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% 50%, rgba(234,179,8,0.12) 0%, transparent 70%)',
        }}
      />

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center text-center mb-12 px-6"
      >
        <div className="flex items-center gap-4 mb-5">
          <div className="h-px w-10 bg-yellow-400/50" />
          <span className="font-sans text-[10px] tracking-[0.35em] uppercase text-yellow-300/80">
            The Gallery
          </span>
          <div className="h-px w-10 bg-yellow-400/50" />
        </div>
        <h2
          className="font-serif font-black text-white leading-tight"
          style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)' }}
        >
          Inside{' '}
          <em className="italic font-normal text-yellow-300">Carrusel</em>
        </h2>
      </motion.div>

      {/* Exotic luxury ornamental photo frame */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-6 md:mx-12 lg:mx-24"
      >
        {/* Outermost glow layer */}
        <div
          className="absolute -inset-3 pointer-events-none"
          style={{ boxShadow: '0 0 35px rgba(234,179,8,0.5)' }}
          aria-hidden="true"
        />

        {/* Frame — multi-layered metallic gold borders */}
        <div
          className="relative"
          style={{
            padding: '14px',
            background: 'linear-gradient(135deg, #D97706 0%, #EAB308 20%, #92400E 40%, #EAB308 60%, #F59E0B 80%, #92400E 100%)',
            boxShadow:
              '0 0 35px rgba(234,179,8,0.5), 0 0 0 1px rgba(234,179,8,0.8), inset 0 0 0 1px rgba(251,191,36,0.4)',
          }}
        >
          {/* Second border layer — dark gold inner ring */}
          <div
            className="relative"
            style={{
              padding: '8px',
              background: 'linear-gradient(135deg, #78350F 0%, #92400E 25%, #D97706 50%, #92400E 75%, #78350F 100%)',
              boxShadow: 'inset 0 0 12px rgba(234,179,8,0.25)',
            }}
          >
            {/* Inner glow ring */}
            <div
              className="relative"
              style={{
                padding: '4px',
                background: 'linear-gradient(135deg, #EAB308 0%, #F59E0B 50%, #EAB308 100%)',
                boxShadow: 'inset 0 0 8px rgba(251,191,36,0.6), 0 0 20px rgba(234,179,8,0.3)',
              }}
            >
              {/* Corner ornament diamonds */}
              <span className="absolute -top-1.5 -left-1.5 w-4 h-4 bg-yellow-400 rotate-45 z-10 shadow-[0_0_8px_rgba(234,179,8,0.8)]" />
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-yellow-400 rotate-45 z-10 shadow-[0_0_8px_rgba(234,179,8,0.8)]" />
              <span className="absolute -bottom-1.5 -left-1.5 w-4 h-4 bg-yellow-400 rotate-45 z-10 shadow-[0_0_8px_rgba(234,179,8,0.8)]" />
              <span className="absolute -bottom-1.5 -right-1.5 w-4 h-4 bg-yellow-400 rotate-45 z-10 shadow-[0_0_8px_rgba(234,179,8,0.8)]" />

              {/* Midpoint ornaments */}
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-amber-300 rotate-45 z-10" />
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-amber-300 rotate-45 z-10" />
              <span className="absolute top-1/2 -translate-y-1/2 -left-1 w-3 h-3 bg-amber-300 rotate-45 z-10" />
              <span className="absolute top-1/2 -translate-y-1/2 -right-1 w-3 h-3 bg-amber-300 rotate-45 z-10" />

              {/* Scrollable viewport */}
              <div
                ref={containerRef}
                className="overflow-hidden"
                style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
              >
                <motion.div
                  ref={innerRef}
                  drag="x"
                  dragConstraints={{ right: 0, left: -dragWidth }}
                  dragElastic={0.08}
                  dragTransition={{ bounceStiffness: 280, bounceDamping: 38 }}
                  onDragStart={() => setIsDragging(true)}
                  onDragEnd={() => setIsDragging(false)}
                  className="flex gap-3 md:gap-4 will-change-transform select-none"
                >
                  {IMAGES.map(({ src, alt }) => (
                    <div
                      key={src}
                      className="flex-shrink-0 w-[85vw] md:w-[60vw] lg:w-[45vw]"
                      style={{ aspectRatio: '4/3' }}
                    >
                      <img
                        src={src}
                        alt={alt}
                        className="w-full h-full object-cover drag-none pointer-events-none"
                        draggable={false}
                      />
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Drag hint */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="flex items-center justify-center gap-3 mt-8 pointer-events-none"
      >
        <svg className="w-4 h-4 text-yellow-300/60" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M2 8h4M10 8h4M5 5l-3 3 3 3M11 5l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="font-sans text-[10px] tracking-[0.25em] uppercase text-yellow-300/60">
          Drag to explore
        </span>
        <svg className="w-4 h-4 text-yellow-300/60 scale-x-[-1]" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M2 8h4M10 8h4M5 5l-3 3 3 3M11 5l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>
    </section>
  )
}
