import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface ParallaxDividerProps {
  flip?: boolean
}

export function ParallaxDivider({ flip = false }: ParallaxDividerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y       = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  const opacity = useTransform(scrollYProgress, [0, 0.12, 0.88, 1], [0, 1, 1, 0])

  return (
    <div
      ref={ref}
      className="relative bg-[#FF1493] overflow-hidden"
      style={{ height: '220px' }}
      aria-hidden="true"
    >
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0"
      >
        <img
          src="/Assets/divider.png"
          alt=""
          draggable={false}
          className={`w-full h-full object-cover object-center select-none drag-none
                      ${flip ? 'scale-x-[-1]' : ''}`}
        />
      </motion.div>
    </div>
  )
}
