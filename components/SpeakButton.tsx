'use client'
import { useState, useCallback } from 'react'

interface SpeakButtonProps {
  text: string
  className?: string
}

export default function SpeakButton({ text, className = '' }: SpeakButtonProps) {
  const [playing, setPlaying] = useState(false)

  const speak = useCallback(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return

    const doSpeak = () => {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'zh-CN'
      utterance.rate = 0.8
      utterance.onend = () => setPlaying(false)
      utterance.onerror = () => setPlaying(false)
      window.speechSynthesis.speak(utterance)
    }

    setPlaying(true)
    if (window.speechSynthesis.getVoices().length > 0) {
      doSpeak()
    } else {
      window.speechSynthesis.addEventListener('voiceschanged', doSpeak, { once: true })
    }
  }, [text])

  return (
    <button
      onClick={(e) => { e.stopPropagation(); speak() }}
      title="Listen"
      className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border transition-all ${
        playing
          ? 'border-[#00d4ff]/60 bg-[#00d4ff]/10 text-[#00d4ff] animate-pulse'
          : 'border-[#1a1a28] text-[#6b7280] hover:text-[#00d4ff] hover:border-[#00d4ff]/30'
      } ${className}`}
    >
      🔊
    </button>
  )
}
