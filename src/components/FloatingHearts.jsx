import { motion, useReducedMotion } from 'framer-motion'
import { Heart } from 'lucide-react'

// Lightweight floating hearts rising softly in the background
const HEARTS = [
  { id: 1, left: 'left-[6%]', size: 'h-4 w-4', color: 'fill-[#FFB6C1]/45 text-[#F8BBD0]/60', duration: 16, delay: 0, sway: 18 },
  { id: 2, left: 'left-[16%]', size: 'h-5 w-5', color: 'fill-[#C62828]/40 text-[#FFB6C1]/50', duration: 19, delay: 2.8, sway: -22 },
  { id: 3, left: 'left-[28%]', size: 'h-3.5 w-3.5', color: 'fill-[#F8BBD0]/50 text-[#FFD700]/45', duration: 15, delay: 5.4, sway: 16 },
  { id: 4, left: 'left-[44%]', size: 'h-4 w-4', color: 'fill-[#C62828]/35 text-[#F8BBD0]/50', duration: 21, delay: 1.5, sway: -16 },
  { id: 5, left: 'left-[61%]', size: 'h-5 w-5', color: 'fill-[#FFB6C1]/40 text-[#FFB6C1]/55', duration: 17, delay: 4.1, sway: 20 },
  { id: 6, left: 'left-[75%]', size: 'h-3.5 w-3.5', color: 'fill-[#C62828]/45 text-[#FFD700]/40', duration: 18, delay: 0.9, sway: -18 },
  { id: 7, left: 'left-[86%]', size: 'h-4 w-4', color: 'fill-[#F8BBD0]/45 text-[#F8BBD0]/60', duration: 20, delay: 3.6, sway: 15 },
  { id: 8, left: 'left-[93%]', size: 'h-5 w-5', color: 'fill-[#FFB6C1]/35 text-[#C62828]/50', duration: 16, delay: 6.2, sway: -20 },
]

export default function FloatingHearts({ enabled = true }) {
  const shouldReduceMotion = useReducedMotion()
  if (!enabled || shouldReduceMotion) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {HEARTS.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: '108vh', x: 0, opacity: 0, scale: 0.8 }}
          animate={{
            y: '-10vh',
            x: [0, heart.sway, -heart.sway * 0.6, 0],
            opacity: [0, 0.75, 0.6, 0],
            scale: [0.8, 1.05, 0.95, 0.85],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: 'easeInOut',
          }}
          className={`absolute bottom-0 drop-shadow-[0_0_12px_rgba(248,187,208,0.5)] ${heart.left}`}
        >
          <Heart className={`${heart.size} ${heart.color}`} />
        </motion.div>
      ))}
    </div>
  )
}
