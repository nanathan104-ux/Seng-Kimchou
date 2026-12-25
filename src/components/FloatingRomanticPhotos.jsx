import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'

// Distinct uploaded romantic photos stored in public/images/
const DEFAULT_FLOATING_PHOTOS = [
  {
    id: 1,
    src: '/images/floating-1.jpg',
    alt: 'Romantic memory 1',
    position: 'top-3 left-2 sm:top-16 sm:left-4 xl:left-8',
    size: 'w-11 sm:w-16 md:w-20 lg:w-24 xl:w-28',
    visibility: 'block',
    floatY: [0, -14, 0],
    rotate: [-6, -2, -6],
    duration: 7.2,
    delay: 0.1,
    accent: 'heart-pink',
  },
  {
    id: 2,
    src: '/images/floating-2.jpg',
    alt: 'Romantic memory 2',
    position: 'top-3 right-2 sm:top-20 sm:right-4 xl:right-8',
    size: 'w-11 sm:w-16 md:w-20 lg:w-24 xl:w-28',
    visibility: 'block',
    floatY: [0, 14, 0],
    rotate: [5, 1, 5],
    duration: 8.1,
    delay: 0.4,
    accent: 'sparkle',
  },
  {
    id: 3,
    src: '/images/floating-3.jpg',
    alt: 'Romantic memory 3',
    position: 'top-[36%] left-3 xl:left-10',
    size: 'w-20 xl:w-24',
    visibility: 'hidden lg:block',
    floatY: [0, 12, 0],
    rotate: [4, 7, 4],
    duration: 9.0,
    delay: 0.7,
    accent: 'heart-red',
  },
  {
    id: 4,
    src: '/images/floating-4.jpg',
    alt: 'Romantic memory 4',
    position: 'top-[38%] right-3 xl:right-10',
    size: 'w-20 xl:w-24',
    visibility: 'hidden lg:block',
    floatY: [0, -12, 0],
    rotate: [-4, -7, -4],
    duration: 7.8,
    delay: 0.9,
    accent: 'heart-pink',
  },
  {
    id: 5,
    src: '/images/floating-5.jpg',
    alt: 'Romantic memory 5',
    position: 'bottom-[26%] left-3 xl:left-7',
    size: 'w-20 lg:w-24 xl:w-28',
    visibility: 'hidden lg:block',
    floatY: [0, -15, 0],
    rotate: [-5, -1, -5],
    duration: 8.6,
    delay: 0.3,
    accent: 'sparkle',
  },
  {
    id: 6,
    src: '/images/floating-6.jpg',
    alt: 'Romantic memory 6',
    position: 'bottom-[28%] right-3 xl:right-7',
    size: 'w-20 lg:w-24 xl:w-28',
    visibility: 'hidden lg:block',
    floatY: [0, 13, 0],
    rotate: [6, 2, 6],
    duration: 9.4,
    delay: 1.1,
    accent: 'heart-red',
  },
  {
    id: 7,
    src: '/images/floating-7.jpg',
    alt: 'Romantic memory 7',
    position: 'bottom-6 left-4 xl:left-16',
    size: 'w-20 xl:w-24',
    visibility: 'hidden lg:block',
    floatY: [0, -10, 0],
    rotate: [3, -2, 3],
    duration: 6.9,
    delay: 0.5,
    accent: 'heart-pink',
  },
  {
    id: 8,
    src: '/images/floating-8.jpg',
    alt: 'Romantic memory 8',
    position: 'top-[60%] right-4 xl:right-20',
    size: 'w-20 xl:w-24',
    visibility: 'hidden xl:block',
    floatY: [0, -11, 0],
    rotate: [-3, 2, -3],
    duration: 8.8,
    delay: 1.3,
    accent: 'sparkle',
  },
]

