import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { HandHeart, Heart, ShieldCheck, Smile, Sparkles, Star, Sun } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'

const PROMISE_META = [
  { id: 1, number: '01', icon: ShieldCheck },
  { id: 2, number: '02', icon: Star },
  { id: 3, number: '03', icon: Smile },
  { id: 4, number: '04', icon: HandHeart },
  { id: 5, number: '05', icon: Sun },
  { id: 6, number: '06', icon: Heart },
]

export default function LovePromise() {
  const { isKhmer, t } = useLanguage()
  const copy = t.lovePromise
  const shouldReduceMotion = useReducedMotion()
  const [promisesRevealed, setPromisesRevealed] = useState(false)
  const [openedIds, setOpenedIds] = useState([])
  const [showForeverMessage, setShowForeverMessage] = useState(false)

  const handleReadPromises = () => {
    setPromisesRevealed(true)
    setOpenedIds(PROMISE_META.map((item) => item.id))
  }

  const handleToggleSingle = (id) => {
    setOpenedIds((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }

  const allOpened = openedIds.length === PROMISE_META.length

  return (
    <section
      id="promises"
      aria-labelledby="promises-heading"
      className="relative z-20 overflow-x-clip px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.25rem] border border-[#FFD700]/35 bg-gradient-to-b from-[#30121F]/88 via-[#220B16]/90 to-[#180D16]/95 px-5 py-14 shadow-[0_30px_90px_rgba(0,0,0,0.68),0_0_65px_rgba(248,187,208,0.14)] backdrop-blur-xl sm:px-8 sm:py-16 lg:px-12">
        {/* Soft Background Gradients & Ambient Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-20 h-64 w-64 rounded-full bg-[#F8BBD0]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#FFD700]/14 blur-3xl"
        />

        {/* Decorative Floating Hearts & Sparkles */}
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
        <motion.span
          aria-hidden="true"
          animate={shouldReduceMotion ? {} : { y: [0, -8, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 3.9, repeat: Infinity, delay: 0.6, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-10 right-8 hidden text-[#C62828]/80 sm:block"
        >
          <Heart className="h-5 w-5 fill-[#C62828]/60 text-[#FFD700]/80" />
        </motion.span>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.7 }}
          className="relative text-center"
        >
          {/* Pulsing Golden Heart Decoration */}
          <motion.div
            animate={shouldReduceMotion ? {} : { scale: [1, 1.12, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#FFD700]/70 bg-gradient-to-br from-[#C62828] via-[#8E1B1B] to-[#30121F] shadow-[0_0_32px_rgba(255,215,0,0.38),0_0_50px_rgba(248,187,208,0.2)]"
          >
            <Heart className="h-8 w-8 fill-[#FFD700] text-[#FFF3C4] drop-shadow-[0_0_12px_rgba(255,215,0,0.9)]" />
          </motion.div>

          <h2
            id="promises-heading"
            className={`break-words text-[#F8BBD0] drop-shadow-[0_2px_20px_rgba(248,187,208,0.35)] ${
              isKhmer
                ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-2xl font-bold leading-relaxed sm:text-4xl"
                : "font-['Great_Vibes',cursive] text-4xl sm:text-6xl"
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

          <div className="mx-auto mt-6 flex max-w-xs items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#FFD700]/75" />
            <Sparkles className="h-4 w-4 text-[#FFD700]" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#FFD700]/75" />
          </div>

          {/* Primary Action Button */}
          <div className="mt-8 flex justify-center">
            <motion.button
              type="button"
              onClick={handleReadPromises}
              aria-label={copy.readAria}
              whileHover={shouldReduceMotion ? {} : { scale: 1.04, y: -2 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#FFD700]/80 bg-gradient-to-r from-[#C62828] via-[#E53935] to-[#C62828] px-8 py-3.5 text-sm font-semibold tracking-wider text-white uppercase shadow-[0_0_30px_rgba(255,215,0,0.3),0_12px_32px_rgba(198,40,40,0.45)] transition-all duration-300 hover:shadow-[0_0_42px_rgba(255,215,0,0.5)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFD700]/50"
            >
              <Heart className="h-4 w-4 shrink-0 fill-[#F8BBD0] text-[#FFD700]" />
              <span>{copy.readBtn}</span>
            </motion.button>
          </div>
        </motion.div>

        {/* 6 Promise Cards Grid (1 col mobile, 2 col tablet, 3 col desktop) */}
        <div className="relative mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {PROMISE_META.map((promise, index) => {
            const Icon = promise.icon
            const text = copy.items[index]
            const isOpen = openedIds.includes(promise.id)
            const staggerDelay = promisesRevealed && !shouldReduceMotion ? index * 0.35 : 0

            return (
              <motion.article
                key={promise.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: shouldReduceMotion ? 0.2 : 0.6,
                  delay: shouldReduceMotion ? 0 : (index % 3) * 0.08,
                }}
                whileHover={shouldReduceMotion ? {} : { y: -6 }}
                className="flex"
              >
                <button
                  type="button"
                  onClick={() => handleToggleSingle(promise.id)}
                  aria-label={isOpen ? `${copy.promiseLabel} ${promise.number}: ${text}` : `${copy.tapToReveal} ${promise.number}`}
                  aria-expanded={isOpen}
                  className={`group relative flex min-h-[13.5rem] w-full flex-col items-center justify-center overflow-hidden rounded-3xl border p-6 text-center backdrop-blur-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] ${
                    isOpen
                      ? 'border-[#FFD700]/65 bg-gradient-to-br from-[#30121F]/90 via-[#441326]/85 to-[#180D16]/90 shadow-[0_18px_48px_rgba(0,0,0,0.5),0_0_28px_rgba(255,215,0,0.18)]'
                      : 'border-[#F8BBD0]/30 bg-gradient-to-br from-[#30121F]/70 to-[#180D16]/80 shadow-[0_14px_38px_rgba(0,0,0,0.42)] hover:border-[#FFD700]/60 hover:shadow-[0_18px_44px_rgba(248,187,208,0.18)]'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFD700]/65 to-transparent opacity-65 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <AnimatePresence mode="wait">
                    {!isOpen ? (
                      <motion.div
                        key="sealed"
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.92 }}
                        transition={{ duration: shouldReduceMotion ? 0.15 : 0.25 }}
                        className="flex flex-col items-center"
                      >
                        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#FFD700]/45 bg-[#C62828]/25 text-[#FFD700] shadow-[0_0_20px_rgba(255,215,0,0.2)] transition-transform duration-300 group-hover:scale-110">
                          <Icon className="h-5 w-5" />
                        </span>
                        <p
                          className={`mt-4 font-semibold text-[#FFD700] ${
                            isKhmer
                              ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-xl"
                              : "font-['Cormorant_Garamond',serif] text-3xl"
                          }`}
                        >
                          {copy.promiseLabel} {promise.number}
                        </p>
                        <p className="mt-1.5 text-[11px] font-medium tracking-[0.16em] text-[#F8BBD0]/85 uppercase">
                          {copy.tapToReveal}
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="revealed"
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{
                          duration: shouldReduceMotion ? 0.2 : 0.55,
                          delay: staggerDelay,
                          ease: 'easeOut',
                        }}
                        className="flex flex-col items-center"
                      >
                        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FFD700]/55 bg-gradient-to-br from-[#C62828]/80 to-[#30121F] text-[#FFD700] shadow-[0_0_18px_rgba(255,215,0,0.28)]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="mt-3 text-[11px] font-semibold tracking-[0.18em] text-[#FFD700] uppercase">
                          {copy.promiseLabel} {promise.number}
                        </span>
                        <p
                          className={`mt-3 text-white ${
                            isKhmer
                              ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-sm leading-relaxed sm:text-base"
                              : "font-['Cormorant_Garamond',serif] text-xl leading-snug italic sm:text-[1.35rem]"
                          }`}
                        >
                          &ldquo;{text}&rdquo;
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </motion.article>
            )
          })}
        </div>

        {/* Golden Heart Revealed After All 6 Promises Appear */}
        <AnimatePresence>
          {allOpened && (
            <motion.div
              initial={{ opacity: 0, scale: 0.75, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{
                duration: shouldReduceMotion ? 0.2 : 0.65,
                delay: promisesRevealed && !shouldReduceMotion ? PROMISE_META.length * 0.35 : 0.15,
              }}
              className="relative mt-11 flex flex-col items-center text-center"
            >
              <motion.div
                animate={shouldReduceMotion ? {} : { scale: [1, 1.14, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#FFD700]/80 bg-gradient-to-br from-[#FFD700]/30 via-[#F8BBD0]/20 to-[#C62828]/35 shadow-[0_0_45px_rgba(255,215,0,0.45),0_0_70px_rgba(248,187,208,0.28)]"
              >
                <Heart className="h-10 w-10 fill-[#FFD700] text-[#FFF3C4] drop-shadow-[0_0_16px_rgba(255,215,0,0.95)]" />
              </motion.div>
              <p className="mt-3 text-xs font-semibold tracking-[0.2em] text-[#FFD700] uppercase">
                {copy.sealedText}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Secondary Interactive Button: "Forever Together ❤️" */}
        <div className="relative mt-12 flex flex-col items-center text-center">
          <motion.button
            type="button"
            onClick={() => setShowForeverMessage(true)}
            aria-label={copy.foreverAria}
            whileHover={shouldReduceMotion ? {} : { scale: 1.04, y: -2 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F8BBD0]/60 bg-[#30121F]/80 px-8 py-3.5 text-sm font-semibold tracking-wider text-[#F8BBD0] uppercase shadow-[0_0_26px_rgba(248,187,208,0.2)] backdrop-blur-md transition-all duration-300 hover:border-[#FFD700] hover:bg-[#441326] hover:text-[#FFD700] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFD700]/45"
          >
            <Sparkles className="h-4 w-4 shrink-0 text-[#FFD700]" />
            <span>{copy.foreverBtn}</span>
          </motion.button>

          <AnimatePresence>
            {showForeverMessage && (
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: shouldReduceMotion ? 0.2 : 0.6, ease: 'easeOut' }}
                className="mt-7 max-w-2xl rounded-3xl border border-[#FFD700]/55 bg-gradient-to-br from-[#30121F]/95 to-[#180D16]/95 px-6 py-7 shadow-[0_0_40px_rgba(255,215,0,0.22),0_18px_48px_rgba(0,0,0,0.5)] sm:px-10"
              >
                <Heart className="mx-auto mb-3 h-6 w-6 fill-[#C62828] text-[#FFD700]" />
                <p
                  className={`leading-relaxed text-white ${
                    isKhmer
                      ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-base leading-[1.9] sm:text-lg"
                      : "font-['Cormorant_Garamond',serif] text-xl italic sm:text-2xl"
                  }`}
                >
                  {copy.foreverMessage}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
