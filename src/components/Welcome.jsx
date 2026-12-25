import { motion } from 'framer-motion'
import { Gift, Heart, Sparkles, Star } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'

// Glowing golden string lights draped across the top of the welcome screen
const FAIRY_LIGHTS = [
  { id: 1, pos: 'top-3 left-[6%]', color: 'bg-[#FFD700]', delay: 0 },
  { id: 2, pos: 'top-6 left-[15%]', color: 'bg-[#FFB6C1]', delay: 0.4 },
  { id: 3, pos: 'top-4 left-[25%]', color: 'bg-[#FFD700]', delay: 0.9 },
  { id: 4, pos: 'top-7 left-[36%]', color: 'bg-white', delay: 1.3 },
  { id: 5, pos: 'top-5 left-[48%]', color: 'bg-[#FFD700]', delay: 0.2 },
  { id: 6, pos: 'top-7 right-[36%]', color: 'bg-[#F8BBD0]', delay: 0.7 },
  { id: 7, pos: 'top-4 right-[25%]', color: 'bg-[#FFD700]', delay: 1.1 },
  { id: 8, pos: 'top-6 right-[15%]', color: 'bg-white', delay: 0.5 },
  { id: 9, pos: 'top-3 right-[6%]', color: 'bg-[#FFD700]', delay: 1.5 },
]

