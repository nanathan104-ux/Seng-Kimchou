import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Sparkles, Star } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'

const PORTRAIT_HEARTS = [
  { id: 1, pos: '-top-4 -left-2 sm:-top-5 sm:-left-8', size: 'h-5 w-5 sm:h-7 sm:w-7', color: 'fill-[#FFB6C1] text-[#FFD700]', delay: 0, drift: -10 },
  { id: 2, pos: 'top-10 -right-2 sm:-right-10', size: 'h-5 w-5 sm:h-6 sm:w-6', color: 'fill-[#C62828] text-[#F8BBD0]', delay: 0.6, drift: -12 },
  { id: 3, pos: 'bottom-16 -left-2 sm:-left-11', size: 'h-5 w-5 sm:h-6 sm:w-6', color: 'fill-[#F8BBD0] text-[#FFD700]', delay: 1.1, drift: -9 },
  { id: 4, pos: '-bottom-4 -right-2 sm:-right-8', size: 'h-5 w-5 sm:h-7 sm:w-7', color: 'fill-[#C62828] text-[#FFD700]', delay: 0.3, drift: -11 },
]

const PORTRAIT_SPARKLES = [
  { id: 1, pos: '-top-7 right-4 sm:-top-8 sm:right-6', size: 'h-5 w-5 sm:h-6 sm:w-6', delay: 0.2 },
  { id: 2, pos: 'top-1/3 -left-2 sm:-left-12', size: 'h-4 w-4 sm:h-5 sm:w-5', delay: 0.9 },
  { id: 3, pos: 'bottom-1/3 -right-2 sm:-right-12', size: 'h-4 w-4 sm:h-5 sm:w-5', delay: 1.4 },
  { id: 4, pos: '-bottom-6 left-5 sm:-bottom-7 sm:left-8', size: 'h-4 w-4 sm:h-5 sm:w-5', delay: 0.5 },
]

