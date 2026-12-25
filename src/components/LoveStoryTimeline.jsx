import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronRight, Heart, Sparkles, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'

// Exact 5 pairs of photos preserved in order; localized titles/tags/descriptions come from LanguageContext.
const MILESTONE_PHOTOS = [
  {
    id: 1,
    number: '01',
    photos: [
      { src: '/images/timeline/story-1.jpg', objectPos: 'object-[50%_32%]' },
      { src: '/images/timeline/story-2.jpg', objectPos: 'object-center' },
    ],
  },
  {
    id: 2,
    number: '02',
    photos: [
      { src: '/images/timeline/story-3.jpg', objectPos: 'object-center' },
      { src: '/images/timeline/story-4.jpg', objectPos: 'object-[50%_35%]' },
    ],
  },
  {
    id: 3,
    number: '03',
    photos: [
      { src: '/images/timeline/story-5.jpg', objectPos: 'object-[50%_70%]' },
      { src: '/images/timeline/story-6.jpg', objectPos: 'object-[50%_70%]' },
    ],
  },
  {
    id: 4,
    number: '04',
    photos: [
      { src: '/images/timeline/story-7.jpg', objectPos: 'object-center' },
      { src: '/images/timeline/story-8.jpg', objectPos: 'object-center' },
    ],
  },
  {
    id: 5,
    number: '05',
    photos: [
      { src: '/images/timeline/story-9.jpg', objectPos: 'object-[50%_35%]' },
      { src: '/images/timeline/story-10.jpg', objectPos: 'object-[50%_30%]' },
    ],
  },
]

