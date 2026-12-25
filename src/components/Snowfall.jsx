import { motion, useReducedMotion } from 'framer-motion'

// Pre-defined lightweight snowflake layout using Tailwind arbitrary positions
const SNOWFLAKES = [
  { id: 1, left: 'left-[3%]', size: 'h-1.5 w-1.5', opacity: 'bg-white/80', duration: 11, delay: 0, drift: 20 },
  { id: 2, left: 'left-[8%]', size: 'h-2 w-2', opacity: 'bg-white/60', duration: 15, delay: 1.4, drift: -16 },
  { id: 3, left: 'left-[14%]', size: 'h-1 w-1', opacity: 'bg-white/75', duration: 13, delay: 3.1, drift: 14 },
  { id: 4, left: 'left-[20%]', size: 'h-2.5 w-2.5', opacity: 'bg-white/50', duration: 18, delay: 0.7, drift: -22 },
  { id: 5, left: 'left-[26%]', size: 'h-1.5 w-1.5', opacity: 'bg-[#F8BBD0]/70', duration: 14, delay: 4.5, drift: 18 },
  { id: 6, left: 'left-[33%]', size: 'h-1 w-1', opacity: 'bg-white/85', duration: 10, delay: 2.3, drift: -12 },
  { id: 7, left: 'left-[40%]', size: 'h-2 w-2', opacity: 'bg-white/60', duration: 16, delay: 5.2, drift: 24 },
  { id: 8, left: 'left-[47%]', size: 'h-1.5 w-1.5', opacity: 'bg-white/75', duration: 12, delay: 0.4, drift: -18 },
  { id: 9, left: 'left-[53%]', size: 'h-1 w-1', opacity: 'bg-[#FFD700]/65', duration: 17, delay: 3.8, drift: 15 },
  { id: 10, left: 'left-[60%]', size: 'h-2.5 w-2.5', opacity: 'bg-white/45', duration: 19, delay: 1.9, drift: -20 },
  { id: 11, left: 'left-[67%]', size: 'h-1.5 w-1.5', opacity: 'bg-white/80', duration: 13, delay: 4.1, drift: 16 },
  { id: 12, left: 'left-[74%]', size: 'h-1 w-1', opacity: 'bg-[#F8BBD0]/75', duration: 11, delay: 2.7, drift: -14 },
  { id: 13, left: 'left-[81%]', size: 'h-2 w-2', opacity: 'bg-white/65', duration: 16, delay: 0.9, drift: 22 },
  { id: 14, left: 'left-[88%]', size: 'h-1.5 w-1.5', opacity: 'bg-white/75', duration: 14, delay: 5.0, drift: -16 },
  { id: 15, left: 'left-[94%]', size: 'h-2 w-2', opacity: 'bg-white/55', duration: 17, delay: 3.4, drift: 14 },
]

export default function Snowfall({ enabled = true }) {
  const shouldReduceMotion = useReducedMotion()
  if (!enabled || shouldReduceMotion) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {SNOWFLAKES.map((flake) => (
        <motion.span
          key={flake.id}
          initial={{ y: '-5vh', x: 0, opacity: 0 }}
          animate={{
            y: '108vh',
            x: [0, flake.drift, -flake.drift * 0.7, 0],
            opacity: [0, 0.9, 0.85, 0],
          }}
          transition={{
            duration: flake.duration,
            repeat: Infinity,
            delay: flake.delay,
            ease: 'linear',
          }}
          className={`absolute top-0 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.65)] ${flake.left} ${flake.size} ${flake.opacity}`}
        />
      ))}
    </div>
  )
}
