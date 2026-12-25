import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import FinalSurprise from './components/FinalSurprise.jsx'
import FloatingHearts from './components/FloatingHearts.jsx'
import FloatingRomanticPhotos from './components/FloatingRomanticPhotos.jsx'
import Gallery from './components/Gallery.jsx'
import GiftBox from './components/GiftBox.jsx'
import HeartBurst from './components/HeartBurst.jsx'
import HerPortrait from './components/HerPortrait.jsx'
import LanguageSwitcher from './components/LanguageSwitcher.jsx'
import LoveLetter from './components/LoveLetter.jsx'
import LovePromise from './components/LovePromise.jsx'
import LoveStoryTimeline from './components/LoveStoryTimeline.jsx'
import MagicalOpening from './components/MagicalOpening.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'
import RomanticSlideshow from './components/RomanticSlideshow.jsx'
import Snowfall from './components/Snowfall.jsx'
import SurpriseModal from './components/SurpriseModal.jsx'
import Welcome from './components/Welcome.jsx'
import { useLanguage } from './context/LanguageContext.jsx'

// Soft notification sparkle chime via Web Audio API (no external file required)
function playSoftChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    const notes = [523.25, 659.25, 783.99, 1046.5]
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      const start = ctx.currentTime + idx * 0.08
      osc.frequency.setValueAtTime(freq, start)
      gain.gain.setValueAtTime(0.001, start)
      gain.gain.exponentialRampToValueAtTime(0.06, start + 0.04)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.7)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(start)
      osc.stop(start + 0.75)
    })
  } catch {
    // Gracefully ignore audio errors on restricted devices
  }
}

function scrollToSection(id) {
  setTimeout(() => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, 220)
}

export default function App() {
  const { isKhmer } = useLanguage()
  const [modalOpen, setModalOpen] = useState(false)
  const [experienceStarted, setExperienceStarted] = useState(false)
  const [giftOpened, setGiftOpened] = useState(false)
  const [showMemories, setShowMemories] = useState(false)
  const [burstKey, setBurstKey] = useState(0)

  const triggerBurst = useCallback(() => {
    setBurstKey((prev) => prev + 1)
  }, [])

  // Step 1: User clicks "Open Your Surprise" on Welcome screen -> shows custom modal
  const handleOpenSurprise = () => {
    setModalOpen(true)
  }

  // Step 2a: User clicks "YES, OPEN IT!" -> chime + heart explosion + reveals gift box
  const handleConfirmSurprise = () => {
    setModalOpen(false)
    playSoftChime()
    triggerBurst()
    setExperienceStarted(true)
    scrollToSection('gift')
  }

  // Step 2b: User clicks "MAYBE LATER" -> close modal and return to welcome screen
  const handleMaybeLater = () => {
    setModalOpen(false)
  }

  // Step 3: User clicks the Gift Box -> opens lid with light & hearts + reveals love letter
  const handleOpenGift = () => {
    if (giftOpened) return
    playSoftChime()
    triggerBurst()
    setGiftOpened(true)
    setTimeout(() => {
      scrollToSection('letter')
    }, 950)
  }

  // Step 4: User clicks "Continue Our Memories" -> reveals portrait, gallery & final surprise
  const handleContinueMemories = () => {
    setShowMemories(true)
    scrollToSection('her-portrait')
  }

  // Step 5: Final button triggers another heart explosion
  const handleSendMoreLove = () => {
    playSoftChime()
    triggerBurst()
  }

  return (
    <div
      className={`relative min-h-screen overflow-x-clip bg-gradient-to-b from-[#180D16] via-[#30121F] to-[#180D16] text-white ${
        isKhmer
          ? "font-['Noto_Sans_Khmer','Kantumruy_Pro',sans-serif] leading-relaxed"
          : "font-['Plus_Jakarta_Sans',sans-serif]"
      }`}
    >
      {/* Persistent Bilingual Language Switcher (English / Khmer) */}
      <LanguageSwitcher />
      {/* Magical Fairytale Opening Overlay (runs once per page visit) */}
      <MagicalOpening />
      {/* Ambient Radial Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-32 -left-24 h-[30rem] w-[30rem] rounded-full bg-[#C62828]/25 blur-[130px]" />
        <div className="absolute top-[28%] -right-32 h-[32rem] w-[32rem] rounded-full bg-[#F8BBD0]/14 blur-[140px]" />
        <div className="absolute bottom-[12%] left-[12%] h-[28rem] w-[28rem] rounded-full bg-[#FFD700]/10 blur-[130px]" />
      </div>

      {/* Persistent Animated Background Effects */}
      <Snowfall enabled />
      <FloatingHearts enabled />
      <FloatingRomanticPhotos enabled />
      <HeartBurst burstKey={burstKey} />

      {/* Main Experience Flow */}
      <main className="relative z-20">
        <Welcome onOpenSurprise={handleOpenSurprise} />

        <AnimatePresence>
          {experienceStarted && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7 }}
            >
              <GiftBox isOpened={giftOpened} onOpen={handleOpenGift} />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {giftOpened && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <LoveLetter onContinue={handleContinueMemories} />
              <LovePromise />
              <LoveStoryTimeline />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showMemories && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <HerPortrait />
              <Gallery />
              <RomanticSlideshow />
              <FinalSurprise onSendLove={handleSendMoreLove} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Custom Interactive Surprise Alert Modal */}
      <SurpriseModal
        isOpen={modalOpen}
        onConfirm={handleConfirmSurprise}
        onLater={handleMaybeLater}
      />

      {/* Persistent Floating Christmas Music Player */}
      <MusicPlayer />
    </div>
  )
}