export default function Welcome({ onOpenSurprise }) {
  const { isKhmer, t } = useLanguage()
  const copy = t.welcome

  return (
    <section
      id="welcome"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-20 text-center sm:px-6 sm:py-20 lg:px-8"
    >
      {/* Glowing Golden Christmas Fairy Lights */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-20">
        <div className="absolute inset-x-0 top-4 h-px bg-gradient-to-r from-transparent via-[#FFD700]/45 to-transparent" />
        {FAIRY_LIGHTS.map((light) => (
          <motion.span
            key={light.id}
            animate={{ opacity: [0.35, 1, 0.35], scale: [0.9, 1.35, 0.9] }}
            transition={{ duration: 2.6, repeat: Infinity, delay: light.delay, ease: 'easeInOut' }}
            className={`absolute h-2.5 w-2.5 rounded-full shadow-[0_0_16px_rgba(255,215,0,0.9)] ${light.pos} ${light.color}`}
          />
        ))}
      </div>

      <div className="relative z-20 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Romantic Welcome Copy */}
        <div className="lg:col-span-7 lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#FFD700]/35 bg-[#30121F]/70 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-[#FFD700] uppercase shadow-[0_0_24px_rgba(255,215,0,0.16)] backdrop-blur-md lg:mx-0"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>{copy.badge}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12 }}
            className={`mt-6 break-words font-bold tracking-tight text-white drop-shadow-[0_4px_28px_rgba(248,187,208,0.3)] ${
              isKhmer
                ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-3xl leading-[1.45] sm:text-5xl lg:text-6xl"
                : "font-['Cormorant_Garamond',serif] text-4xl leading-[1.08] sm:text-6xl lg:text-7xl"
            }`}
          >
            {copy.greetingPrefix}{' '}
            <span className="bg-gradient-to-r from-[#F8BBD0] via-[#FFD700] to-[#FFB6C1] bg-clip-text font-['Great_Vibes',cursive] text-5xl font-normal text-transparent sm:text-7xl lg:text-8xl">
              {copy.name}
            </span>{' '}
            <span aria-hidden="true">❤️</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className={`mx-auto mt-5 max-w-xl font-light text-[#F8BBD0] sm:text-xl lg:mx-0 ${
              isKhmer ? 'text-base leading-relaxed' : 'text-lg leading-relaxed'
            }`}
          >
            {copy.subtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mx-auto mt-2 max-w-md text-sm tracking-wide text-white/75 italic sm:text-base lg:mx-0"
          >
            {copy.smallText}
          </motion.p>

          {/* Ornamental Gold Divider */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.3 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.42 }}
            className="mx-auto my-7 flex max-w-xs items-center gap-3 lg:mx-0"
          >
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#FFD700]/75" />
            <Heart className="h-4 w-4 fill-[#C62828] text-[#FFD700] drop-shadow-[0_0_10px_rgba(255,215,0,0.85)]" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#FFD700]/75" />
          </motion.div>

          {/* Glowing Primary CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col items-center gap-4 sm:flex-row lg:justify-start"
          >
            <motion.button
              type="button"
              onClick={onOpenSurprise}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="group relative inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 overflow-hidden rounded-full border-2 border-[#FFD700]/75 bg-gradient-to-r from-[#C62828] via-[#E53935] to-[#C62828] px-6 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_0_35px_rgba(255,215,0,0.35),0_12px_36px_rgba(198,40,40,0.55)] transition-all duration-300 hover:border-[#FFD700] hover:shadow-[0_0_50px_rgba(255,215,0,0.55),0_16px_44px_rgba(198,40,40,0.7)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFD700]/50 sm:w-auto sm:gap-3 sm:px-9 sm:py-4 sm:text-base"
            >
              <Gift className="h-5 w-5 shrink-0 text-[#FFD700] transition-transform duration-300 group-hover:rotate-12" />
              <span>{copy.cta}</span>
            </motion.button>
          </motion.div>
        </div>

        {/* Right: Christmas Tree & Animated Gift Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.25 }}
          className="flex justify-center lg:col-span-5"
        >
          <div className="relative flex w-full max-w-sm flex-col items-center rounded-[2rem] border border-[#FFD700]/30 bg-gradient-to-b from-[#30121F]/80 via-[#220C17]/80 to-[#180D16]/90 px-5 pt-8 pb-7 shadow-[0_25px_80px_rgba(0,0,0,0.6),0_0_50px_rgba(255,215,0,0.14)] backdrop-blur-xl sm:rounded-[2.5rem] sm:px-8 sm:pt-10 sm:pb-8">
            {/* Ambient halo behind tree */}
            <div className="pointer-events-none absolute top-14 h-56 w-56 rounded-full bg-[#FFD700]/15 blur-3xl" />

            {/* Stylized Romantic Christmas Tree SVG */}
            <div className="relative">
              <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="flex justify-center"
              >
                <Star className="h-10 w-10 fill-[#FFD700] text-[#FFD700] drop-shadow-[0_0_20px_rgba(255,215,0,0.95)]" />
              </motion.div>

              <svg
                viewBox="0 0 240 220"
                className="-mt-2 h-44 w-48 drop-shadow-[0_12px_28px_rgba(0,0,0,0.5)] sm:h-56 sm:w-60"
                aria-hidden="true"
              >
                <polygon
                  points="120,10 66,86 92,86 44,148 76,148 22,204 218,204 164,148 196,148 148,86 174,86"
                  fill="#173D2B"
                  stroke="#FFD700"
                  strokeOpacity="0.45"
                  strokeWidth="2"
                />
                <polygon
                  points="120,10 80,68 160,68"
                  fill="#1E4D36"
                  opacity="0.8"
                />
                {/* Garland Curves */}
                <path
                  d="M78,86 Q120,108 162,86"
                  fill="none"
                  stroke="#FFD700"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M58,144 Q120,174 182,144"
                  fill="none"
                  stroke="#F8BBD0"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {/* Ornaments */}
                <circle cx="102" cy="68" r="6" fill="#C62828" />
                <circle cx="138" cy="78" r="5" fill="#FFD700" />
                <circle cx="88" cy="118" r="6.5" fill="#FFB6C1" />
                <circle cx="122" cy="130" r="7" fill="#FFD700" />
                <circle cx="156" cy="122" r="6" fill="#C62828" />
                <circle cx="72" cy="176" r="7" fill="#FFD700" />
                <circle cx="118" cy="182" r="6.5" fill="#C62828" />
                <circle cx="164" cy="174" r="7" fill="#F8BBD0" />
                <circle cx="142" cy="192" r="5" fill="#FFFFFF" />
                <circle cx="94" cy="190" r="5" fill="#FFFFFF" />
                {/* Tree Trunk */}
                <rect x="104" y="204" width="32" height="16" rx="4" fill="#4A2511" />
              </svg>
            </div>

            {/* Animated Miniature Gift Under the Tree */}
            <motion.button
              type="button"
              onClick={onOpenSurprise}
              animate={{ y: [0, -5, 0], rotate: [0, 1.5, -1.5, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              aria-label={copy.giftAria}
              className="group relative -mt-2 flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
            >
              <div className="z-10 -mb-1 flex items-end">
                <div className="h-5 w-7 -rotate-20 rounded-full border-2 border-[#FFD700] bg-[#FFD700]/25" />
                <div className="-mx-1.5 h-4 w-4 rounded-full bg-[#FFD700] shadow-[0_0_12px_rgba(255,215,0,0.85)]" />
                <div className="h-5 w-7 rotate-20 rounded-full border-2 border-[#FFD700] bg-[#FFD700]/25" />
              </div>
              <div className="relative h-4 w-24 rounded-md border border-[#FFD700]/60 bg-[#C62828]">
                <div className="absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 bg-[#FFD700]" />
              </div>
              <div className="relative h-14 w-20 rounded-b-xl border-x border-b border-[#FFD700]/50 bg-gradient-to-br from-[#C62828] to-[#7F1414] shadow-[0_12px_28px_rgba(198,40,40,0.45)]">
                <div className="absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 bg-[#FFD700]" />
                <div className="absolute inset-x-0 top-1/2 h-3.5 -translate-y-1/2 bg-[#FFD700]" />
              </div>
              <span className="mt-3 text-[11px] font-medium tracking-[0.22em] text-[#FFD700] uppercase transition-colors group-hover:text-white">
                {copy.tapGift}
              </span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
