import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Heart, Sparkles, Star } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'

const AMBIENT_HEARTS = [
  { id: 1, pos: 'top-[18%] left-[8%]', size: 'h-5 w-5', color: 'fill-[#FFB6C1]/60 text-[#FFD700]/60', delay: 0.1 },
  { id: 2, pos: 'top-[24%] right-[12%]', size: 'h-6 w-6', color: 'fill-[#F8BBD0]/55 text-[#FFD700]/60', delay: 0.5 },
  { id: 3, pos: 'bottom-[24%] left-[14%]', size: 'h-5 w-5', color: 'fill-[#C62828]/55 text-[#F8BBD0]/70', delay: 0.8 },
  { id: 4, pos: 'bottom-[20%] right-[18%]', size: 'h-4 w-4', color: 'fill-[#FFB6C1]/70 text-[#FFD700]/55', delay: 0.3 },
  { id: 5, pos: 'top-[52%] left-[5%]', size: 'h-4 w-4', color: 'fill-[#F8BBD0]/55 text-[#FFB6C1]/65', delay: 1.0 },
]

const SPARKLE_STARS = [
  { id: 1, pos: 'top-[12%] left-[24%]', size: 'h-4 w-4', delay: 0.1 },
  { id: 2, pos: 'top-[16%] right-[26%]', size: 'h-5 w-5', delay: 0.6 },
  { id: 3, pos: 'top-[40%] left-[38%]', size: 'h-3.5 w-3.5', delay: 1.1 },
  { id: 4, pos: 'bottom-[30%] right-[30%]', size: 'h-4 w-4', delay: 0.4 },
  { id: 5, pos: 'bottom-[15%] left-[42%]', size: 'h-4 w-4', delay: 0.9 },
  { id: 6, pos: 'top-[30%] right-[6%]', size: 'h-3.5 w-3.5', delay: 1.3 },
]

