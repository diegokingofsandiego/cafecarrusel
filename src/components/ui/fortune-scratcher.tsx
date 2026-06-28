import { useState, useRef, useEffect, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'

const FORTUNES = [
  'You are loved beyond measure.',
  'You are absolutely beautiful.',
  'Your energy is pure magic.',
  'Something wonderful is about to happen to you today.',
  'The universe is conspiring in your favor.',
  'Your presence makes every space more beautiful.',
  'You carry sunshine wherever you go.',
  'Great things are unfolding in your life right now.',
  'You deserve every good thing coming your way.',
  'Today, you radiate unstoppable grace.',
  'You are exactly where you need to be.',
  'Your story is still being written beautifully.',
  'Joy is chasing you down — let it catch you.',
  'You light up every room you walk into.',
]

const CANVAS_W = 680
const CANVAS_H = 260
const BRUSH   = 38   // scratch radius
const REVEAL_AT = 52 // % scratched to auto-complete

function drawGoldFoil(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const { width: w, height: h } = canvas

  // Base gold gradient
  const grad = ctx.createLinearGradient(0, 0, w, h)
  grad.addColorStop(0,    '#EAB308')
  grad.addColorStop(0.28, '#F59E0B')
  grad.addColorStop(0.5,  '#D97706')
  grad.addColorStop(0.72, '#F59E0B')
  grad.addColorStop(1,    '#EAB308')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, w, h)

  // Diagonal sheen sweep
  const sheen = ctx.createLinearGradient(0, 0, w * 0.55, h)
  sheen.addColorStop(0,   'rgba(255,255,255,0)')
  sheen.addColorStop(0.38,'rgba(255,255,255,0.18)')
  sheen.addColorStop(0.5, 'rgba(255,255,255,0.28)')
  sheen.addColorStop(0.62,'rgba(255,255,255,0.18)')
  sheen.addColorStop(1,   'rgba(255,255,255,0)')
  ctx.fillStyle = sheen
  ctx.fillRect(0, 0, w, h)

  // Subtle cross-hatch texture
  ctx.strokeStyle = 'rgba(160,110,0,0.10)'
  ctx.lineWidth = 0.6
  for (let x = 0; x < w; x += 14) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke()
  }
  for (let y = 0; y < h; y += 14) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke()
  }

  // Sparkle dots
  for (let i = 0; i < 200; i++) {
    const sx = Math.random() * w
    const sy = Math.random() * h
    const sr = 0.4 + Math.random() * 1.6
    ctx.beginPath()
    ctx.arc(sx, sy, sr, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(255,255,255,${0.08 + Math.random() * 0.28})`
    ctx.fill()
  }

  // Instruction text
  ctx.save()
  ctx.font = `bold 17px "Playfair Display", Georgia, serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = 'rgba(60,28,0,0.82)'
  ctx.fillText('✦  Scratch to reveal your fortune  ✦', w / 2, h / 2 - 12)
  ctx.font = `13px Inter, system-ui, sans-serif`
  ctx.fillStyle = 'rgba(60,28,0,0.58)'
  ctx.fillText('drag or swipe across the card', w / 2, h / 2 + 16)
  ctx.restore()
}

function getCanvasXY(
  e: React.PointerEvent<HTMLCanvasElement>,
  canvas: HTMLCanvasElement,
): [number, number] {
  const r  = canvas.getBoundingClientRect()
  const sx = canvas.width  / r.width
  const sy = canvas.height / r.height
  return [(e.clientX - r.left) * sx, (e.clientY - r.top) * sy]
}

function scratchPct(canvas: HTMLCanvasElement): number {
  const ctx = canvas.getContext('2d')
  if (!ctx) return 0
  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
  let t = 0, s = 0
  for (let i = 3; i < data.length; i += 16) { if (data[i] < 128) t++; s++ }
  return s > 0 ? (t / s) * 100 : 0
}

export function FortuneScratcher() {
  const [key,        setKey]        = useState(0)
  const [isRevealed, setIsRevealed] = useState(false)
  const canvasRef  = useRef<HTMLCanvasElement>(null)
  const isDown     = useRef(false)
  const lastPt     = useRef<[number, number] | null>(null)

  const fortune = useMemo(
    () => FORTUNES[Math.floor(Math.random() * FORTUNES.length)],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key],
  )

  // Initialise / reset canvas on key change
  useEffect(() => {
    setIsRevealed(false)
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    drawGoldFoil(canvas)
  }, [key])

  const doReveal = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height)
    setIsRevealed(true)
    confetti({
      particleCount: 80,
      spread: 110,
      origin: { x: 0.5, y: 0.55 },
      colors: ['#FF1493', '#FF69B4', '#EAB308', '#FFFFFF', '#C71585', '#F59E0B'],
      startVelocity: 35,
      gravity: 0.82,
      disableForReducedMotion: true,
    })
  }, [])

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    isDown.current = true
    canvasRef.current?.setPointerCapture(e.pointerId)
    const [x, y] = getCanvasXY(e, canvasRef.current!)
    const ctx = canvasRef.current!.getContext('2d')!
    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath()
    ctx.arc(x, y, BRUSH, 0, Math.PI * 2)
    ctx.fill()
    ctx.globalCompositeOperation = 'source-over'
    lastPt.current = [x, y]
  }

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDown.current || isRevealed) return
    const canvas = canvasRef.current!
    const [x, y] = getCanvasXY(e, canvas)
    const ctx = canvas.getContext('2d')!
    ctx.globalCompositeOperation = 'destination-out'
    if (lastPt.current) {
      ctx.lineWidth  = BRUSH * 2
      ctx.lineCap    = 'round'
      ctx.lineJoin   = 'round'
      ctx.beginPath()
      ctx.moveTo(lastPt.current[0], lastPt.current[1])
      ctx.lineTo(x, y)
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.arc(x, y, BRUSH, 0, Math.PI * 2)
    ctx.fill()
    ctx.globalCompositeOperation = 'source-over'
    lastPt.current = [x, y]
    if (scratchPct(canvas) >= REVEAL_AT) doReveal()
  }

  const onPointerUp = () => { isDown.current = false; lastPt.current = null }

  return (
    <section className="relative bg-white py-20 md:py-28 px-4 overflow-hidden">
      {/* Faint pink radial glow from top */}
      <div
        className="absolute top-0 inset-x-0 h-px"
        style={{ background: 'linear-gradient(90deg,transparent,#FF1493,transparent)' }}
      />

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center text-center mb-12"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px w-10 bg-[#FF1493]/40" />
          <span className="font-sans text-[10px] tracking-[0.38em] uppercase text-[#C71585]/70">
            From Café Carrusel — With Love
          </span>
          <div className="h-px w-10 bg-[#FF1493]/40" />
        </div>
        <h2
          className="font-serif font-black text-gray-900 leading-tight mb-3"
          style={{ fontSize: 'clamp(1.9rem, 4.5vw, 3.2rem)' }}
        >
          Your Daily{' '}
          <em className="italic font-normal text-[#FF1493]">Fortune</em>
        </h2>
        <p className="font-sans text-base text-gray-500 max-w-sm leading-relaxed">
          A little gift from our table to yours. Scratch to uncover today's message.
        </p>
      </motion.div>

      {/* ── The Scratch Card ──────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto"
        style={{ maxWidth: `${CANVAS_W}px` }}
      >
        {/* Outer luxury card */}
        <div
          className="relative"
          style={{
            background: 'linear-gradient(135deg, #EAB308 0%, #F59E0B 20%, #D97706 40%, #F59E0B 70%, #EAB308 100%)',
            padding: '3px',
            boxShadow:
              '0 0 40px rgba(234,179,8,0.45), 0 0 0 1px rgba(234,179,8,0.7), 0 8px 40px rgba(0,0,0,0.18)',
          }}
        >
          {/* Corner ornaments */}
          <span className="absolute -top-1 -left-1 w-5 h-5 bg-yellow-400 rotate-45 z-10 shadow-[0_0_8px_rgba(234,179,8,0.9)]" />
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-400 rotate-45 z-10 shadow-[0_0_8px_rgba(234,179,8,0.9)]" />
          <span className="absolute -bottom-1 -left-1 w-5 h-5 bg-yellow-400 rotate-45 z-10 shadow-[0_0_8px_rgba(234,179,8,0.9)]" />
          <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-yellow-400 rotate-45 z-10 shadow-[0_0_8px_rgba(234,179,8,0.9)]" />

          {/* Inner white card */}
          <div
            className="relative bg-white px-8 py-4"
            style={{ minHeight: '40px' }}
          >
            {/* Fortune label row */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#FF1493] rotate-45" />
                <span className="font-sans text-[9px] tracking-[0.35em] uppercase text-[#C71585]/60 font-semibold">
                  Café Carrusel Fortune Card
                </span>
                <div className="w-3 h-3 bg-[#FF1493] rotate-45" />
              </div>
              <span className="font-serif italic text-[11px] text-yellow-600/70">
                ✦ {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} ✦
              </span>
            </div>

            {/* Scratch card area */}
            <div
              className="relative overflow-hidden"
              style={{ aspectRatio: `${CANVAS_W}/${CANVAS_H}` }}
            >
              {/* Fortune text layer — rendered beneath the canvas */}
              <div className="absolute inset-0 flex flex-col items-center justify-center px-8 py-4 text-center">
                <AnimatePresence>
                  {isRevealed && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="flex flex-col items-center gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-px w-8 bg-[#FF1493]/40" />
                        <span className="text-[#FF1493] text-lg">✦</span>
                        <div className="h-px w-8 bg-[#FF1493]/40" />
                      </div>
                      <p
                        className="font-serif italic text-gray-800 leading-snug"
                        style={{ fontSize: 'clamp(1.25rem, 3.5vw, 1.75rem)' }}
                      >
                        "{fortune}"
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="h-px w-8 bg-yellow-400/50" />
                        <span className="text-yellow-500 text-sm">✦</span>
                        <div className="h-px w-8 bg-yellow-400/50" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Placeholder spacing when not yet revealed */}
                {!isRevealed && (
                  <div
                    className="font-serif italic text-transparent select-none"
                    style={{ fontSize: 'clamp(1.25rem, 3.5vw, 1.75rem)' }}
                    aria-hidden="true"
                  >
                    "{fortune}"
                  </div>
                )}
              </div>

              {/* Scratch canvas — absolutely covers the fortune */}
              <canvas
                key={key}
                ref={canvasRef}
                width={CANVAS_W}
                height={CANVAS_H}
                className="absolute inset-0 w-full h-full"
                style={{
                  cursor: isRevealed ? 'default' : 'crosshair',
                  touchAction: 'none',
                  display: isRevealed ? 'none' : 'block',
                }}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerLeave={onPointerUp}
                aria-label="Scratch this card to reveal your fortune"
                role="button"
              />
            </div>

            {/* Bottom row */}
            <div className="flex items-center justify-between mt-3">
              <span className="font-serif italic text-[11px] text-gray-400">
                630 3rd St · Santa Rosa, CA
              </span>
              {isRevealed ? (
                <motion.button
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 }}
                  onClick={() => setKey(k => k + 1)}
                  className="font-sans text-[10px] tracking-[0.22em] uppercase
                             text-[#FF1493] hover:text-[#C71585] font-bold
                             transition-colors duration-150 cursor-pointer"
                >
                  Scratch Again ↺
                </motion.button>
              ) : (
                <span className="font-sans text-[10px] tracking-[0.18em] uppercase text-yellow-600/60">
                  Scratch to reveal ✦
                </span>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Sub-copy */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="text-center font-serif italic text-gray-400 text-sm mt-8"
      >
        A new fortune awaits every visit.
      </motion.p>
    </section>
  )
}
