import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext.jsx'

const OPTIONS = [
  { code: 'en', flag: '🇬🇧', label: 'EN', aria: 'Switch language to English' },
  { code: 'km', flag: '🇰🇭', label: 'ខ្មែរ', aria: 'ប្តូរភាសាទៅជាភាសាខ្មែរ' },
]

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage()

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="fixed top-[max(0.75rem,env(safe-area-inset-top))] left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border border-[#FFD700]/55 bg-[#30121F]/85 p-1 shadow-[0_10px_30px_rgba(0,0,0,0.5),0_0_24px_rgba(255,215,0,0.18)] backdrop-blur-xl sm:top-5 sm:right-5 sm:left-auto sm:translate-x-0"
    >
      {OPTIONS.map((option) => {
        const isActive = lang === option.code
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLang(option.code)}
            aria-label={option.aria}
            aria-pressed={isActive}
            className={`relative flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] ${
              option.code === 'km'
                ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif]"
                : 'tracking-wider'
            } ${isActive ? 'text-[#180D16]' : 'text-[#F8BBD0] hover:text-white'}`}
          >
            {isActive && (
              <motion.span
                layoutId="active-lang-pill"
                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F8BBD0] via-[#FFD700] to-[#FFB6C1] shadow-[0_0_16px_rgba(255,215,0,0.45)]"
              />
            )}
            <span className="relative z-10 text-sm leading-none" aria-hidden="true">
              {option.flag}
            </span>
            <span className="relative z-10 whitespace-nowrap">{option.label}</span>
          </button>
        )
      })}
    </div>
  )
}