function MilestonePhoto({ src, alt, objectPos = 'object-center', aspectClass = 'aspect-[4/3]', placeholderText = 'Memory Placeholder' }) {
  const [hasError, setHasError] = useState(false)

  if (!src || hasError) {
    return (
      <div
        className={`flex ${aspectClass} w-full flex-col items-center justify-center gap-2 rounded-2xl border border-[#FFD700]/35 bg-gradient-to-br from-[#30121F] via-[#4A1427]/80 to-[#180D16] p-4 text-center`}
      >
        <Heart className="h-8 w-8 fill-[#F8BBD0]/60 text-[#FFD700] drop-shadow-[0_0_12px_rgba(255,215,0,0.75)]" />
        <span className="text-[10px] font-medium tracking-[0.2em] text-[#F8BBD0]/80 uppercase">
          {placeholderText}
        </span>
      </div>
    )
  }

  return (
    <div
      className={`relative ${aspectClass} w-full overflow-hidden rounded-2xl border border-[#FFD700]/45 bg-[#180D16] shadow-[0_10px_28px_rgba(0,0,0,0.45)]`}
    >
      <img
        key={src}
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${objectPos} transition-transform duration-500 group-hover:scale-105`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#180D16]/45 via-transparent to-[#FFD700]/8"
      />
    </div>
  )
}

export default function LoveStoryTimeline() {
  const { isKhmer, t } = useLanguage()
  const copy = t.beautyOfYou
  const shouldReduceMotion = useReducedMotion()
  const [exploreCount, setExploreCount] = useState(0)
  const [expandedId, setExpandedId] = useState(null)
  const storyExplored = exploreCount > 0

  const milestones = MILESTONE_PHOTOS.map((meta, index) => ({
    ...meta,
    ...copy.items[index],
  }))

  const expandedMilestone = expandedId !== null ? milestones.find((item) => item.id === expandedId) : null

  const handleExploreStory = () => {
    setExploreCount((prev) => prev + 1)
    const timelineEl = document.getElementById('love-story-timeline')
    if (timelineEl) {
      timelineEl.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' })
    }
  }

  useEffect(() => {
    if (expandedId === null) return
    const handleKey = (event) => {
      if (event.key === 'Escape') setExpandedId(null)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [expandedId])

  return (
    <section
      id="love-story"
      aria-labelledby="love-story-heading"
      className="relative z-20 overflow-x-clip px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.25rem] border border-[#FFD700]/35 bg-gradient-to-b from-[#30121F]/88 via-[#220B16]/90 to-[#180D16]/95 px-5 py-14 shadow-[0_30px_90px_rgba(0,0,0,0.68),0_0_65px_rgba(248,187,208,0.14)] backdrop-blur-xl sm:px-8 sm:py-16 lg:px-12">
        {/* Ambient Soft Pink & Gold Background Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#FFD700]/14 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#F8BBD0]/14 blur-3xl"
        />

        {/* Subtle Floating Hearts & Sparkles */}
        <motion.span
          aria-hidden="true"
          animate={shouldReduceMotion ? {} : { y: [0, -10, 0], rotate: [-8, 8, -8] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-8 left-6 hidden text-[#FFB6C1]/70 sm:block"
        >
          <Heart className="h-5 w-5 fill-[#FFB6C1]/45 drop-shadow-[0_0_12px_rgba(248,187,208,0.8)]" />
        </motion.span>
        <motion.span
          aria-hidden="true"
          animate={shouldReduceMotion ? {} : { opacity: [0.35, 1, 0.35], scale: [0.85, 1.25, 0.85] }}
          transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-10 right-8 hidden text-[#FFD700]/85 sm:block"
        >
          <Sparkles className="h-6 w-6 drop-shadow-[0_0_14px_rgba(255,215,0,0.9)]" />
        </motion.span>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.7 }}
          className="relative text-center"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-[#FFD700]/35 bg-[#180D16]/65 px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-[#FFD700] uppercase backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>{copy.badge}</span>
          </p>

          <h2
            id="love-story-heading"
            className={`mt-4 break-words text-[#F8BBD0] drop-shadow-[0_2px_20px_rgba(248,187,208,0.35)] ${
              isKhmer
                ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-2xl font-bold leading-relaxed sm:text-4xl"
                : "font-['Great_Vibes',cursive] text-4xl sm:text-6xl"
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

          <div className="mt-8 flex justify-center">
            <motion.button
              type="button"
              onClick={handleExploreStory}
              aria-label={copy.exploreAria}
              whileHover={shouldReduceMotion ? {} : { scale: 1.04, y: -2 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#FFD700]/80 bg-gradient-to-r from-[#C62828] via-[#E53935] to-[#C62828] px-8 py-3.5 text-sm font-semibold tracking-wider text-white uppercase shadow-[0_0_30px_rgba(255,215,0,0.3),0_12px_32px_rgba(198,40,40,0.45)] transition-all duration-300 hover:shadow-[0_0_42px_rgba(255,215,0,0.5)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFD700]/50"
            >
              <Heart className="h-4 w-4 shrink-0 fill-[#F8BBD0] text-[#FFD700]" />
              <span>{copy.exploreBtn}</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Vertical Timeline */}
        <div id="love-story-timeline" className="relative mt-16 scroll-mt-8">
          {/* Animated Glowing Golden Timeline Line */}
          <motion.div
            key={`line-${exploreCount}`}
            aria-hidden="true"
            initial={shouldReduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: shouldReduceMotion ? 0.2 : 1.15, ease: 'easeOut' }}
            className="absolute top-0 bottom-0 left-4 w-0.5 origin-top bg-gradient-to-b from-[#FFD700]/30 via-[#FFD700] to-[#F8BBD0]/60 shadow-[0_0_16px_rgba(255,215,0,0.65)] sm:left-5 lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="space-y-10 lg:space-y-14">
            {milestones.map((milestone, index) => {
              const isLeft = index % 2 === 0
              const revealDelay = storyExplored && !shouldReduceMotion ? index * 0.28 : (index % 2) * 0.08

              return (
                <motion.div
                  key={`${milestone.id}-${exploreCount}`}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
                  whileInView={storyExplored ? undefined : { opacity: 1, y: 0 }}
                  animate={storyExplored ? { opacity: 1, y: 0 } : undefined}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.2 : 0.6,
                    delay: revealDelay,
                    ease: 'easeOut',
                  }}
                  className="relative grid items-center lg:grid-cols-2 lg:gap-12"
                >
                  {/* Heart-Shaped Milestone Indicator */}
                  <motion.div
                    animate={shouldReduceMotion ? {} : { scale: [1, 1.1, 1] }}
                    transition={{
                      duration: 2.8,
                      repeat: Infinity,
                      delay: index * 0.3,
                      ease: 'easeInOut',
                    }}
                    className="absolute top-6 left-4 z-10 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#FFD700]/80 bg-gradient-to-br from-[#C62828] to-[#30121F] text-[#FFD700] shadow-[0_0_24px_rgba(255,215,0,0.45),0_0_36px_rgba(248,187,208,0.2)] sm:left-5 sm:h-11 sm:w-11 lg:top-1/2 lg:left-1/2 lg:-translate-y-1/2"
                  >
                    <Heart className="h-4 w-4 fill-[#F8BBD0] text-[#FFD700] sm:h-5 sm:w-5" />
                  </motion.div>

                  {/* Milestone Card */}
                  <div
                    className={`pl-11 sm:pl-14 lg:pl-0 ${
                      isLeft ? 'lg:col-start-1 lg:pr-6' : 'lg:col-start-2 lg:pl-6'
                    }`}
                  >
                    <motion.article
                      whileHover={shouldReduceMotion ? {} : { y: -5 }}
                      className="flex"
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedId(milestone.id)}
                        aria-label={`${copy.viewChapter}: ${milestone.number} ${milestone.title}`}
                        className="group relative w-full overflow-hidden rounded-3xl border border-[#FFD700]/35 bg-gradient-to-br from-[#30121F]/85 via-[#240B16]/85 to-[#180D16]/90 p-5 text-left shadow-[0_18px_48px_rgba(0,0,0,0.48),0_0_24px_rgba(248,187,208,0.12)] backdrop-blur-xl transition-all duration-300 hover:border-[#FFD700]/75 hover:shadow-[0_22px_58px_rgba(0,0,0,0.6),0_0_32px_rgba(255,215,0,0.22)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] sm:p-6"
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFD700]/70 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                        />

                        {/* Preview Photos */}
                        <div className="mb-4 grid grid-cols-2 gap-2.5">
                          <MilestonePhoto
                            src={milestone.photos[0]?.src}
                            objectPos={milestone.photos[0]?.objectPos}
                            alt={`${milestone.title} 1`}
                            aspectClass="aspect-[4/3]"
                            placeholderText={copy.placeholder}
                          />
                          <MilestonePhoto
                            src={milestone.photos[1]?.src}
                            objectPos={milestone.photos[1]?.objectPos}
                            alt={`${milestone.title} 2`}
                            aspectClass="aspect-[4/3]"
                            placeholderText={copy.placeholder}
                          />
                        </div>

                        {/* Number & Romantic Tag */}
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full border border-[#FFD700]/55 bg-[#FFD700]/12 px-3 py-0.5 text-[11px] font-bold tracking-[0.18em] text-[#FFD700] uppercase">
                            {milestone.number}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] text-[#F8BBD0]/85">
                            <Heart className="h-3 w-3 fill-[#F8BBD0]/75 text-[#FFD700]" />
                            {milestone.tag}
                          </span>
                        </div>

                        <h3
                          className={`mt-3 font-semibold text-white transition-colors duration-300 group-hover:text-[#FFD700] ${
                            isKhmer
                              ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-xl leading-relaxed sm:text-2xl"
                              : "font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl"
                          }`}
                        >
                          {milestone.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-[#F8BBD0]/88 sm:text-base">
                          {milestone.description}
                        </p>

                        <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold tracking-[0.16em] text-[#FFD700] uppercase">
                          <span>{copy.viewChapter}</span>
                          <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </button>
                    </motion.article>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Final Golden Heart & Closing Message */}
        <motion.div
          key={`closing-${exploreCount}`}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.94 }}
          whileInView={storyExplored ? undefined : { opacity: 1, y: 0, scale: 1 }}
          animate={storyExplored ? { opacity: 1, y: 0, scale: 1 } : undefined}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0.2 : 0.7,
            delay: storyExplored && !shouldReduceMotion ? milestones.length * 0.28 : 0.1,
          }}
          className="relative mt-16 flex flex-col items-center text-center"
        >
          <motion.div
            animate={shouldReduceMotion ? {} : { scale: [1, 1.14, 1] }}
            transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#FFD700]/85 bg-gradient-to-br from-[#FFD700]/30 via-[#F8BBD0]/20 to-[#C62828]/40 shadow-[0_0_45px_rgba(255,215,0,0.45),0_0_75px_rgba(248,187,208,0.28)]"
          >
            <Heart className="h-10 w-10 fill-[#FFD700] text-[#FFF3C4] drop-shadow-[0_0_16px_rgba(255,215,0,0.95)]" />
          </motion.div>

          <p
            className={`mt-6 max-w-2xl leading-relaxed text-white ${
              isKhmer
                ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-lg leading-[1.9] sm:text-xl"
                : "font-['Cormorant_Garamond',serif] text-2xl italic sm:text-3xl"
            }`}
          >
            {copy.closing}
          </p>
        </motion.div>
      </div>

      {/* Expanded Milestone Detail Modal */}
      <AnimatePresence>
        {expandedMilestone && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="milestone-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpandedId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0409]/88 p-4 backdrop-blur-xl"
          >
            <motion.div
              key={expandedMilestone.id}
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: shouldReduceMotion ? 0.18 : 0.3 }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border-2 border-[#FFD700]/65 bg-gradient-to-b from-[#30121F] to-[#180D16] p-6 shadow-[0_0_65px_rgba(255,215,0,0.22),0_30px_100px_rgba(0,0,0,0.85)] sm:p-8"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD700]/50 bg-[#FFD700]/12 px-3.5 py-1 text-[11px] font-bold tracking-[0.14em] text-[#FFD700] uppercase sm:text-xs">
                  <Heart className="h-3.5 w-3.5 shrink-0 fill-[#F8BBD0]" />
                  <span>{expandedMilestone.number} · {expandedMilestone.title}</span>
                </span>

                <button
                  type="button"
                  onClick={() => setExpandedId(null)}
                  aria-label={copy.closeAria}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FFD700]/50 bg-[#180D16]/75 text-white transition-colors hover:bg-[#C62828] hover:text-[#FFD700] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <h3
                id="milestone-modal-title"
                className={`mt-4 font-bold text-white ${
                  isKhmer
                    ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-2xl leading-relaxed sm:text-3xl"
                    : "font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl"
                }`}
              >
                {expandedMilestone.title}
              </h3>

              <p className="mt-2 inline-flex items-center gap-1.5 text-xs tracking-wider text-[#F8BBD0]/85 uppercase">
                <Heart className="h-3.5 w-3.5 fill-[#F8BBD0]/75 text-[#FFD700]" />
                {expandedMilestone.tag}
              </p>

              {/* Full Expanded Photos */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <MilestonePhoto
                  src={expandedMilestone.photos[0]?.src}
                  objectPos={expandedMilestone.photos[0]?.objectPos}
                  alt={`${expandedMilestone.title} 1`}
                  aspectClass="aspect-[4/3]"
                  placeholderText={copy.placeholder}
                />
                <MilestonePhoto
                  src={expandedMilestone.photos[1]?.src}
                  objectPos={expandedMilestone.photos[1]?.objectPos}
                  alt={`${expandedMilestone.title} 2`}
                  aspectClass="aspect-[4/3]"
                  placeholderText={copy.placeholder}
                />
              </div>

              <p
                className={`mt-6 leading-relaxed text-white/95 ${
                  isKhmer
                    ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-base leading-[1.95] sm:text-lg"
                    : "font-['Cormorant_Garamond',serif] text-xl italic sm:text-2xl"
                }`}
              >
                &ldquo;{expandedMilestone.description}&rdquo;
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
