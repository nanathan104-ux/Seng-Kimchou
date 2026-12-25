import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Gift, Heart, Sparkles } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'

const RISING_HEARTS = [
  { id: 1, x: -90, delay: 0.08, size: 'h-6 w-6', color: 'fill-[#FFB6C1] text-[#FFD700]' },
  { id: 2, x: -35, delay: 0.16, size: 'h-7 w-7', color: 'fill-[#C62828] text-[#F8BBD0]' },
  { id: 3, x: 10, delay: 0.04, size: 'h-8 w-8', color: 'fill-[#F8BBD0] text-[#FFD700]' },
  { id: 4, x: 55, delay: 0.2, size: 'h-6 w-6', color: 'fill-[#C62828] text-[#FFD700]' },
  { id: 5, x: 95, delay: 0.12, size: 'h-7 w-7', color: 'fill-[#FFB6C1] text-[#C62828]' },
]

export default function GiftBox({ isOpened, onOpen }) {
  const { isKhmer, t } = useLanguage()
  const copy = t.giftBox

  return (
    <section
      id="gift"
      className="relative z-20 flex min-h-[85vh] flex-col items-center justify-center overflow-x-clip px-4 py-20 text-center sm:px-6 sm:py-24 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75 }}
        className="max-w-2xl"
      >
        <p
          className={`text-[#F8BBD0] ${
            isKhmer
              ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-lg font-medium sm:text-xl"
              : "font-['Great_Vibes',cursive] text-4xl sm:text-5xl"
          }`}
        >
          {copy.eyebrow}
        </p>
        <h2
          className={`mt-1 font-bold text-white ${
            isKhmer
              ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-2xl leading-relaxed sm:text-4xl"
              : "font-['Cormorant_Garamond',serif] text-4xl sm:text-5xl"
          }`}
        >
          {isOpened ? (
            <>
              {copy.titleOpenedPre} <span className="text-[#FFD700]">{copy.titleOpenedHighlight}</span> ✨
            </>
          ) : (
            <>
              {copy.titleClosedPre} <span className="text-[#FFD700]">{copy.titleClosedHighlight}</span> 🎁
            </>
          )}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#F8BBD0]/85 sm:text-base">
          {isOpened ? copy.descOpened : copy.descClosed}
        </p>
      </motion.div>

      {/* Interactive Gift Box Stage */}
      <div className="relative mt-16 flex flex-col items-center">
        {/* Ambient Golden Floor Glow */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-6 h-24 w-72 rounded-full blur-3xl transition-all duration-700 ${
            isOpened ? 'bg-[#FFD700]/45' : 'bg-[#C62828]/40'
          }`}
        />

        <button
          type="button"
          onClick={onOpen}
          disabled={isOpened}
          aria-label={isOpened ? copy.ariaOpened : copy.ariaClosed}
          className={`group relative flex flex-col items-center focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFD700]/60 ${
            isOpened ? 'cursor-default' : 'cursor-pointer'
          }`}
        >
          {/* Radiant Golden Light Beam Emerging from Box */}
          <AnimatePresence>
            {isOpened && (
              <motion.div
                initial={{ opacity: 0, scaleY: 0.1, scaleX: 0.6 }}
                animate={{ opacity: 1, scaleY: 1, scaleX: 1 }}
                transition={{ duration: 0.85, ease: 'easeOut' }}
                className="pointer-events-none absolute bottom-32 left-1/2 h-56 w-64 origin-bottom -translate-x-1/2 bg-gradient-to-t from-[#FFD700]/65 via-[#F8BBD0]/30 to-transparent blur-xl"
              />
            )}
          </AnimatePresence>

          {/* Hearts Floating Upward on Open */}
          <AnimatePresence>
            {isOpened &&
              RISING_HEARTS.map((heart) => (
                <motion.span
                  key={heart.id}
                  initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
                  animate={{
                    x: heart.x,
                    y: -210,
                    opacity: [0, 1, 1, 0],
                    scale: [0.4, 1.2, 1],
                  }}
                  transition={{
                    duration: 1.9,
                    delay: heart.delay,
                    repeat: Infinity,
                    repeatDelay: 0.8,
                    ease: 'easeOut',
                  }}
                  className="pointer-events-none absolute bottom-36 left-1/2 -translate-x-1/2 drop-shadow-[0_0_16px_rgba(255,215,0,0.8)]"
                >
                  <Heart className={`${heart.size} ${heart.color}`} />
                </motion.span>
              ))}
          </AnimatePresence>

          {/* Gift Box Lid + Golden Bow */}
          <motion.div
            animate={
              isOpened
                ? { y: -108, x: -34, rotate: -26, opacity: 0.92 }
                : { y: [0, -4, 0], x: 0, rotate: 0, opacity: 1 }
            }
            transition={
              isOpened
                ? { type: 'spring', stiffness: 120, damping: 14 }
                : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
            }
            className="relative z-20 flex flex-col items-center"
          >
            {/* Golden Bow */}
            <motion.div
              animate={isOpened ? { scale: 0.92, rotate: -14 } : { scale: 1, rotate: 0 }}
              className="relative z-10 -mb-2.5 flex items-end justify-center"
            >
              <div className="h-11 w-16 -rotate-[24deg] rounded-full border-4 border-[#FFD700] bg-gradient-to-br from-[#FFF3C4]/60 to-[#C89D00]/75 shadow-[0_0_24px_rgba(255,215,0,0.55)]" />
              <div className="z-10 -mx-3 h-8 w-8 rounded-full border-2 border-[#FFF3C4] bg-gradient-to-br from-[#FFD700] to-[#B8860B] shadow-[0_0_18px_rgba(255,215,0,0.85)]" />
              <div className="h-11 w-16 rotate-[24deg] rounded-full border-4 border-[#FFD700] bg-gradient-to-bl from-[#FFF3C4]/60 to-[#C89D00]/75 shadow-[0_0_24px_rgba(255,215,0,0.55)]" />
            </motion.div>

            {/* Lid Bar */}
            <div className="relative h-12 w-56 rounded-2xl border-2 border-[#FFD700]/75 bg-gradient-to-r from-[#8E1B1B] via-[#C62828] to-[#8E1B1B] shadow-[0_14px_32px_rgba(0,0,0,0.55)] sm:h-16 sm:w-80">
              <div className="absolute inset-y-0 left-1/2 w-10 -translate-x-1/2 bg-gradient-to-r from-[#C89D00] via-[#FFD700] to-[#C89D00]" />
              <div className="pointer-events-none absolute inset-x-4 top-1.5 h-px bg-white/35" />
            </div>
          </motion.div>

          {/* Gift Box Base */}
          <div className="relative z-10 -mt-1 flex h-40 w-48 items-center justify-center overflow-hidden rounded-b-3xl border-x-2 border-b-2 border-[#FFD700]/65 bg-gradient-to-br from-[#9C1A1A] via-[#C62828] to-[#6B1111] shadow-[0_28px_70px_rgba(0,0,0,0.7),0_0_45px_rgba(198,40,40,0.4)] transition-transform duration-300 group-hover:scale-[1.02] sm:h-56 sm:w-72">
            {/* Inner Gold Glow Inside Opened Box */}
            {isOpened && (
              <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#FFD700]/75 to-transparent blur-md" />
            )}

            {/* Vertical Golden Ribbon (slides softly when opened) */}
            <motion.div
              animate={isOpened ? { y: 18, opacity: 0.75 } : { y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-y-0 left-1/2 w-10 -translate-x-1/2 bg-gradient-to-r from-[#C89D00] via-[#FFD700] to-[#C89D00] shadow-[0_0_16px_rgba(255,215,0,0.4)]"
            />
            {/* Horizontal Golden Ribbon */}
            <div className="absolute inset-x-0 top-1/2 h-9 -translate-y-1/2 bg-gradient-to-b from-[#C89D00] via-[#FFD700] to-[#C89D00] shadow-[0_4px_14px_rgba(0,0,0,0.35)]" />

            {/* Center Heart Seal */}
            <motion.div
              animate={
                isOpened
                  ? { scale: 1.18, rotate: 8 }
                  : { scale: [1, 1.08, 1] }
              }
              transition={
                isOpened
                  ? { duration: 0.45 }
                  : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
              }
              className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#FFF3C4] bg-gradient-to-br from-[#C62828] to-[#30121F] shadow-[0_0_28px_rgba(255,215,0,0.55)]"
            >
              {isOpened ? (
                <Sparkles className="h-7 w-7 text-[#FFD700]" />
              ) : (
                <Heart className="h-7 w-7 fill-[#F8BBD0] text-[#FFD700]" />
              )}
            </motion.div>
          </div>
        </button>

        {/* Action Prompt Under Box */}
        {!isOpened ? (
          <motion.button
            type="button"
            onClick={onOpen}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="mt-9 inline-flex items-center gap-2 rounded-full border border-[#FFD700]/65 bg-[#30121F]/80 px-7 py-3 text-sm font-semibold tracking-wider text-[#FFD700] uppercase shadow-[0_0_26px_rgba(255,215,0,0.22)] backdrop-blur-md transition-all duration-300 hover:bg-[#C62828] hover:text-white"
          >
            <Gift className="h-4 w-4 shrink-0" />
            <span>{copy.openBtn}</span>
          </motion.button>
        ) : (
          <motion.a
            href="#letter"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-10 inline-flex items-center gap-2 rounded-full border border-[#F8BBD0]/50 bg-[#F8BBD0]/15 px-6 py-2.5 text-xs font-semibold tracking-[0.2em] text-[#F8BBD0] uppercase backdrop-blur-md transition-all hover:border-[#FFD700] hover:text-[#FFD700]"
          >
            <span>{copy.readLetter}</span>
            <ChevronDown className="h-4 w-4" />
          </motion.a>
        )}
      </div>
    </section>
  )
}
