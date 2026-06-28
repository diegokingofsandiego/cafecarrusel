import { useEffect } from 'react'
import confetti from 'canvas-confetti'

const BRAND_COLORS = ['#FF1493', '#FF69B4', '#EAB308', '#FFFFFF', '#C71585', '#F59E0B', '#FFD700']

let lastFire = 0

export function ConfettiLayer() {
  useEffect(() => {
    const fire = (clientX: number, clientY: number) => {
      // Rate-limit to one burst per 80ms to prevent jank on rapid taps
      const now = Date.now()
      if (now - lastFire < 80) return
      lastFire = now

      const x = clientX / window.innerWidth
      const y = clientY / window.innerHeight

      confetti({
        particleCount: 48,
        spread: 80,
        origin: { x, y },
        colors: BRAND_COLORS,
        startVelocity: 28,
        gravity: 0.85,
        scalar: 0.95,
        ticks: 220,
        disableForReducedMotion: true,
      })
    }

    const handleClick = (e: MouseEvent) => fire(e.clientX, e.clientY)

    const handleTouch = (e: TouchEvent) => {
      const touch = e.changedTouches[0]
      if (touch) fire(touch.clientX, touch.clientY)
    }

    window.addEventListener('click', handleClick)
    window.addEventListener('touchend', handleTouch)

    return () => {
      window.removeEventListener('click', handleClick)
      window.removeEventListener('touchend', handleTouch)
    }
  }, [])

  return null
}
