import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Heart, ImageOff, Sparkles, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'

// Real romantic photos from public/images/ — titles & captions come from LanguageContext
const MEMORY_PHOTOS = [
  { id: 1, src: '/images/her-photo.jpg', objectPos: 'object-top', span: 'col-span-2 row-span-2', floatY: [0, -6, 0], duration: 7.4 },
  { id: 2, src: '/images/floating-1.jpg', objectPos: 'object-center', span: 'col-span-1 row-span-1', floatY: [0, 5, 0], duration: 6.8 },
  { id: 3, src: '/images/floating-2.jpg', objectPos: 'object-center', span: 'col-span-1 row-span-1 lg:row-span-2', floatY: [0, -7, 0], duration: 8.2 },
  { id: 4, src: '/images/floating-3.jpg', objectPos: 'object-center', span: 'col-span-1 row-span-1', floatY: [0, 6, 0], duration: 7.9 },
  { id: 5, src: '/images/floating-4.jpg', objectPos: 'object-center', span: 'col-span-1 row-span-1', floatY: [0, -5, 0], duration: 6.6 },
  { id: 6, src: '/images/floating-5.jpg', objectPos: 'object-center', span: 'col-span-1 row-span-1 md:col-span-2 lg:col-span-2', floatY: [0, 6, 0], duration: 8.5 },
  { id: 7, src: '/images/floating-6.jpg', objectPos: 'object-top', span: 'col-span-1 row-span-1', floatY: [0, -6, 0], duration: 7.1 },
  { id: 8, src: '/images/floating-7.jpg', objectPos: 'object-center', span: 'col-span-1 row-span-1 lg:col-span-2', floatY: [0, 5, 0], duration: 8.0 },
  { id: 9, src: '/images/floating-8.jpg', objectPos: 'object-center', span: 'col-span-1 row-span-1 md:col-span-2 lg:col-span-2', floatY: [0, -5, 0], duration: 7.6 },
]

function MemoryCard({ memory, index, onOpen, shouldReduceMotion, missingLabel, isKhmer }) {
  const [hasError, setHasError] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay: (index % 4) * 0.06, ease: 'easeOut' }}
      className={`${memory.span} h-full`}
    >
      <motion.button
        type="button"
        onClick={() => onOpen(index)}
        animate={shouldReduceMotion ? { y: 0 } : { y: memory.floatY }}
        transition={
          shouldReduceMotion
            ? { duration: 0.2 }
            : {
                duration: memory.duration,
                repeat: Infinity,
                delay: (index % 3) * 0.4,
                ease: 'easeInOut',
              }
        }
        className="group relative flex h-full w-full overflow-hidden rounded-3xl border border-[#FFD700]/45 bg-[#30121F] p-1 text-left shadow-[0_14px_40px_rgba(0,0,0,0.52),0_0_24px_rgba(248,187,208,0.14)] transition-all duration-500 hover:z-10 hover:border-[#FFD700]/90 hover:shadow-[0_22px_60px_rgba(0,0,0,0.65),0_0_34px_rgba(255,215,0,0.32),0_0_48px_rgba(248,187,208,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
      >
        <div className="relative h-full w-full overflow-hidden rounded-[1.25rem] border border-[#F8BBD0]/25 bg-[#180D16]">
          {hasError ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-[#F8BBD0]/85">
              <ImageOff className="h-7 w-7 text-[#FFD700]/75" />
              <p className="text-[11px] font-medium tracking-wider uppercase">
                {missingLabel}
              </p>
            </div>
          ) : (
            <img
              src={memory.src}
              alt={memory.title}
              loading="lazy"
              onError={() => setHasError(true)}
              className={`h-full w-full object-cover ${memory.objectPos} transition-transform duration-700 ease-out group-hover:scale-110`}
            />
          )}

          {/* Soft base vignette + richer hover overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#180D16]/85 via-[#180D16]/15 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />

          {/* Corner Heart Badge */}
          <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#FFD700]/55 bg-[#180D16]/65 text-[#FFD700] shadow-[0_0_16px_rgba(255,215,0,0.28)] backdrop-blur-md transition-transform duration-300 group-hover:scale-110 sm:h-9 sm:w-9">
            <Heart className="h-3.5 w-3.5 fill-[#F8BBD0]/85 sm:h-4 sm:w-4" />
          </span>

          {/* Romantic Caption (always subtly visible, slides smoothly on hover) */}
          <div className="absolute inset-x-0 bottom-0 translate-y-1 p-3.5 transition-transform duration-500 ease-out group-hover:translate-y-0 sm:p-5">
            <h3
              className={`leading-tight font-semibold text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)] transition-colors duration-300 group-hover:text-[#FFD700] ${
                isKhmer
                  ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-sm sm:text-base lg:text-lg"
                  : "font-['Cormorant_Garamond',serif] text-lg sm:text-xl lg:text-2xl"
              }`}
            >
              {memory.title}
            </h3>
            <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#F8BBD0]/90 opacity-85 transition-opacity duration-500 group-hover:opacity-100 sm:text-xs lg:text-sm">
              {memory.caption}
            </p>
          </div>
        </div>
      </motion.button>
    </motion.div>
  )
}

