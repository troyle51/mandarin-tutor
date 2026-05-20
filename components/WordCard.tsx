'use client'
import { useState } from 'react'
import { Word } from '@/lib/vocabulary'
import { useVoice } from '@/lib/useVoice'

interface WordCardProps {
  word: Word
  index: number
  isKnown?: boolean
  onToggleKnown?: (known: boolean) => void
}

export default function WordCard({ word, index, isKnown, onToggleKnown }: WordCardProps) {
  const [flipped, setFlipped] = useState(false)
  const [showPinyin, setShowPinyin] = useState(true)
  const { state, sttSupported, micPermission, speak, startListening, requestMicPermission } = useVoice(word.character)

  return (
    <div className="flex flex-col gap-2">
      {/* Flip card */}
      <div
        className={`flip-card h-40 ${flipped ? 'flipped' : ''}`}
        onClick={() => setFlipped(!flipped)}
      >
        <div className="flip-card-inner w-full h-full">
          {/* Front — Chinese */}
          <div className={`flip-card-front w-full h-full rounded-xl border p-4 flex flex-col items-center justify-center gap-2 cursor-pointer select-none transition-all ${
            isKnown
              ? 'border-[#00ff88]/30 bg-[#00ff88]/5'
              : 'border-[#1a1a28] bg-[#12121a] hover:border-[#00d4ff]/30 hover:bg-[#00d4ff]/5'
          }`}>
            <div className="text-[#6b7280] text-xs mb-1">#{index + 1} • tap to reveal</div>
            <div className="chinese text-5xl font-medium text-[#e2e8f0]">{word.character}</div>
            {showPinyin && (
              <div className="text-[#00d4ff] text-sm font-medium tracking-wide">{word.pinyin}</div>
            )}
          </div>

          {/* Back — English */}
          <div className={`flip-card-back w-full h-full rounded-xl border p-4 flex flex-col items-center justify-center gap-2 cursor-pointer select-none ${
            isKnown
              ? 'border-[#00ff88]/40 bg-[#00ff88]/8'
              : 'border-[#ffd700]/30 bg-[#ffd700]/5'
          }`}>
            <div className="chinese text-3xl font-medium text-[#e2e8f0]">{word.character}</div>
            <div className="text-[#00d4ff] text-sm font-medium">{word.pinyin}</div>
            <div className="text-[#ffd700] text-lg font-semibold text-center">{word.english}</div>
          </div>
        </div>
      </div>

      {/* Pinyin / Known controls */}
      <div className="flex gap-2">
        <button
          onClick={(e) => { e.stopPropagation(); setShowPinyin(!showPinyin) }}
          className="flex-1 py-1.5 text-xs rounded-lg border border-[#1a1a28] text-[#6b7280] hover:text-[#00d4ff] hover:border-[#00d4ff]/30 transition-all"
        >
          {showPinyin ? 'Hide Pinyin' : 'Show Pinyin'}
        </button>
        {onToggleKnown && (
          <button
            onClick={(e) => { e.stopPropagation(); onToggleKnown(!isKnown) }}
            className={`flex-1 py-1.5 text-xs rounded-lg border font-medium transition-all ${
              isKnown
                ? 'border-[#00ff88]/40 bg-[#00ff88]/10 text-[#00ff88]'
                : 'border-[#1a1a28] text-[#6b7280] hover:border-[#00ff88]/30 hover:text-[#00ff88]'
            }`}
          >
            {isKnown ? '✓ Known' : 'Mark Known'}
          </button>
        )}
      </div>

      {/* Voice controls */}
      <div className="relative flex gap-2 pb-1">
        {/* Listen */}
        <button
          title="Listen"
          onClick={(e) => { e.stopPropagation(); speak() }}
          disabled={state === 'listening'}
          className={`flex-1 py-1.5 text-sm rounded-lg border transition-all disabled:opacity-30 disabled:cursor-not-allowed ${
            state === 'playing'
              ? 'border-[#00d4ff]/60 bg-[#00d4ff]/10 text-[#00d4ff] animate-pulse'
              : 'border-[#1a1a28] text-[#6b7280] hover:text-[#00d4ff] hover:border-[#00d4ff]/30'
          }`}
        >
          🔊
        </button>

        {/* Check pronunciation */}
        <button
          title={
            !sttSupported ? 'Use Chrome or Edge to check pronunciation'
            : micPermission === 'denied' ? 'Microphone blocked — allow it in browser site settings'
            : 'Check pronunciation'
          }
          onClick={(e) => { e.stopPropagation(); startListening() }}
          disabled={!sttSupported || micPermission === 'denied' || state !== 'idle'}
          aria-busy={state === 'listening'}
          className={`flex-1 py-1.5 text-sm rounded-lg border transition-all disabled:opacity-30 disabled:cursor-not-allowed ${
            state === 'listening'
              ? 'border-red-500/60 bg-red-500/10 text-red-400 animate-pulse'
              : state === 'pass'
              ? 'border-[#00ff88]/60 bg-[#00ff88]/10 text-[#00ff88]'
              : state === 'fail'
              ? 'border-red-500/60 bg-red-500/10 text-red-400'
              : micPermission === 'denied'
              ? 'border-orange-500/60 bg-orange-500/10 text-orange-400'
              : 'border-[#1a1a28] text-[#6b7280] hover:text-[#ffd700] hover:border-[#ffd700]/30'
          }`}
        >
          {state === 'pass' ? '✓' : state === 'fail' ? '✗' : micPermission === 'denied' ? '🚫' : '🎤'}
        </button>

      </div>

      {state === 'listening' && (
        <div className="flex items-center justify-center gap-2 py-1.5 rounded-lg border border-red-500/30 bg-red-500/5">
          <span className="text-red-400 text-xs font-medium">Listening</span>
          <div className="flex items-end gap-0.5 h-4">
            {[3, 6, 4, 7, 3, 5, 4].map((h, i) => (
              <div
                key={i}
                className="w-0.5 rounded-full bg-red-400"
                style={{
                  height: `${h * 2}px`,
                  animation: `soundBar 0.8s ease-in-out ${i * 0.1}s infinite alternate`,
                }}
              />
            ))}
          </div>
        </div>
      )}

      {micPermission === 'denied' && (
        <button
          onClick={(e) => { e.stopPropagation(); requestMicPermission() }}
          className="w-full py-1.5 text-xs rounded-lg border border-orange-500/40 bg-orange-500/5 text-orange-400 hover:bg-orange-500/15 transition-all"
        >
          🎙 Set mic to "Ask" in settings, then tap here to grant access
        </button>
      )}
    </div>
  )
}