function FloatingPhotoCard({ photo, shouldReduceMotion }) {
  const [imageError, setImageError] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 0.82, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.9, delay: photo.delay, ease: 'easeOut' }}
      className={`pointer-events-none fixed ${photo.visibility} ${photo.position}`}
    >
      {/* Subtle pink and gold ambient glow behind frame */}
      <div
        aria-hidden="true"
        className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-[#F8BBD0]/22 via-[#FFD700]/16 to-[#C62828]/18 blur-xl"
      />

      {/* Continuous gentle float & rotation (disabled when prefers-reduced-motion is on) */}
      <motion.div
        animate={
          shouldReduceMotion
            ? { y: 0, rotate: photo.rotate[0] }
            : { y: photo.floatY, rotate: photo.rotate }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0.3 }
            : { duration: photo.duration, repeat: Infinity, delay: photo.delay, ease: 'easeInOut' }
        }
        className="relative"
      >
        {/* Small decorative heart or golden sparkle */}
        {photo.accent === 'heart-pink' && (
          <motion.span
            aria-hidden="true"
            animate={shouldReduceMotion ? {} : { y: [0, -6, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 3.1, repeat: Infinity, delay: photo.delay, ease: 'easeInOut' }}
            className="absolute -top-2.5 -right-2 z-20 drop-shadow-[0_0_10px_rgba(248,187,208,0.85)]"
          >
            <Heart className="h-3.5 w-3.5 fill-[#FFB6C1] text-[#FFD700] sm:h-4 sm:w-4" />
          </motion.span>
        )}

        {photo.accent === 'heart-red' && (
          <motion.span
            aria-hidden="true"
            animate={shouldReduceMotion ? {} : { y: [0, -5, 0], scale: [1, 1.18, 1] }}
            transition={{ duration: 3.4, repeat: Infinity, delay: photo.delay, ease: 'easeInOut' }}
            className="absolute -top-2.5 -left-2 z-20 drop-shadow-[0_0_10px_rgba(198,40,40,0.85)]"
          >
            <Heart className="h-3.5 w-3.5 fill-[#C62828] text-[#F8BBD0] sm:h-4 sm:w-4" />
          </motion.span>
        )}

        {photo.accent === 'sparkle' && (
          <motion.span
            aria-hidden="true"
            animate={shouldReduceMotion ? {} : { opacity: [0.4, 1, 0.4], scale: [0.85, 1.25, 0.85] }}
            transition={{ duration: 2.7, repeat: Infinity, delay: photo.delay, ease: 'easeInOut' }}
            className="absolute -bottom-2 -right-2 z-20 text-[#FFD700] drop-shadow-[0_0_10px_rgba(255,215,0,0.95)]"
          >
            <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </motion.span>
        )}

        {/* Rounded luxury golden/pink photo frame */}
        <div
          className={`relative overflow-hidden rounded-2xl border border-[#FFD700]/65 bg-gradient-to-br from-[#30121F]/90 via-[#4A1427]/85 to-[#180D16]/90 p-1 shadow-[0_0_24px_rgba(248,187,208,0.28),0_0_16px_rgba(255,215,0,0.2),0_12px_28px_rgba(0,0,0,0.5)] backdrop-blur-sm ${photo.size}`}
        >
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-[#F8BBD0]/35 bg-[#30121F]">
            {imageError ? (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#30121F] to-[#180D16]">
                <Heart className="h-5 w-5 fill-[#F8BBD0]/75 text-[#FFD700]" />
              </div>
            ) : (
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-top"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#180D16]/35 via-transparent to-[#FFD700]/10" />
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function FloatingRomanticPhotos({
  enabled = true,
  photos = DEFAULT_FLOATING_PHOTOS,
}) {
  const { t } = useLanguage()
  const shouldReduceMotion = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      <AnimatePresence>
        {enabled &&
          photos.map((photo) => (
            <FloatingPhotoCard
              key={photo.id}
              photo={{ ...photo, alt: `${t.floatingPhotoAlt} ${photo.id}` }}
              shouldReduceMotion={Boolean(shouldReduceMotion)}
            />
          ))}
      </AnimatePresence>
    </div>
  )
}
