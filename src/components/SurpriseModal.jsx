import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Mail, Sparkles, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function SurpriseModal({ isOpen, onConfirm, onLater }) {
  const { isKhmer, t } = useLanguage()
  const copy = t.modal
  // Allow closing with the Escape key
  useEffect(() => {
    if (!isOpen) return
    const handleKey = (event) => {
      if (event.key === 'Escape') onLater()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onLater])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="surprise-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onLater}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C050A]/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.84, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 18 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90svh] w-full max-w-md overflow-y-auto rounded-[2rem] border-2 border-[#FFD700]/65 bg-gradient-to-br from-[#30121F]/95 via-[#4A1427]/95 to-[#180D16]/95 p-6 pt-12 text-center shadow-[0_0_65px_rgba(255,215,0,0.32),0_30px_90px_rgba(0,0,0,0.75)] backdrop-blur-2xl sm:p-9 sm:pt-10"
          >
            {/* Soft Inner Glow Orbs */}
            <div className="pointer-events-none absolute -top-16 -left-16 h-44 w-44 rounded-full bg-[#F8BBD0]/22 blur-3xl" />
            <div className="pointer-events-none absolute -right-16 -bottom-16 h-44 w-44 rounded-full bg-[#FFD700]/18 blur-3xl" />

            {/* Subtle Floating Corner Hearts */}
            <motion.span
              animate={{ y: [0, -8, 0], rotate: [-8, 8, -8] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute top-6 left-6 text-[#FFB6C1]/70"
            >
              <Heart className="h-5 w-5 fill-[#FFB6C1]/45" />
            </motion.span>
            <motion.span
              animate={{ y: [0, -10, 0], rotate: [10, -8, 10] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              className="pointer-events-none absolute right-6 bottom-6 text-[#FFD700]/70"
            >
              <Sparkles className="h-5 w-5" />
            </motion.span>

            {/* Close Icon */}
            <button
              type="button"
              onClick={onLater}
              aria-label={copy.closeAria}
              className="absolute top-3.5 right-3.5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white/75 transition-colors hover:border-[#FFD700]/60 hover:text-[#FFD700] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Badge */}
            <div className="relative mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#FFD700]/70 bg-gradient-to-br from-[#C62828] to-[#30121F] shadow-[0_0_30px_rgba(255,215,0,0.45)]">
              <Heart className="h-8 w-8 fill-[#F8BBD0] text-[#FFD700]" />
            </div>

            <h2
              id="surprise-modal-title"
              className={`relative font-bold tracking-wide text-[#FFD700] ${
                isKhmer
                  ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-xl leading-relaxed sm:text-2xl"
                  : "font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl"
              }`}
            >
              {copy.title}
            </h2>

            <p className="relative mt-4 text-base leading-relaxed text-white/95 sm:text-lg">
              {copy.line1}
            </p>
            <p
              className={`relative mt-2 text-[#F8BBD0] ${
                isKhmer
                  ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] text-base leading-relaxed sm:text-lg"
                  : "font-['Cormorant_Garamond',serif] text-xl italic sm:text-2xl"
              }`}
            >
              {copy.line2}
            </p>

            {/* Action Buttons */}
            <div className="relative mt-8 flex flex-col gap-3">
              <motion.button
                type="button"
                onClick={onConfirm}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#FFD700]/80 bg-gradient-to-r from-[#C62828] via-[#E53935] to-[#C62828] px-6 py-3.5 text-sm font-bold tracking-wider text-white uppercase shadow-[0_0_28px_rgba(255,215,0,0.35),0_10px_28px_rgba(198,40,40,0.5)] transition-all duration-300 hover:shadow-[0_0_38px_rgba(255,215,0,0.55)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFD700]/50"
              >
                <Heart className="h-4 w-4 shrink-0 fill-[#F8BBD0] text-[#FFD700]" />
                <span>{copy.yesBtn}</span>
              </motion.button>

              <button
                type="button"
                onClick={onLater}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#F8BBD0]/35 bg-white/8 px-6 py-3 text-sm font-medium tracking-wider text-[#F8BBD0] uppercase transition-all duration-200 hover:border-[#FFD700]/50 hover:bg-white/14 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8BBD0]"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span>{copy.laterBtn}</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
