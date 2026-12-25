import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  ImageOff,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'

const AUTO_INTERVAL_MS = 4500

// All 9 real photos from public/images/ — captions come from LanguageContext
const SLIDE_PHOTOS = [
  { id: 1, src: '/images/her-photo.jpg' },
  { id: 2, src: '/images/floating-1.jpg' },
  { id: 3, src: '/images/floating-2.jpg' },
  { id: 4, src: '/images/floating-3.jpg' },
  { id: 5, src: '/images/floating-4.jpg' },
  { id: 6, src: '/images/floating-5.jpg' },
  { id: 7, src: '/images/floating-6.jpg' },
  { id: 8, src: '/images/floating-7.jpg' },
  { id: 9, src: '/images/floating-8.jpg' },
]

export default function RomanticSlideshow() {
  const { isKhmer, t } = useLanguage()
  const copy = t.slideshow
  const shouldReduceMotion = useReducedMotion()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [userToggled, setUserToggled] = useState(false)
  const [failedIds, setFailedIds] = useState({})

  const slides = SLIDE_PHOTOS.map((meta, index) => ({
    ...meta,
    caption: copy.captions[index],
    alt: `${t.floatingPhotoAlt} ${index + 1}`,
  }))

  // Respect prefers-reduced-motion until the user explicitly chooses Play
  const activePlaying = userToggled ? isPlaying : isPlaying && !shouldReduceMotion

  const goNextAuto = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % SLIDE_PHOTOS.length)
  }, [])

  // Auto-advance every 4.5 seconds while playing
  useEffect(() => {
    if (!activePlaying) return
    const timer = setInterval(goNextAuto, AUTO_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [activePlaying, goNextAuto])

  // Manual controls always pause automatic playback as requested
  const handleManualPrev = () => {
    setUserToggled(true)
    setIsPlaying(false)
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const handleManualNext = () => {
    setUserToggled(true)
    setIsPlaying(false)
    setCurrentIndex((prev) => (prev + 1) % slides.length)
  }

  const handleSelectSlide = (index) => {
    setUserToggled(true)
    setIsPlaying(false)
    setCurrentIndex(index)
  }

  const handlePlay = () => {
    setUserToggled(true)
    setIsPlaying(true)
  }

  const handlePause = () => {
    setUserToggled(true)
    setIsPlaying(false)
  }

  const currentSlide = slides[currentIndex]
  const hasError = Boolean(failedIds[currentSlide.id])

  return (
    <section
      id="slideshow"
      className="relative z-20 overflow-x-clip px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.25rem] border border-[#FFD700]/35 bg-gradient-to-b from-[#30121F]/88 via-[#220B16]/90 to-[#180D16]/95 px-4 py-12 shadow-[0_30px_90px_rgba(0,0,0,0.68),0_0_65px_rgba(248,187,208,0.14)] backdrop-blur-xl sm:px-8 sm:py-16 lg:px-12">
        {/* Soft Ambient Pink & Gold Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-[#F8BBD0]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#FFD700]/14 blur-3xl"
        />

        {/* Decorative Floating Hearts & Golden Sparkles */}
        <motion.span
          aria-hidden="true"
          animate={shouldReduceMotion ? {} : { y: [0, -10, 0], rotate: [-8, 8, -8] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-8 left-6 hidden text-[#FFB6C1]/70 sm:block"
        >
          <Heart className="h-5 w-5 fill-[#FFB6C1]/45 drop-shadow-[0_0_12px_rgba(248,187,208,0.8)]" />
        </motion.span>
        <motion.span
          aria-hidden="true"
          animate={shouldReduceMotion ? {} : { opacity: [0.35, 1, 0.35], scale: [0.85, 1.25, 0.85] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-10 right-8 hidden text-[#FFD700]/85 sm:block"
        >
          <Sparkles className="h-6 w-6 drop-shadow-[0_0_14px_rgba(255,215,0,0.9)]" />
        </motion.span>
        <motion.span
          aria-hidden="true"
          animate={shouldReduceMotion ? {} : { y: [0, -8, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 3.9, repeat: Infinity, delay: 0.6, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-10 left-8 hidden text-[#C62828]/80 sm:block"
        >
          <Heart className="h-5 w-5 fill-[#C62828]/60 text-[#FFD700]/80" />
        </motion.span>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="relative text-center"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-[#FFD700]/35 bg-[#180D16]/65 px-4 py-1.5 text-xs font-semibold tracking-[0.24em] text-[#FFD700] uppercase backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>{copy.badge}</span>
          </p>

          <h2
            className={`mt-4 text-[#F8BBD0] drop-shadow-[0_2px_20px_rgba(248,187,208,0.35)] ${
              isKhmer
                ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-2xl font-bold leading-relaxed sm:text-4xl"
                : "font-['Great_Vibes',cursive] text-5xl sm:text-6xl"
            }`}
          >
            {copy.heading}
          </h2>

          <div className="mx-auto mt-5 flex max-w-xs items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#FFD700]/75" />
            <Heart className="h-4 w-4 fill-[#C62828] text-[#FFD700]" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#FFD700]/75" />
          </div>
        </motion.div>

        {/* Cinematic Photo Stage */}
        <div className="relative mt-10">
          <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#FFD700]/70 bg-gradient-to-br from-[#FFD700]/35 via-[#F8BBD0]/20 to-[#B8860B]/40 p-1.5 shadow-[0_0_50px_rgba(255,215,0,0.22),0_0_75px_rgba(248,187,208,0.18),0_26px_70px_rgba(0,0,0,0.68)] sm:p-2">
            <div className="relative overflow-hidden rounded-[1.55rem] border border-[#F8BBD0]/35 bg-[#12070F]">
              {/* Image Viewport — preserves original quality & proportions */}
              <div className="relative flex h-[20rem] w-full items-center justify-center overflow-hidden sm:h-[27rem] md:h-[31rem] lg:h-[34rem]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 1.04 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.98 }
                    }
                    transition={{ duration: shouldReduceMotion ? 0.25 : 0.75, ease: 'easeInOut' }}
                    className="relative flex h-full w-full items-center justify-center"
                  >
                    {hasError ? (
                      <div className="flex flex-col items-center justify-center gap-3 p-8 text-center text-[#F8BBD0]/85">
                        <ImageOff className="h-10 w-10 text-[#FFD700]/75" />
                        <p className="text-xs font-medium tracking-wider uppercase">
                          {copy.missing}
                        </p>
                      </div>
                    ) : (
                      <img
                        src={currentSlide.src}
                        alt={currentSlide.alt}
                        onError={() =>
                          setFailedIds((prev) => ({ ...prev, [currentSlide.id]: true }))
                        }
                        className="h-full w-full object-contain"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Soft cinematic bottom vignette for readable caption */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#180D16]/95 via-[#180D16]/55 to-transparent"
                />

                {/* Photo Counter Pill */}
                <div className="absolute top-3.5 right-3.5 z-10 rounded-full border border-[#FFD700]/55 bg-[#180D16]/75 px-3.5 py-1 text-xs font-semibold tracking-[0.18em] text-[#FFD700] tabular-nums shadow-[0_0_18px_rgba(255,215,0,0.2)] backdrop-blur-md sm:top-5 sm:right-5">
                  {currentIndex + 1} / {slides.length}
                </div>

                {/* Live Status Pill */}
                <div className="absolute top-3.5 left-3.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-[#F8BBD0]/40 bg-[#180D16]/75 px-3 py-1 text-[11px] font-medium tracking-[0.16em] text-[#F8BBD0] uppercase backdrop-blur-md sm:top-5 sm:left-5">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      activePlaying ? 'bg-[#FFD700] shadow-[0_0_8px_rgba(255,215,0,0.9)]' : 'bg-[#F8BBD0]/60'
                    }`}
                  />
                  <span>{activePlaying ? copy.playing : copy.paused}</span>
                </div>

                {/* Overlay Side Arrow Buttons */}
                <button
                  type="button"
                  onClick={handleManualPrev}
                  aria-label={copy.prevAria}
                  className="absolute top-1/2 left-2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#FFD700]/55 bg-[#180D16]/70 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-[#C62828] hover:text-[#FFD700] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] sm:left-4"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleManualNext}
                  aria-label={copy.nextAria}
                  className="absolute top-1/2 right-2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#FFD700]/55 bg-[#180D16]/70 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-[#C62828] hover:text-[#FFD700] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] sm:right-4"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                {/* Animated Romantic Caption */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-4 pb-5 text-center sm:px-8 sm:pb-7">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={currentSlide.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: shouldReduceMotion ? 0.2 : 0.45 }}
                      className={`mx-auto max-w-2xl font-semibold text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)] ${
                        isKhmer
                          ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-base leading-relaxed sm:text-xl"
                          : "font-['Cormorant_Garamond',serif] text-xl italic sm:text-2xl lg:text-3xl"
                      }`}
                    >
                      &ldquo;{currentSlide.caption}&rdquo;
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>

              {/* Subtle Auto-Advance Progress Line */}
              <div className="h-1 w-full bg-white/10">
                {activePlaying && !shouldReduceMotion ? (
                  <motion.div
                    key={currentIndex}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTO_INTERVAL_MS / 1000, ease: 'linear' }}
                    className="h-full origin-left bg-gradient-to-r from-[#F8BBD0] via-[#FFD700] to-[#C62828]"
                  />
                ) : (
                  <div className="h-full w-full bg-[#FFD700]/25" />
                )}
              </div>
            </div>
          </div>

          {/* Control Bar: Previous, Play, Pause, Next + Counter */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleManualPrev}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#F8BBD0]/40 bg-white/8 px-4 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#F8BBD0] uppercase backdrop-blur-md transition-all duration-200 hover:border-[#FFD700]/70 hover:bg-white/14 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>{copy.prevBtn}</span>
            </button>

            <button
              type="button"
              onClick={handlePlay}
              disabled={activePlaying}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] ${
                activePlaying
                  ? 'border-[#FFD700]/35 bg-[#FFD700]/20 text-[#FFD700] opacity-75'
                  : 'border-[#FFD700]/80 bg-gradient-to-r from-[#C62828] to-[#8E1B1B] text-white shadow-[0_0_24px_rgba(255,215,0,0.3)] hover:scale-105'
              }`}
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>{copy.playBtn}</span>
            </button>

            <button
              type="button"
              onClick={handlePause}
              disabled={!activePlaying}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] ${
                !activePlaying
                  ? 'border-[#F8BBD0]/25 bg-white/5 text-[#F8BBD0]/60 opacity-75'
                  : 'border-[#FFD700]/65 bg-[#30121F] text-[#FFD700] shadow-[0_0_20px_rgba(255,215,0,0.2)] hover:scale-105 hover:bg-[#4A1427]'
              }`}
            >
              <Pause className="h-3.5 w-3.5 fill-current" />
              <span>{copy.pauseBtn}</span>
            </button>

            <button
              type="button"
              onClick={handleManualNext}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#F8BBD0]/40 bg-white/8 px-4 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#F8BBD0] uppercase backdrop-blur-md transition-all duration-200 hover:border-[#FFD700]/70 hover:bg-white/14 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
            >
              <span>{copy.nextBtn}</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Slide Dots Indicator */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {slides.map((slide, index) => {
              const isActive = index === currentIndex
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => handleSelectSlide(index)}
                  aria-label={`${copy.goTo} ${index + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] ${
                    isActive
                      ? 'w-8 bg-gradient-to-r from-[#F8BBD0] to-[#FFD700] shadow-[0_0_12px_rgba(255,215,0,0.7)]'
                      : 'w-2.5 bg-white/25 hover:bg-[#F8BBD0]/60'
                  }`}
                />
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
