import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'

// Reusable burst animation for hearts and golden sparkles
const BURST_PARTICLES = [
  { id: 1, x: -240, y: -180, scale: 1.3, rotate: -25, type: 'heart', color: 'fill-[#C62828] text-[#FFD700]', delay: 0 },
  { id: 2, x: -165, y: -230, scale: 1.1, rotate: 18, type: 'sparkle', color: 'text-[#FFD700]', delay: 0.04 },
  { id: 3, x: -85, y: -260, scale: 1.45, rotate: -14, type: 'heart', color: 'fill-[#F8BBD0] text-[#FFB6C1]', delay: 0.06 },
  { id: 4, x: 0, y: -285, scale: 1.5, rotate: 8, type: 'heart', color: 'fill-[#C62828] text-[#FFB6C1]', delay: 0.02 },
  { id: 5, x: 95, y: -255, scale: 1.25, rotate: 22, type: 'sparkle', color: 'text-[#FFD700]', delay: 0.05 },
  { id: 6, x: 180, y: -220, scale: 1.35, rotate: 28, type: 'heart', color: 'fill-[#FFB6C1] text-[#FFD700]', delay: 0.03 },
  { id: 7, x: 255, y: -155, scale: 1.15, rotate: -18, type: 'heart', color: 'fill-[#C62828] text-[#F8BBD0]', delay: 0.08 },
  { id: 8, x: -270, y: -45, scale: 1.15, rotate: -30, type: 'sparkle', color: 'text-[#FFD700]', delay: 0.07 },
  { id: 9, x: -195, y: 65, scale: 1.25, rotate: 20, type: 'heart', color: 'fill-[#F8BBD0] text-[#C62828]', delay: 0.1 },
  { id: 10, x: 205, y: 55, scale: 1.3, rotate: -22, type: 'heart', color: 'fill-[#FFB6C1] text-[#FFD700]', delay: 0.09 },
  { id: 11, x: 270, y: -35, scale: 1.15, rotate: 26, type: 'sparkle', color: 'text-[#FFD700]', delay: 0.06 },
  { id: 12, x: -110, y: 120, scale: 1.2, rotate: -12, type: 'heart', color: 'fill-[#C62828] text-[#F8BBD0]', delay: 0.11 },
  { id: 13, x: 115, y: 125, scale: 1.25, rotate: 16, type: 'heart', color: 'fill-[#F8BBD0] text-[#FFD700]', delay: 0.12 },
  { id: 14, x: 0, y: 145, scale: 1.1, rotate: -10, type: 'sparkle', color: 'text-[#FFD700]', delay: 0.08 },
  { id: 15, x: -45, y: -165, scale: 1.1, rotate: 14, type: 'sparkle', color: 'text-[#FFD700]', delay: 0.03 },
  { id: 16, x: 52, y: -150, scale: 1.2, rotate: -16, type: 'heart', color: 'fill-[#C62828] text-[#FFD700]', delay: 0.04 },
]

export default function HeartBurst({ burstKey }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center overflow-hidden"
    >
      <AnimatePresence>
        {burstKey > 0 && (
          <motion.div
            key={burstKey}
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative flex items-center justify-center"
          >
            {/* Expanding golden flash ring */}
            <motion.span
              initial={{ scale: 0.2, opacity: 0.85 }}
              animate={{ scale: 3.4, opacity: 0 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="absolute h-28 w-28 rounded-full border-2 border-[#FFD700] bg-[#FFB6C1]/20 blur-[1px]"
            />

            {BURST_PARTICLES.map((particle) => (
              <motion.span
                key={particle.id}
                initial={{ x: 0, y: 0, opacity: 1, scale: 0.2, rotate: 0 }}
                animate={{
                  x: particle.x,
                  y: particle.y,
                  opacity: [1, 1, 0],
                  scale: [0.3, particle.scale, particle.scale * 0.7],
                  rotate: particle.rotate,
                }}
                transition={{
                  duration: 1.35,
                  delay: particle.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute drop-shadow-[0_0_16px_rgba(255,215,0,0.65)]"
              >
                {particle.type === 'heart' ? (
                  <Heart className={`h-7 w-7 sm:h-9 sm:w-9 ${particle.color}`} />
                ) : (
                  <Sparkles className={`h-6 w-6 sm:h-8 sm:w-8 ${particle.color}`} />
                )}
              </motion.span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
