import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function LoveLetter({ onContinue }) {
  const { isKhmer, t } = useLanguage()
  const copy = t.loveLetter
  const [visibleCount, setVisibleCount] = useState(0)

  // Reveal letter line by line once mounted
  useEffect(() => {
    if (visibleCount >= copy.lines.length) return
    const timer = setTimeout(
      () => setVisibleCount((prev) => prev + 1),
      visibleCount === 0 ? 300 : 650,
    )
    return () => clearTimeout(timer)
  }, [visibleCount, copy.lines.length])

  const allRevealed = visibleCount >= copy.lines.length

  return (
    <section
      id="letter"
      className="relative z-20 flex min-h-screen items-center justify-center px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          className="relative overflow-hidden rounded-[2rem] border border-[#FFD700]/45 bg-gradient-to-br from-[#30121F]/92 via-[#240B16]/92 to-[#180D16]/95 p-5 shadow-[0_30px_90px_rgba(0,0,0,0.68),0_0_50px_rgba(248,187,208,0.16)] backdrop-blur-2xl sm:rounded-[2.25rem] sm:p-12"
        >
          {/* Ambient Pink & Gold Inner Glows */}
          <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#FFD700]/14 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-60 w-60 rounded-full bg-[#F8BBD0]/18 blur-3xl" />

          {/* Corner Decorative Hearts */}
          <Heart
            aria-hidden="true"
            className="pointer-events-none absolute top-6 left-6 h-5 w-5 fill-[#FFB6C1]/40 text-[#FFD700]/60"
          />
          <Sparkles
            aria-hidden="true"
            className="pointer-events-none absolute top-6 right-6 h-5 w-5 text-[#FFD700]/65"
          />

          {/* Heading */}
          <div className="relative text-center">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#FFD700] uppercase">
              {copy.eyebrow}
            </p>
            <h2
              className={`mt-3 break-words text-[#F8BBD0] drop-shadow-[0_2px_18px_rgba(248,187,208,0.35)] ${
                isKhmer
                  ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-2xl font-bold leading-relaxed sm:text-4xl"
                  : "font-['Great_Vibes',cursive] text-4xl sm:text-6xl"
              }`}
            >
              {copy.heading}
            </h2>
            <div className="mx-auto mt-5 flex max-w-xs items-center gap-3">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#FFD700]/70" />
              <Heart className="h-4 w-4 fill-[#C62828] text-[#FFD700]" />
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#FFD700]/70" />
            </div>
          </div>

          {/* Letter Body with Line-by-Line Reveal */}
          <div
            className={`relative mt-8 space-y-4 text-white/95 sm:mt-9 sm:space-y-5 ${
              isKhmer
                ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-base leading-[1.95] sm:text-lg"
                : "font-['Cormorant_Garamond',serif] text-lg leading-relaxed sm:text-2xl"
            }`}
          >
            {copy.lines.map((line, index) => {
              const isVisible = index < visibleCount
              return (
                <motion.p
                  key={index}
                  initial={false}
                  animate={
                    isVisible
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 12 }
                  }
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className={
                    index === 0
                      ? isKhmer
                        ? 'text-lg font-semibold text-[#FFD700] sm:text-xl'
                        : 'font-semibold text-[#FFD700] italic sm:text-3xl'
                      : 'text-white/92'
                  }
                >
                  {line}
                </motion.p>
              )
            })}

            {/* Final Signature */}
            <motion.p
              initial={false}
              animate={
                allRevealed
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.94 }
              }
              transition={{ duration: 0.65, delay: 0.25 }}
              className="pt-4 text-center text-xl font-bold tracking-[0.08em] text-[#FFB6C1] drop-shadow-[0_0_20px_rgba(255,182,193,0.45)] sm:text-2xl"
            >
              {copy.signature}
            </motion.p>
          </div>

          {/* Actions */}
          <div className="relative mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {!allRevealed && (
              <button
                type="button"
                onClick={() => setVisibleCount(copy.lines.length)}
                className="min-h-[44px] w-full rounded-full border border-[#F8BBD0]/35 bg-white/8 px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#F8BBD0] uppercase transition-colors hover:border-[#FFD700]/60 hover:text-white sm:w-auto"
              >
                {copy.showAll}
              </button>
            )}

            <motion.button
              type="button"
              onClick={onContinue}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#FFD700]/75 bg-gradient-to-r from-[#C62828] via-[#E53935] to-[#C62828] px-8 py-3.5 text-sm font-semibold tracking-wider text-white uppercase shadow-[0_0_30px_rgba(255,215,0,0.3),0_12px_32px_rgba(198,40,40,0.45)] transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,215,0,0.5)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFD700]/50 sm:w-auto"
            >
              <Heart className="h-4 w-4 shrink-0 fill-[#F8BBD0] text-[#FFD700]" />
              <span>{copy.continueBtn}</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
