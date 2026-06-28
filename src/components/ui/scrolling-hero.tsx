import { useRef, useEffect } from 'react'
import { motion, useScroll, useMotionValueEvent, useTransform } from 'framer-motion'

export function ScrollingHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef     = useRef<HTMLVideoElement>(null)
  const targetTimeRef = useRef(0)
  const rafRef        = useRef<number>(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const video = videoRef.current
    if (video && video.duration) {
      targetTimeRef.current = latest * video.duration
    }
  })

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // iOS/Android webkit unlock — must play+pause before currentTime scrubbing works
    video.muted = true
    video.currentTime = 0

    const unlockScrub = async () => {
      try {
        await video.play()
        video.pause()
        video.currentTime = 0
      } catch {
        // Blocked by browser autoplay policy — scrub degrades gracefully
      }
    }
    unlockScrub()

    // Hardware-accelerated RAF loop for smooth frame scrubbing on all viewports
    const tick = () => {
      if (video.duration && !isNaN(video.duration) && isFinite(video.duration)) {
        const diff = targetTimeRef.current - video.currentTime
        if (Math.abs(diff) > 0.016) {
          video.currentTime += diff * 0.18
        }
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  // ── Stage 1: IMMEDIATELY visible, fades out at 24–33% scroll ──────────────
  const s1Opacity = useTransform(scrollYProgress, [0, 0.24, 0.33], [1, 1, 0])
  const s1Y       = useTransform(scrollYProgress, [0, 0.35], ['0px', '-80px'])

  // ── Stage 2: Instagram-worthy editorial card, 30–65% ──────────────────────
  const s2Opacity = useTransform(scrollYProgress, [0.27, 0.37, 0.57, 0.66], [0, 1, 1, 0])
  const s2Y       = useTransform(scrollYProgress, [0.27, 0.70], ['55px', '-55px'])

  // ── Stage 3: Pink-neon Order CTA, 65–100% ─────────────────────────────────
  const s3Opacity = useTransform(scrollYProgress, [0.62, 0.72, 0.96, 1.0], [0, 1, 1, 1])
  const s3Y       = useTransform(scrollYProgress, [0.62, 1.0], ['65px', '0px'])

  // Adaptive cinematic darkening
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.42, 0.55, 0.7])

  return (
    <div ref={containerRef} className="relative h-[370vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">

        {/* Scroll-scrubbed video — full mobile webkit attribute set */}
        <video
          ref={videoRef}
          src="/Assets/scrollngvideo.mp4"
          muted
          playsInline
          controls={false}
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
          aria-hidden="true"
          // @ts-ignore
          webkit-playsinline="true"
          x-webkit-airplay="allow"
        />

        {/* Adaptive cinematic overlay */}
        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-black pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/65 pointer-events-none" />

        {/* ── STAGE 1 · Logo center + editorial headline at bottom ──────────
            ZERO fade-in on mount — immediately visible.
            Scroll-transform fades it OUT only. ─────────────────────────── */}
        <motion.div
          style={{ opacity: s1Opacity, y: s1Y }}
          className="absolute inset-0 pointer-events-none"
        >
          {/* Logo — dead center */}
          <div className="absolute inset-0 flex items-center justify-center">
            <img
              src="/Assets/logo.png"
              alt="Café Carrusel"
              className="w-36 md:w-48 lg:w-56 h-auto object-contain select-none drag-none"
              draggable={false}
              style={{
                filter: 'drop-shadow(0 0 15px rgba(255,105,180,0.6))',
              }}
            />
          </div>

          {/* Massive bottom editorial headline */}
          <div className="absolute bottom-0 left-0 right-0 pb-10 md:pb-14 px-6">
            <h1
              className="font-serif font-black text-white leading-[0.88] tracking-tighter text-center"
              style={{ fontSize: 'clamp(2.4rem, 8.5vw, 7.5rem)' }}
            >
              Breakfast + Brunch
              <br />
              <em
                className="italic font-normal"
                style={{
                  background: 'linear-gradient(90deg, #EAB308 0%, #F59E0B 40%, #FFFFFF 70%, #EAB308 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                = Day &amp; NIGHT
              </em>
            </h1>
          </div>
        </motion.div>

        {/* ── STAGE 2 · Instagram-Worthy Atmosphere ──────────────────────── */}
        <motion.div
          style={{ opacity: s2Opacity, y: s2Y }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pt-16 pointer-events-none"
        >
          {/* Instagram handle accent */}
          <div className="flex items-center gap-3 mb-7">
            <div className="h-px w-10 bg-pink-300/45" />
            <div className="flex items-center gap-2">
              <svg viewBox="0 0 20 20" fill="none" className="w-3.5 h-3.5 text-pink-300/75" aria-hidden="true">
                <rect x="1.5" y="1.5" width="17" height="17" rx="4.5" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="10" cy="10" r="4" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="14.5" cy="5.5" r="1.1" fill="currentColor" />
              </svg>
              <span className="font-sans text-[10px] tracking-[0.35em] uppercase text-pink-300/75">
                @cafe_carrusel
              </span>
            </div>
            <div className="h-px w-10 bg-pink-300/45" />
          </div>

          <h2
            className="font-serif italic font-normal text-white leading-[1.1] mb-7 max-w-2xl"
            style={{ fontSize: 'clamp(1.9rem, 5vw, 4.75rem)' }}
          >
            A Magical, Picture-Perfect
            <br />
            <span className="not-italic font-black text-amber-200">
              Floral Carousel Atmosphere
            </span>
          </h2>

          <p className="font-sans text-base md:text-xl font-light text-amber-100/65 max-w-md leading-relaxed">
            Where every morning blooms into something worth sharing.
          </p>
        </motion.div>

        {/* ── STAGE 3 · Pink Neon Order Now ──────────────────────────── */}
        <motion.div
          style={{ opacity: s3Opacity, y: s3Y }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pt-16"
        >
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-pink-200/75 mb-7">
            Ready to indulge?
          </p>

          <h2
            className="font-serif font-black text-white leading-[0.95] mb-14"
            style={{ fontSize: 'clamp(2.2rem, 6.5vw, 5.5rem)' }}
          >
            Begin Your{' '}
            <em className="italic font-normal text-amber-200">Carrusel</em>
            <br />
            Experience
          </h2>

          {/* ── Pink Neon CTA ── */}
          <a
            href="https://order.toasttab.com/online/cafe-carrusel"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center cursor-pointer"
          >
            {/* Outer pulsating pink ring */}
            <motion.span
              animate={{ scale: [1, 1.12, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -inset-4 pointer-events-none"
              style={{ boxShadow: '0 0 0 2px rgba(255,20,147,0.6)', borderRadius: '2px' }}
              aria-hidden="true"
            />
            {/* Mid glow ring */}
            <motion.span
              animate={{ scale: [1, 1.06, 1], opacity: [0.45, 0.05, 0.45] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              className="absolute -inset-2 pointer-events-none"
              style={{ boxShadow: '0 0 0 1.5px rgba(255,105,180,0.5)', borderRadius: '2px' }}
              aria-hidden="true"
            />

            {/* Button body */}
            <motion.span
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="relative flex items-center gap-3 px-12 py-5
                         bg-[#FF1493] text-white
                         font-sans text-[11px] font-bold tracking-[0.3em] uppercase overflow-hidden"
              style={{
                boxShadow: '0 0 25px rgba(255,20,147,0.8), 0 0 60px rgba(255,20,147,0.35), 0 4px 20px rgba(0,0,0,0.3)',
              }}
            >
              {/* Hover fill sweep */}
              <span
                className="absolute inset-0 bg-white/20 -translate-x-full
                           group-hover:translate-x-0 transition-transform duration-[220ms] ease-out"
                aria-hidden="true"
              />
              <span className="relative">Order Now</span>
              <svg
                className="relative w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.span>
          </a>
        </motion.div>
      </div>
    </div>
  )
}
