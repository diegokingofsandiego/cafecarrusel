import { motion, useScroll, useTransform } from 'framer-motion'
import { Phone } from 'lucide-react'

const PHONE_DISPLAY = '(707) 525-0100'
const PHONE_HREF = 'tel:+17075250100'

export function NavHeader() {
  const { scrollY } = useScroll()
  const shadow = useTransform(
    scrollY,
    [0, 60],
    ['0 0 0 0 rgba(0,0,0,0)', '0 4px 32px 0 rgba(255,20,147,0.25)']
  )

  return (
    <motion.header
      style={{ boxShadow: shadow }}
      className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-6 md:px-10
                 bg-white/92 backdrop-blur-xl border-b border-[#FF1493]/15"
    >
      {/* Logo */}
      <a href="/" aria-label="Café Carrusel home" className="flex items-center cursor-pointer">
        <img
          src="/Assets/logo.png"
          alt="Café Carrusel"
          className="h-10 w-auto object-contain"
          draggable={false}
        />
      </a>

      {/* Center nav links — desktop only */}
      <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
        {['Menu', 'Our Story', 'Gallery', 'Order'].map((label) => (
          <a
            key={label}
            href={
              label === 'Order'
                ? 'https://order.toasttab.com/online/cafe-carrusel'
                : `#${label.toLowerCase().replace(' ', '-')}`
            }
            target={label === 'Order' ? '_blank' : undefined}
            rel={label === 'Order' ? 'noopener noreferrer' : undefined}
            className="font-sans text-xs tracking-[0.18em] uppercase text-[#C71585]
                       hover:text-[#FF1493] transition-colors duration-200 cursor-pointer font-semibold"
          >
            {label}
          </a>
        ))}
      </nav>

      {/* Phone CTA */}
      <a
        href={PHONE_HREF}
        aria-label={`Call us at ${PHONE_DISPLAY}`}
        className="group flex items-center gap-2 px-3 py-2
                   border border-[#FF1493]/40 hover:border-[#FF1493] hover:bg-[#FF1493]/5
                   text-[#C71585] hover:text-[#FF1493]
                   transition-all duration-200 cursor-pointer"
      >
        <Phone
          size={11}
          strokeWidth={1.75}
          className="text-[#FF1493] group-hover:text-[#C71585] transition-colors duration-200"
          aria-hidden="true"
        />
        <span className="font-sans text-[11px] tracking-[0.12em] font-medium">
          {PHONE_DISPLAY}
        </span>
      </a>
    </motion.header>
  )
}
