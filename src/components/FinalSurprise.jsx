import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Sparkles, Star } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function FinalSurprise({ onSendLove }) {
  const { isKhmer, t } = useLanguage()
  const copy = t.finalSurprise
  const [loveSent, setLoveSent] = useState(false)

  const handleClick = () => {
    setLoveSent(true)
    onSendLove()
  }

  return (
    <section
      id="forever"
      className="relative z-20 overflow-x-clip px-4 pt-20 pb-40 sm:px-6 sm:pb-36 lg:px-8"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[2rem] border-2 border-[#FFD700]/45 bg-gradient-to-br from-[#30121F]/90 via-[#421224]/90 to-[#180D16]/95 px-5 py-11 text-center shadow-[0_30px_90px_rgba(0,0,0,0.68),0_0_55px_rgba(255,215,0,0.16)] backdrop-blur-2xl sm:rounded-[2.5rem] sm:px-14 sm:py-16"
        >
          {/* Ambient Glows */}
          <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full bg-[#FFD700]/16 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full bg-[#F8BBD0]/18 blur-3xl" />

          {/* Ornament Divider */}
          <div className="relative mx-auto mb-6 flex max-w-xs items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#FFD700]/75" />
            <Star className="h-5 w-5 fill-[#FFD700] text-[#FFD700] drop-shadow-[0_0_12px_rgba(255,215,0,0.9)]" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#FFD700]/75" />
          </div>

          <h2
            className={`relative text-[#F8BBD0] ${
              isKhmer
                ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-3xl font-bold leading-relaxed sm:text-5xl"
                : "font-['Great_Vibes',cursive] text-4xl sm:text-6xl"
            }`}
          >
            {copy.heading}
          </h2>

          <div
            className={`relative mx-auto mt-6 max-w-xl space-y-3 text-white/95 ${
              isKhmer
                ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-base leading-relaxed sm:text-lg"
                : "font-['Cormorant_Garamond',serif] text-xl leading-relaxed sm:text-2xl"
            }`}
          >
            <p>{copy.line1}</p>
            <p>{copy.line2}</p>
            <p className={`text-[#FFD700] ${isKhmer ? 'font-medium' : 'italic'}`}>{copy.line3}</p>
          </div>

          <p
            className={`relative mt-8 font-bold text-white drop-shadow-[0_2px_20px_rgba(255,215,0,0.3)] ${
              isKhmer
                ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-2xl leading-relaxed sm:text-3xl"
                : "font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl"
            }`}
          >
            {copy.merry}
          </p>

          {/* Final Interactive Button */}
          <div className="relative mt-9 flex flex-col items-center">
            <motion.button
              type="button"
              onClick={handleClick}
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-[#FFD700]/80 bg-gradient-to-r from-[#C62828] via-[#E53935] to-[#C62828] px-9 py-4 text-base font-bold tracking-wide text-white shadow-[0_0_38px_rgba(255,215,0,0.38),0_14px_38px_rgba(198,40,40,0.55)] transition-all duration-300 hover:shadow-[0_0_55px_rgba(255,215,0,0.6)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFD700]/55"
            >
              <Heart className="h-5 w-5 shrink-0 fill-[#F8BBD0] text-[#FFD700]" />
              <span>{copy.btn}</span>
            </motion.button>

            <AnimatePresence>
              {loveSent && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.75, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="mt-7 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-[#FFD700]/65 bg-[#FFD700]/16 px-4 py-3 text-center shadow-[0_0_35px_rgba(255,215,0,0.3)] backdrop-blur-md sm:px-7"
                >
                  <Sparkles className="h-4 w-4 shrink-0 text-[#FFD700] sm:h-5 sm:w-5" />
                  <span className="text-sm font-bold tracking-[0.08em] text-[#FFD700] uppercase sm:text-xl sm:tracking-[0.12em]">
                    {copy.reveal}
                  </span>
                  <Sparkles className="h-4 w-4 shrink-0 text-[#FFD700] sm:h-5 sm:w-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