export default function Gallery() {
  const { isKhmer, t } = useLanguage()
  const copy = t.gallery
  const [selectedIndex, setSelectedIndex] = useState(null)
  const shouldReduceMotion = useReducedMotion()

  const memories = MEMORY_PHOTOS.map((meta, index) => ({
    ...meta,
    ...copy.items[index],
  }))

  const showPrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + memories.length) % memories.length,
    )
  }

  const showNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % memories.length,
    )
  }

  useEffect(() => {
    if (selectedIndex === null) return
    const handleKey = (event) => {
      if (event.key === 'Escape') setSelectedIndex(null)
      if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + MEMORY_PHOTOS.length) % MEMORY_PHOTOS.length,
        )
      }
      if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % MEMORY_PHOTOS.length,
        )
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [selectedIndex])

  const activeMemory = selectedIndex !== null ? memories[selectedIndex] : null

  return (
    <section
      id="memories"
      className="relative z-20 overflow-x-clip px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.25rem] border border-[#FFD700]/30 bg-gradient-to-b from-[#30121F]/80 via-[#230C17]/85 to-[#180D16]/90 px-4 py-12 shadow-[0_30px_90px_rgba(0,0,0,0.6),0_0_60px_rgba(248,187,208,0.12)] backdrop-blur-xl sm:px-8 sm:py-16 lg:px-10">
        {/* Ambient Pink & Gold Lighting Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-20 h-64 w-64 rounded-full bg-[#F8BBD0]/14 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#FFD700]/12 blur-3xl"
        />

        {/* Subtle Decorative Floating Hearts & Sparkles */}
        <motion.span
          aria-hidden="true"
          animate={shouldReduceMotion ? {} : { y: [0, -8, 0], rotate: [-6, 6, -6] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-8 left-6 hidden text-[#FFB6C1]/65 sm:block"
        >
          <Heart className="h-5 w-5 fill-[#FFB6C1]/45 drop-shadow-[0_0_12px_rgba(248,187,208,0.75)]" />
        </motion.span>
        <motion.span
          aria-hidden="true"
          animate={shouldReduceMotion ? {} : { opacity: [0.4, 1, 0.4], scale: [0.85, 1.2, 0.85] }}
          transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-10 right-8 hidden text-[#FFD700]/80 sm:block"
        >
          <Sparkles className="h-6 w-6 drop-shadow-[0_0_12px_rgba(255,215,0,0.85)]" />
        </motion.span>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
          className="relative text-center"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-[#FFD700]/35 bg-[#180D16]/60 px-4 py-1.5 text-xs font-semibold tracking-[0.24em] text-[#FFD700] uppercase backdrop-blur-md">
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

          <p
            className={`mx-auto mt-3 max-w-2xl leading-relaxed text-white/90 ${
              isKhmer
                ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-base sm:text-lg"
                : "font-['Cormorant_Garamond',serif] text-xl italic sm:text-2xl"
            }`}
          >
            {copy.subtitle}
          </p>

          <div className="mx-auto mt-6 flex max-w-xs items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#FFD700]/75" />
            <Heart className="h-4 w-4 fill-[#C62828] text-[#FFD700]" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#FFD700]/75" />
          </div>
        </motion.div>

        {/* Responsive Luxury Bento Grid (2 cols mobile, 3 cols tablet, 4 cols desktop) */}
        <div className="relative mt-12 grid auto-rows-[11rem] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:gap-4 md:grid-cols-3 lg:auto-rows-[14rem] lg:grid-cols-4 lg:gap-5">
          {memories.map((memory, index) => (
            <MemoryCard
              key={memory.id}
              memory={memory}
              index={index}
              onOpen={setSelectedIndex}
              shouldReduceMotion={Boolean(shouldReduceMotion)}
              missingLabel={copy.missing}
              isKhmer={isKhmer}
            />
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeMemory && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0409]/92 p-3 backdrop-blur-xl sm:p-6"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label={copy.closeAria}
              className="fixed top-4 right-4 z-[60] flex h-11 w-11 items-center justify-center rounded-full border border-[#FFD700]/60 bg-[#30121F]/85 text-white shadow-[0_0_24px_rgba(255,215,0,0.28)] backdrop-blur-md transition-all hover:scale-105 hover:bg-[#C62828] hover:text-[#FFD700] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              key={activeMemory.id}
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[92svh] w-full max-w-4xl flex-col overflow-y-auto rounded-[2rem] border-2 border-[#FFD700]/65 bg-gradient-to-b from-[#30121F] to-[#180D16] shadow-[0_0_65px_rgba(255,215,0,0.2),0_30px_100px_rgba(0,0,0,0.85)]"
            >
              {/* Fullscreen Image Container */}
              <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#0F060C]">
                <img
                  src={activeMemory.src}
                  alt={activeMemory.title}
                  className="max-h-[68vh] w-full object-contain sm:max-h-[72vh]"
                />

                {/* Previous / Next Buttons */}
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label={copy.prevAria}
                  className="absolute top-1/2 left-2.5 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#FFD700]/55 bg-[#180D16]/75 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-[#C62828] hover:text-[#FFD700] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] sm:left-4 sm:h-12 sm:w-12"
                >
                  <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label={copy.nextAria}
                  className="absolute top-1/2 right-2.5 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#FFD700]/55 bg-[#180D16]/75 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-[#C62828] hover:text-[#FFD700] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] sm:right-4 sm:h-12 sm:w-12"
                >
                  <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
                </button>
              </div>

              {/* Caption Footer */}
              <div className="border-t border-[#FFD700]/25 bg-[#240B16]/95 px-5 py-4 text-center sm:px-8 sm:py-5">
                <h3
                  id="lightbox-title"
                  className={`font-semibold text-[#FFD700] ${
                    isKhmer
                      ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-xl sm:text-2xl"
                      : "font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl"
                  }`}
                >
                  {activeMemory.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#F8BBD0] sm:text-sm">
                  {activeMemory.caption}
                </p>
                <p className="mt-2 text-[11px] tracking-[0.22em] text-white/60 uppercase tabular-nums">
                  {selectedIndex + 1} / {memories.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
