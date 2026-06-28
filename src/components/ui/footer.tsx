import { motion } from 'framer-motion'

const PHONE_DISPLAY = '(707) 525-0100'
const PHONE_HREF    = 'tel:+17075250100'
const ORDER_URL     = 'https://order.toasttab.com/online/cafe-carrusel'
const MAPS_URL      = 'https://www.google.com/maps/search/630+3rd+Street+Santa+Rosa+CA'
const MAP_EMBED     = 'https://maps.google.com/maps?q=630+3rd+St,+Santa+Rosa,+CA+95404&hl=en&z=15&output=embed'
const INSTAGRAM_URL = 'https://www.instagram.com/cafe_carrusel/?hl=en'

const HOURS = [
  { days: 'Monday – Thursday', hours: '8:00 AM – 9:00 PM' },
  { days: 'Friday – Sunday',   hours: '8:00 AM – 10:00 PM' },
]

export function Footer() {
  return (
    <footer className="relative bg-white/95 backdrop-blur-md overflow-hidden border-t-4 border-[#FF1493]">

      {/* Hot pink top glow */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF1493] via-[#FF69B4] to-[#FF1493]" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-24">

        {/* ── Top info grid ─────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 pt-16 pb-12">

          {/* Brand column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src="/Assets/logo.png"
              alt="Café Carrusel"
              className="h-14 w-auto object-contain object-left mb-5 drag-none select-none"
              draggable={false}
            />
            <p className="font-serif italic text-gray-600 text-base leading-relaxed max-w-xs mb-7">
              A whimsical floral carousel where every morning deserves to be unforgettable.
            </p>

            {/* Social links with custom SVG icons */}
            <div className="flex flex-col gap-3">
              {/* Instagram */}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Café Carrusel on Instagram"
                className="inline-flex items-center gap-2.5 text-[#C71585] hover:text-[#FF1493]
                           transition-colors duration-200 cursor-pointer w-fit group"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-4 h-4 group-hover:scale-110 transition-transform duration-200"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5.5"
                    stroke="currentColor" strokeWidth="1.6" />
                  <circle cx="12" cy="12" r="4.5"
                    stroke="currentColor" strokeWidth="1.6" />
                  <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
                </svg>
                <span className="font-sans text-xs tracking-wider font-medium">@cafecarrusel</span>
              </a>

              {/* Phone */}
              <a
                href={PHONE_HREF}
                aria-label={`Call Café Carrusel at ${PHONE_DISPLAY}`}
                className="inline-flex items-center gap-2.5 text-[#C71585] hover:text-[#FF1493]
                           transition-colors duration-200 cursor-pointer w-fit group"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-4 h-4 group-hover:scale-110 transition-transform duration-200"
                  aria-hidden="true"
                >
                  <path
                    d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.4 21 3 13.6 3 4.5c0-.6.4-1 1-1H7.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"
                    stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
                  />
                </svg>
                <span className="font-sans text-xs tracking-wider font-medium">{PHONE_DISPLAY}</span>
              </a>

              {/* Order CTA button */}
              <a
                href={ORDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-3 inline-flex items-center gap-3 px-6 py-3
                           bg-[#FF1493] hover:bg-[#C71585]
                           text-white font-sans text-[11px] tracking-[0.25em] uppercase font-bold
                           transition-all duration-200 cursor-pointer"
                style={{ boxShadow: '0 4px 20px rgba(255,20,147,0.35)' }}
              >
                Order Online
                <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200"
                  viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2 7h10M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4"
                    strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Hours column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3 mb-6">
              {/* Clock SVG */}
              <svg viewBox="0 0 14 14" fill="none" className="w-3.5 h-3.5 text-[#FF1493]" aria-hidden="true">
                <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.4" />
                <path d="M7 4v3.5l2 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              <span className="font-sans text-[10px] tracking-[0.32em] uppercase text-gray-500 font-semibold">
                Hours
              </span>
            </div>
            <div className="space-y-4">
              {HOURS.map(({ days, hours }) => (
                <div key={days} className="flex flex-col gap-0.5">
                  <span className="font-sans text-xs text-gray-500 tracking-wide">{days}</span>
                  <span className="font-sans text-sm text-gray-900 tabular-nums font-semibold">{hours}</span>
                </div>
              ))}
            </div>

            {/* Subtle divider */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <p className="font-serif italic text-sm text-gray-500">
                Walk-ins welcome. Reservations encouraged on weekends.
              </p>
            </div>
          </motion.div>

          {/* Location column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3 mb-6">
              {/* Map pin SVG */}
              <svg viewBox="0 0 14 16" fill="none" className="w-3 h-3.5 text-[#FF1493]" aria-hidden="true">
                <path d="M7 1C4.2 1 2 3.2 2 6c0 4 5 9 5 9s5-5 5-9c0-2.8-2.2-5-5-5z"
                  stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                <circle cx="7" cy="6" r="1.5" stroke="currentColor" strokeWidth="1.4" />
              </svg>
              <span className="font-sans text-[10px] tracking-[0.32em] uppercase text-gray-500 font-semibold">
                Find Us
              </span>
            </div>
            <address className="not-italic font-sans text-sm leading-relaxed text-gray-700 mb-1 font-medium">
              630 3rd Street<br />
              Santa Rosa, CA 95404
            </address>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-xs text-[#FF1493] hover:text-[#C71585]
                         tracking-wide underline-offset-2 hover:underline
                         transition-colors duration-200 cursor-pointer mb-6 inline-block font-medium"
            >
              Get directions →
            </a>
          </motion.div>
        </div>

        {/* ── Map embed ─────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          {/* Luxury gold-framed map */}
          <div
            className="relative overflow-hidden"
            style={{
              border: '2px solid rgba(217,119,6,0.4)',
              boxShadow:
                '0 0 35px rgba(234,179,8,0.2), 0 0 0 1px rgba(234,179,8,0.15), inset 0 0 20px rgba(254,243,199,0.15)',
            }}
          >
            {/* Corner ornaments */}
            <span className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-yellow-500/60 z-10" />
            <span className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-yellow-500/60 z-10" />
            <span className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-yellow-500/60 z-10" />
            <span className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-yellow-500/60 z-10" />

            <iframe
              src={MAP_EMBED}
              width="100%"
              height="300"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Café Carrusel location at 630 3rd Street, Santa Rosa, CA"
              className="block"
              style={{ border: 0 }}
            />
          </div>

          {/* Map caption */}
          <p className="font-sans text-[11px] text-gray-400 text-center mt-3 tracking-wide">
            630 3rd Street · Santa Rosa, CA ·{' '}
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FF1493] hover:text-[#C71585] underline underline-offset-2 transition-colors duration-200 cursor-pointer"
            >
              Open in Google Maps
            </a>
          </p>
        </motion.div>

        {/* ── Bottom bar ────────────────────────────────────────── */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#FF1493]/25 to-transparent mb-6" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 pb-8">
          <p className="font-sans text-[11px] tracking-wide text-gray-400">
            &copy; {new Date().getFullYear()} Café Carrusel. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a
              href={PHONE_HREF}
              className="font-sans text-[11px] text-gray-400 hover:text-[#FF1493]
                         transition-colors duration-200 cursor-pointer"
            >
              {PHONE_DISPLAY}
            </a>
            <span className="text-gray-200 text-xs" aria-hidden="true">·</span>
            <span className="font-sans text-[11px] italic text-gray-400">
              Santa Rosa, California
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