export default function HerPortrait() {
  const { isKhmer, t } = useLanguage()
  const copy = t.herPortrait
  const [imageError, setImageError] = useState(false)

  return (
    <section
      id="her-portrait"
      className="relative z-20 flex min-h-screen items-center justify-center overflow-x-clip px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-[#FFD700]/35 bg-[#30121F]/70 px-4 py-1.5 text-xs font-semibold tracking-[0.24em] text-[#FFD700] uppercase shadow-[0_0_24px_rgba(255,215,0,0.16)] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>{copy.badge}</span>
          </p>

          <h2
            className={`mt-5 text-[#F8BBD0] drop-shadow-[0_2px_22px_rgba(248,187,208,0.4)] ${
              isKhmer
                ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-3xl font-bold leading-relaxed sm:text-5xl"
                : "font-['Great_Vibes',cursive] text-4xl sm:text-6xl lg:text-7xl"
            }`}
          >
            {copy.heading}
          </h2>

          <p
            className={`mx-auto mt-3 max-w-xl leading-relaxed text-white/90 ${
              isKhmer
                ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-base sm:text-lg"
                : "font-['Cormorant_Garamond',serif] text-xl italic sm:text-2xl"
            }`}
          >
            {copy.subtitle}
          </p>
        </motion.div>

        {/* Floating Golden Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 28 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="relative mt-14 flex items-center justify-center"
        >
          {/* Ambient Pink & Gold Glowing Halo Behind Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-8 rounded-full bg-gradient-to-tr from-[#FFD700]/22 via-[#F8BBD0]/22 to-[#C62828]/25 blur-3xl sm:-inset-12"
          />

          {/* Floating Hearts Around Portrait */}
          {PORTRAIT_HEARTS.map((heart) => (
            <motion.span
              key={heart.id}
              aria-hidden="true"
              animate={{ y: [0, heart.drift, 0], scale: [1, 1.15, 1], rotate: [-8, 8, -8] }}
              transition={{
                duration: 3.6 + heart.delay,
                repeat: Infinity,
                delay: heart.delay,
                ease: 'easeInOut',
              }}
              className={`pointer-events-none absolute z-30 drop-shadow-[0_0_14px_rgba(248,187,208,0.75)] ${heart.pos}`}
            >
              <Heart className={`${heart.size} ${heart.color}`} />
            </motion.span>
          ))}

          {/* Twinkling Sparkles Around Portrait */}
          {PORTRAIT_SPARKLES.map((sparkle) => (
            <motion.span
              key={sparkle.id}
              aria-hidden="true"
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.25, 0.8], rotate: [0, 18, 0] }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                delay: sparkle.delay,
                ease: 'easeInOut',
              }}
              className={`pointer-events-none absolute z-30 text-[#FFD700] drop-shadow-[0_0_14px_rgba(255,215,0,0.9)] ${sparkle.pos}`}
            >
              <Sparkles className={sparkle.size} />
            </motion.span>
          ))}

          {/* Gentle Up-and-Down Floating + Slight Rotation */}
          <motion.div
            animate={{ y: [0, -12, 0], rotate: [-1.2, 1.2, -1.2] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-20"
          >
            {/* Outer Luxury Golden Decorative Frame */}
            <div className="relative rounded-[2.25rem] border-2 border-[#FFD700]/80 bg-gradient-to-br from-[#FFD700]/75 via-[#F8BBD0]/45 to-[#B8860B]/85 p-2 shadow-[0_0_55px_rgba(255,215,0,0.32),0_0_90px_rgba(248,187,208,0.22),0_28px_70px_rgba(0,0,0,0.65)] sm:p-2.5">
              {/* Inner Dark Wine Matting & Fine Gold Border */}
              <div className="relative rounded-[1.85rem] border border-[#FFF3C4]/60 bg-gradient-to-b from-[#30121F] to-[#180D16] p-2.5 sm:p-3">
                {/* Top Crown Star Ornament */}
                <div className="absolute -top-5 left-1/2 z-20 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#FFF3C4] bg-gradient-to-br from-[#C62828] to-[#30121F] shadow-[0_0_20px_rgba(255,215,0,0.7)]">
                  <Star className="h-4 w-4 fill-[#FFD700] text-[#FFD700]" />
                </div>

                {/* Portrait Image Container */}
                <div className="relative aspect-[3/4] w-[min(17rem,calc(100vw-4.75rem))] overflow-hidden rounded-[1.4rem] border border-[#FFD700]/45 bg-gradient-to-br from-[#30121F] via-[#4A1427] to-[#180D16] sm:w-[21rem] md:w-[24rem]">
                  {imageError ? (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-8 text-center">
                      <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#FFD700]/60 bg-[#C62828]/30 shadow-[0_0_30px_rgba(248,187,208,0.35)]">
                        <Heart className="h-10 w-10 fill-[#F8BBD0] text-[#FFD700]" />
                      </div>
                      <p className="font-['Great_Vibes',cursive] text-4xl text-[#FFD700]">
                        {copy.missingTitle}
                      </p>
                      <p className="text-xs leading-relaxed tracking-wider text-[#F8BBD0]/85 uppercase">
                        {copy.missingHint1}
                        <br />
                        public/images/her-photo.jpg
                      </p>
                    </div>
                  ) : (
                    <img
                      src="/images/her-photo.jpg"
                      alt={copy.imgAlt}
                      onError={() => setImageError(true)}
                      className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                    />
                  )}

                  {/* Soft Romantic Vignette Overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#180D16]/45 via-transparent to-[#FFD700]/8" />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Additional Romantic Text Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="relative mt-12 max-w-xl rounded-3xl border border-[#FFD700]/30 bg-[#30121F]/65 px-7 py-6 shadow-[0_18px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-10"
        >
          <div className="mx-auto mb-4 flex max-w-[10rem] items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#FFD700]/70" />
            <Heart className="h-4 w-4 fill-[#C62828] text-[#FFD700]" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#FFD700]/70" />
          </div>

          <p
            className={`font-semibold text-[#FFD700] ${
              isKhmer
                ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-lg leading-relaxed sm:text-xl"
                : "font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl"
            }`}
          >
            {copy.line1}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#F8BBD0]/90 sm:text-base">
            {copy.line2}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
