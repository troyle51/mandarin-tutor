'use client'
import { useState } from 'react'
import { Word } from '@/lib/vocabulary'

interface WordCardProps {
  word: Word
  index: number
  isKnown?: boolean
  onToggleKnown?: (known: boolean) => void
}

export default function WordCard({ word, index, isKnown, onToggleKnown }: WordCardProps) {
  const [flipped, setFlipped] = useState(false)
  const [showPinyin, setShowPinyin] = useState(true)

  return (
    <div className="flex flex-col gap-2">
      {/* Flip card */}
      <div
        className={`flip-card h-40 ${flipped ? 'flipped' : ''}`}
        onClick={() => setFlipped(!flipped)}
      >
        <div className="flip-card-inner w-full h-full">
          {/* Front - Chinese */}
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

          {/* Back - English */}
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

      {/* Controls */}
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
    </div>
  )
}