// Cute original fairytale character riding a glowing flying skateboard
function FairytaleSkaterCharacter({ shouldReduceMotion }) {
  return (
    <div className="relative flex flex-col items-center">
      {/* Streaming Magical Light Trail behind the skateboard */}
      <motion.div
        aria-hidden="true"
        animate={shouldReduceMotion ? { opacity: 0.5 } : { opacity: [0.45, 0.95, 0.45], scaleX: [0.85, 1.15, 0.85] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-[55%] bottom-4 h-6 w-28 origin-right rounded-full bg-gradient-to-l from-[#FFD700]/80 via-[#F8BBD0]/55 to-transparent blur-md sm:h-8 sm:w-44"
      />
      <motion.div
        aria-hidden="true"
        animate={shouldReduceMotion ? { opacity: 0.4 } : { opacity: [0.3, 0.85, 0.3], scaleX: [0.75, 1.2, 0.75] }}
        transition={{ duration: 1.1, repeat: Infinity, delay: 0.15, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-[60%] bottom-2 h-3 w-36 origin-right rounded-full bg-gradient-to-l from-[#FFB6C1]/90 via-[#C62828]/45 to-transparent blur-sm sm:w-56"
      />

      {/* Original Cute Character + Flying Hover-Skateboard SVG */}
      <svg
        viewBox="0 0 180 150"
        className="relative z-10 h-28 w-32 drop-shadow-[0_10px_24px_rgba(255,215,0,0.35)] sm:h-36 sm:w-44"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="boardGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F8BBD0" />
            <stop offset="50%" stopColor="#FFD700" />
            <stop offset="100%" stopColor="#C62828" />
          </linearGradient>
          <linearGradient id="wingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F8BBD0" />
          </linearGradient>
          <linearGradient id="outfitGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C62828" />
            <stop offset="100%" stopColor="#7A1120" />
          </linearGradient>
        </defs>

        {/* Little fairy wings */}
        <path
          d="M72 78 C46 58, 30 70, 42 90 C50 100, 68 94, 78 88 Z"
          fill="url(#wingGrad)"
          opacity="0.9"
          stroke="#FFD700"
          strokeWidth="1.5"
        />
        <path
          d="M104 78 C126 56, 142 68, 130 88 C122 98, 108 92, 98 86 Z"
          fill="url(#wingGrad)"
          opacity="0.72"
          stroke="#FFD700"
          strokeWidth="1.2"
        />

        {/* Flowing crimson-gold scarf tail */}
        <path
          d="M78 72 Q52 68 32 82 Q52 88 78 82 Z"
          fill="#C62828"
          stroke="#FFD700"
          strokeWidth="1.2"
        />

        {/* Legs & boots standing on hoverboard */}
        <rect x="78" y="100" width="9" height="19" rx="4" fill="#30121F" />
        <rect x="96" y="99" width="9" height="19" rx="4" fill="#30121F" />
        <ellipse cx="83" cy="120" rx="8" ry="4.5" fill="#FFD700" />
        <ellipse cx="101" cy="119" rx="8" ry="4.5" fill="#FFD700" />

        {/* Cozy red Christmas tunic */}
        <path
          d="M73 72 C73 66, 109 66, 109 72 L113 101 C113 105, 69 105, 69 101 Z"
          fill="url(#outfitGrad)"
          stroke="#FFD700"
          strokeWidth="1.5"
        />
        {/* White fluffy collar trim */}
        <ellipse cx="91" cy="72" rx="19" ry="5.5" fill="#FFFFFF" />

        {/* Arms reaching up to carry the portrait frame */}
        <path
          d="M75 76 Q64 56 68 42"
          fill="none"
          stroke="#FFE2D1"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M107 76 Q118 56 114 42"
          fill="none"
          stroke="#FFE2D1"
          strokeWidth="7"
          strokeLinecap="round"
        />

        {/* Cute head */}
        <circle cx="91" cy="52" r="19" fill="#FFE2D1" />
        {/* Soft dark hair cap */}
        <path
          d="M72 52 C72 34, 110 34, 110 52 C106 42, 76 42, 72 52 Z"
          fill="#2D1624"
        />
        {/* Rosy cheeks */}
        <ellipse cx="80" cy="56" rx="3.8" ry="2.2" fill="#FFB6C1" opacity="0.85" />
        <ellipse cx="102" cy="56" rx="3.8" ry="2.2" fill="#FFB6C1" opacity="0.85" />
        {/* Sparkling happy eyes */}
        <circle cx="84" cy="51" r="2.6" fill="#180D16" />
        <circle cx="98" cy="51" r="2.6" fill="#180D16" />
        <circle cx="85" cy="50" r="0.9" fill="#FFFFFF" />
        <circle cx="99" cy="50" r="0.9" fill="#FFFFFF" />
        {/* Sweet smile */}
        <path
          d="M86 58 Q91 63 96 58"
          fill="none"
          stroke="#8E1B1B"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Little Golden Star Crown / Halo */}
        <path
          d="M91 20 L93.8 26.5 L100.8 27 L95.5 31.4 L97.1 38 L91 34.4 L84.9 38 L86.5 31.4 L81.2 27 L88.2 26.5 Z"
          fill="#FFD700"
          stroke="#FFFFFF"
          strokeWidth="0.9"
        />

        {/* Glowing Flying Hover-Skateboard */}
        <rect
          x="52"
          y="121"
          width="82"
          height="11"
          rx="5.5"
          fill="url(#boardGlow)"
          stroke="#FFFFFF"
          strokeWidth="1.4"
        />
        {/* Hover energy thrusters */}
        <ellipse cx="68" cy="135" rx="9" ry="3.5" fill="#FFD700" opacity="0.8" />
        <ellipse cx="118" cy="135" rx="9" ry="3.5" fill="#F8BBD0" opacity="0.85" />
      </svg>
    </div>
  )
}

export default function MagicalOpening({ onComplete }) {
  const { lang } = useLanguage()
  const isKhmer = lang === 'km'
  const shouldReduceMotion = useReducedMotion()

  const [isVisible, setIsVisible] = useState(true)
  const [phase, setPhase] = useState('appear')
  const [photoError, setPhotoError] = useState(false)

  const finishIntro = useCallback(() => {
    setIsVisible(false)
    if (onComplete) onComplete()
  }, [onComplete])

  // Lock page scrolling while intro overlay is active, always restore cleanly
  useEffect(() => {
    if (!isVisible) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isVisible])

  // Cinematic 4-scene timeline (~7.2s total, or calm ~2.0s for reduced-motion)
  useEffect(() => {
    if (!isVisible) return undefined

    if (shouldReduceMotion) {
      const doneTimer = setTimeout(finishIntro, 2000)
      return () => clearTimeout(doneTimer)
    }

    const tFly = setTimeout(() => setPhase('fly'), 1200)
    const tHeart = setTimeout(() => setPhase('heart'), 4900)
    const tDone = setTimeout(finishIntro, 6800)

    return () => {
      clearTimeout(tFly)
      clearTimeout(tHeart)
      clearTimeout(tDone)
    }
  }, [isVisible, shouldReduceMotion, finishIntro])

  // Allow keyboard Escape to skip immediately
  useEffect(() => {
    if (!isVisible) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') finishIntro()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isVisible, finishIntro])

  const introTitle = isKhmer
    ? 'សូមស្វាគមន៍មកកាន់ពិភពដ៏ស្រស់ស្អាតរបស់អូន ❤️'
    : 'Welcome to Her Beautiful World ❤️'
  const skipLabel = isKhmer ? 'រំលង' : 'Skip Intro'

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={introTitle}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.04 }}
          transition={{ duration: 0.85, ease: 'easeInOut' }}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#180D16] via-[#3A1226] to-[#180D16] px-4 py-12"
        >
          {/* Ambient Pink & Gold Romantic Lighting */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-[#F8BBD0]/20 blur-[110px] sm:h-96 sm:w-96" />
            <div className="absolute top-[25%] -right-24 h-80 w-80 rounded-full bg-[#FFD700]/18 blur-[120px] sm:h-[28rem] sm:w-[28rem]" />
            <div className="absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-[#C62828]/28 blur-[110px]" />
          </div>

          {/* Scene 3 Romantic Pink-Gold Light Bloom */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={
              phase === 'heart'
                ? { opacity: [0, 0.55, 0.72], scale: [0.6, 1.4, 2.2] }
                : { opacity: 0, scale: 0.4 }
            }
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="pointer-events-none absolute h-96 w-96 rounded-full bg-gradient-to-tr from-[#FFD700]/45 via-[#F8BBD0]/50 to-[#FFB6C1]/40 blur-3xl"
          />

          {/* Skip Intro Button */}
          <button
            type="button"
            onClick={finishIntro}
            className={`fixed top-[max(1rem,env(safe-area-inset-top))] right-4 z-[90] inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#FFD700]/55 bg-[#30121F]/80 px-5 py-2 text-xs font-semibold text-[#FFD700] shadow-[0_8px_28px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all hover:scale-105 hover:border-[#FFD700] hover:bg-[#C62828] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] sm:top-6 sm:right-6 ${
              isKhmer
                ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif]"
                : 'tracking-[0.14em] uppercase'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>{skipLabel}</span>
          </button>

          {/* Ambient Floating Hearts */}
          {AMBIENT_HEARTS.map((heart) => (
            <motion.span
              key={heart.id}
              aria-hidden="true"
              initial={{ opacity: 0, y: 18 }}
              animate={
                shouldReduceMotion
                  ? { opacity: 0.55, y: 0 }
                  : { opacity: [0.25, 0.85, 0.25], y: [10, -18, 10], rotate: [-8, 8, -8] }
              }
              transition={{
                duration: 4.2,
                repeat: Infinity,
                delay: heart.delay,
                ease: 'easeInOut',
              }}
              className={`pointer-events-none absolute ${heart.pos}`}
            >
              <Heart className={`${heart.size} ${heart.color}`} />
            </motion.span>
          ))}

          {/* Twinkling Golden Sparkles */}
          {SPARKLE_STARS.map((star) => (
            <motion.span
              key={star.id}
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={
                shouldReduceMotion
                  ? { opacity: 0.65, scale: 1 }
                  : { opacity: [0.2, 1, 0.2], scale: [0.7, 1.3, 0.7] }
              }
              transition={{
                duration: 2.8,
                repeat: Infinity,
                delay: star.delay,
                ease: 'easeInOut',
              }}
              className={`pointer-events-none absolute text-[#FFD700] drop-shadow-[0_0_10px_rgba(255,215,0,0.9)] ${star.pos}`}
            >
              <Sparkles className={star.size} />
            </motion.span>
          ))}

          {/* Top Welcome Title */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="relative z-20 mb-6 max-w-2xl px-2 text-center sm:mb-10"
          >
            <div className="mx-auto mb-3 inline-flex items-center gap-2 text-[#FFD700]">
              <Star className="h-4 w-4 fill-[#FFD700]" />
              <Star className="h-3.5 w-3.5 fill-[#F8BBD0] text-[#F8BBD0]" />
              <Star className="h-4 w-4 fill-[#FFD700]" />
            </div>
            <h1
              className={`break-words text-[#F8BBD0] drop-shadow-[0_2px_22px_rgba(248,187,208,0.45)] ${
                isKhmer
                  ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-2xl font-bold leading-relaxed sm:text-4xl"
                  : "font-['Great_Vibes',cursive] text-4xl sm:text-6xl"
              }`}
            >
              {introTitle}
            </h1>
          </motion.div>

          {/* Main Stage: Flying Skateboard + Framed Portrait + Glowing Heart Portal */}
          <div className="relative z-20 flex h-72 w-full max-w-4xl items-center justify-center sm:h-80 md:h-96">
            {/* Glowing Magical Heart Destination */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={
                phase === 'heart'
                  ? { opacity: 1, scale: [1, 1.35, 1.15] }
                  : shouldReduceMotion
                    ? { opacity: 0.35, scale: 1 }
                    : { opacity: [0.35, 0.7, 0.35], scale: [0.95, 1.08, 0.95] }
              }
              transition={
                phase === 'heart'
                  ? { duration: 1.2, ease: 'easeOut' }
                  : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
              }
              className="pointer-events-none absolute right-[8%] flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#FFD700]/75 bg-gradient-to-br from-[#F8BBD0]/30 via-[#FFD700]/25 to-[#C62828]/30 shadow-[0_0_55px_rgba(255,215,0,0.45),0_0_95px_rgba(248,187,208,0.35)] sm:right-[10%] sm:h-32 sm:w-32"
            >
              <Heart className="h-12 w-12 fill-[#FFD700] text-[#FFF3C4] drop-shadow-[0_0_18px_rgba(255,215,0,0.95)] sm:h-16 sm:w-16" />
            </motion.div>

            {/* Magical Character Carrying Her Real Framed Photograph */}
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 0, scale: 0.92, x: 0, y: 0 }
                  : { opacity: 0, x: '-38vw', y: 24, rotate: -6, scale: 0.86 }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1, scale: 1, x: 0, y: 0 }
                  : phase === 'appear'
                    ? { opacity: 1, x: '-22vw', y: 12, rotate: -4, scale: 0.94 }
                    : phase === 'fly'
                      ? {
                          opacity: 1,
                          x: ['-22vw', '0vw', '12vw'],
                          y: [12, -16, 4],
                          rotate: [-4, 2, -2],
                          scale: [0.94, 1.04, 1],
                        }
                      : { opacity: 0, x: '22vw', y: -8, scale: 0.72, rotate: 6 }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0.7 }
                  : phase === 'fly'
                    ? { duration: 3.5, ease: 'easeInOut' }
                    : { duration: 1.05, ease: 'easeOut' }
              }
              className="relative flex flex-col items-center"
            >
              {/* Luxury Golden Framed Portrait of Her (/images/her-photo.jpg) */}
              <div className="relative -mb-4 rounded-2xl border-2 border-[#FFD700] bg-gradient-to-br from-[#FFD700]/80 via-[#F8BBD0]/50 to-[#B8860B]/85 p-1.5 shadow-[0_0_40px_rgba(255,215,0,0.45),0_0_70px_rgba(248,187,208,0.3)] sm:-mb-6 sm:rounded-3xl sm:p-2">
                <span className="absolute -top-3 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border border-[#FFF3C4] bg-[#C62828] shadow-[0_0_16px_rgba(255,215,0,0.8)]">
                  <Heart className="h-3.5 w-3.5 fill-[#FFD700] text-[#FFD700]" />
                </span>

                <div className="relative aspect-[3/4] w-28 overflow-hidden rounded-xl border border-[#FFF3C4]/65 bg-[#30121F] sm:w-36 md:w-40">
                  {photoError ? (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#30121F] to-[#180D16] p-3 text-center">
                      <Heart className="h-8 w-8 fill-[#F8BBD0] text-[#FFD700]" />
                    </div>
                  ) : (
                    <img
                      src="/images/her-photo.jpg"
                      alt="Her Beautiful Portrait"
                      onError={() => setPhotoError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#180D16]/35 via-transparent to-[#FFD700]/10"
                  />
                </div>
              </div>

              {/* Cute Magical Skater Character Riding the Hoverboard */}
              <FairytaleSkaterCharacter shouldReduceMotion={Boolean(shouldReduceMotion)} />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
