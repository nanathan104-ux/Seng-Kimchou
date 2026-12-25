import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${String(secs).padStart(2, '0')}`
}

// Gentle synthesized music-box melody fallback when public/music/christmas.mp3 is not added yet
const CHIME_NOTES = [
  523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.0, 698.46,
  659.25, 783.99, 1046.5, 783.99, 698.46, 659.25, 587.33, 523.25,
]

export default function MusicPlayer() {
  const { t } = useLanguage()
  const copy = t.musicPlayer
  const audioRef = useRef(null)
  const chimeTimerRef = useRef(null)
  const audioCtxRef = useRef(null)
  const chimeIndexRef = useRef(0)
  const isMutedRef = useRef(false)

  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [useFallbackChime, setUseFallbackChime] = useState(false)
  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [statusKey, setStatusKey] = useState('')

  const stopChimes = () => {
    if (chimeTimerRef.current) {
      clearInterval(chimeTimerRef.current)
      chimeTimerRef.current = null
    }
  }

  const startChimes = () => {
    stopChimes()
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx()
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {})
      }

      const playNote = () => {
        const ctx = audioCtxRef.current
        if (!ctx || isMutedRef.current) return
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        const freq = CHIME_NOTES[chimeIndexRef.current % CHIME_NOTES.length]
        chimeIndexRef.current += 1
        osc.type = 'sine'
        osc.frequency.setValueAtTime(freq, ctx.currentTime)
        gain.gain.setValueAtTime(0.001, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 0.06)
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.78)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start()
        osc.stop(ctx.currentTime + 0.8)
        setCurrentTime((prev) => (prev + 0.65) % 60)
      }

      setDuration(60)
      playNote()
      chimeTimerRef.current = setInterval(playNote, 650)
    } catch {
      setStatusKey('audioUnavailable')
      setIsPlaying(false)
    }
  }

  useEffect(() => {
    return () => {
      stopChimes()
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {})
      }
    }
  }, [])

  // Keep mute ref and native audio element in sync
  useEffect(() => {
    isMutedRef.current = isMuted
    if (audioRef.current) {
      audioRef.current.muted = isMuted
    }
  }, [isMuted])

  const handleTogglePlay = async () => {
    if (isPlaying) {
      if (useFallbackChime) {
        stopChimes()
      } else if (audioRef.current) {
        audioRef.current.pause()
      }
      setIsPlaying(false)
      return
    }

    if (useFallbackChime) {
      startChimes()
      setIsPlaying(true)
      return
    }

    const audio = audioRef.current
    if (!audio) return

    try {
      await audio.play()
      setStatusKey('')
      setIsPlaying(true)
    } catch {
      // Gracefully fall back to soft music-box chimes if public/music/christmas.mp3 is missing
      setUseFallbackChime(true)
      setStatusKey('chimeFallback')
      startChimes()
      setIsPlaying(true)
    }
  }

  const handleSeek = (event) => {
    const newTime = Number(event.target.value)
    setCurrentTime(newTime)
    if (!useFallbackChime && audioRef.current) {
      audioRef.current.currentTime = newTime
    }
  }

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0
  const widthSteps = [
    'w-0', 'w-[10%]', 'w-[20%]', 'w-[30%]', 'w-[40%]', 'w-[50%]',
    'w-[60%]', 'w-[70%]', 'w-[80%]', 'w-[90%]', 'w-full',
  ]
  const progressWidth = widthSteps[Math.min(10, Math.round(progressPercent / 10))]

  const statusText = statusKey
    ? copy[statusKey]
    : isPlaying
      ? copy.playing
      : copy.idle

  return (
    <aside
      aria-label={copy.aria}
      className="fixed right-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-3 z-40 mx-auto max-w-md sm:right-6 sm:bottom-6 sm:left-auto sm:w-80"
    >
      {/* Hidden native audio element — never autoplays, loads only on user interaction */}
      <audio
        ref={audioRef}
        src="/music/christmas.mp3"
        preload="none"
        loop
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || 0)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime || 0)}
        onError={() => {
          setUseFallbackChime(true)
          setStatusKey('chimeFallback')
        }}
      />

      <div className="rounded-3xl border border-[#FFD700]/35 bg-[#30121F]/80 p-3.5 shadow-[0_18px_50px_rgba(0,0,0,0.55),0_0_25px_rgba(255,215,0,0.12)] backdrop-blur-xl">
        <div className="flex items-center gap-3">
          {/* Animated Music Disc Icon */}
          <motion.div
            animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
            transition={
              isPlaying
                ? { duration: 6, repeat: Infinity, ease: 'linear' }
                : { duration: 0.4 }
            }
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#FFD700]/50 bg-gradient-to-br from-[#C62828] to-[#30121F] text-[#FFD700] shadow-[0_0_18px_rgba(255,215,0,0.3)]"
          >
            <Music2 className="h-5 w-5" />
          </motion.div>

          {/* Track Info & Progress */}
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold tracking-wide text-white">
              {useFallbackChime ? copy.titleChime : copy.titleSong}
            </p>
            <p className="truncate text-[10px] text-[#F8BBD0]/90">
              {statusText}
            </p>

            {/* Seekable Progress Bar */}
            <div className="mt-2 flex items-center gap-2">
              <div className="relative h-2 flex-1 rounded-full bg-white/15">
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#F8BBD0] via-[#FFB6C1] to-[#FFD700] transition-all duration-300 ${progressWidth}`}
                />
                <input
                  type="range"
                  aria-label={copy.progressAria}
                  min={0}
                  max={duration || 100}
                  step={0.5}
                  value={currentTime}
                  onChange={handleSeek}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
              </div>
              <span className="text-[10px] text-[#F8BBD0]/80 tabular-nums">
                {formatTime(currentTime)}
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsMuted((prev) => !prev)}
              aria-label={isMuted ? copy.unmuteAria : copy.muteAria}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/8 text-[#F8BBD0] transition-colors duration-200 hover:border-[#FFD700]/50 hover:text-[#FFD700] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]"
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? copy.pauseAria : copy.playAria}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FFD700]/60 bg-gradient-to-br from-[#C62828] to-[#8E1B1B] text-white shadow-[0_0_20px_rgba(198,40,40,0.45)] transition-transform duration-200 hover:scale-105 hover:shadow-[0_0_24px_rgba(255,215,0,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] active:scale-95"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 text-[#FFD700]" />
              ) : (
                <Play className="ml-0.5 h-4 w-4 fill-[#FFD700] text-[#FFD700]" />
              )}
            </button>
          </div>
        </div>
      </div>
    </aside>
  )
}
