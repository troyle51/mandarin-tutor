'use client'
import { useState } from 'react'
import { slangConversations, SlangConversation } from '@/lib/slang-conversations'
import SpeakButton from '@/components/SpeakButton'

export default function SlangHangPage() {
  const [selected, setSelected] = useState<SlangConversation | null>(null)
  const [revealed, setRevealed] = useState(0)
  const [showPinyin, setShowPinyin] = useState(false)
  const [showTranslation, setShowTranslation] = useState(false)
  const [expandedSlang, setExpandedSlang] = useState<string | null>(null)

  const selectConversation = (conv: SlangConversation) => {
    setSelected(conv)
    setRevealed(1)
    setShowPinyin(false)
    setShowTranslation(false)
  }

  if (selected) {
    const messages = selected.messages.slice(0, revealed)
    const isComplete = revealed >= selected.messages.length

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSelected(null)}
            className="px-3 py-1.5 rounded-lg border border-[#1a1a28] text-[#94a3b8] hover:text-[#00d4ff] hover:border-[#00d4ff]/30 transition-all text-sm"
          >← Back</button>
          <div>
            <h1 className="text-xl font-bold text-[#00d4ff] flex items-center gap-2">
              <span>{selected.emoji}</span> {selected.title}
            </h1>
          </div>
        </div>

        {/* Setting */}
        <div className="bg-[#1a1a28] border border-[#1a1a28] rounded-xl p-4">
          <div className="text-[#6b7280] text-xs uppercase font-medium mb-1">Scene</div>
          <p className="text-[#94a3b8] text-sm">{selected.setting}</p>
        </div>

        {/* Controls */}
        <div className="flex gap-2">
          <button
            onClick={() => setShowPinyin(!showPinyin)}
            className={`px-4 py-2 rounded-lg text-sm border transition-all ${showPinyin ? 'border-[#00d4ff]/40 bg-[#00d4ff]/10 text-[#00d4ff]' : 'border-[#1a1a28] text-[#6b7280] hover:text-[#e2e8f0]'}`}
          >
            拼音 Pinyin
          </button>
          <button
            onClick={() => setShowTranslation(!showTranslation)}
            className={`px-4 py-2 rounded-lg text-sm border transition-all ${showTranslation ? 'border-[#ffd700]/40 bg-[#ffd700]/10 text-[#ffd700]' : 'border-[#1a1a28] text-[#6b7280] hover:text-[#e2e8f0]'}`}
          >
            Translation
          </button>
          <div className="ml-auto text-[#6b7280] text-sm self-center">
            {revealed} / {selected.messages.length}
          </div>
        </div>

        {/* Messages */}
        <div className="space-y-3">
          {messages.map((msg, i) => (
            <div key={i} className="bg-[#12121a] border border-[#1a1a28] rounded-xl p-4 space-y-2 animate-[fadeIn_0.3s_ease]">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-[#00d4ff]/20 flex items-center justify-center text-xs font-bold text-[#00d4ff]">
                  {msg.speaker.charAt(0)}
                </div>
                <div className="text-[#6b7280] text-xs font-medium">{msg.speaker}</div>
              </div>
              <div className="flex items-start gap-2">
                <div className="chinese text-xl font-medium text-[#e2e8f0] leading-relaxed flex-1">{msg.chinese}</div>
                <SpeakButton text={msg.chinese} className="mt-0.5 shrink-0" />
              </div>
              {showPinyin && (
                <div className="text-[#00d4ff] text-sm">{msg.pinyin}</div>
              )}
              {showTranslation && (
                <div className="text-[#94a3b8] text-sm italic">{msg.english}</div>
              )}

              {/* Slang terms */}
              {msg.slangTerms && msg.slangTerms.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {msg.slangTerms.map((slang, j) => (
                    <button
                      key={j}
                      onClick={() => setExpandedSlang(expandedSlang === `${i}-${j}` ? null : `${i}-${j}`)}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ffd700]/10 border border-[#ffd700]/30 text-[#ffd700] text-xs hover:bg-[#ffd700]/20 transition-all"
                    >
                      <span className="chinese">{slang.term}</span>
                      <span>💬</span>
                    </button>
                  ))}
                  {msg.slangTerms.map((slang, j) => (
                    expandedSlang === `${i}-${j}` && (
                      <div key={`exp-${j}`} className="w-full bg-[#ffd700]/5 border border-[#ffd700]/20 rounded-lg p-3 text-sm text-[#94a3b8]">
                        <span className="text-[#ffd700] chinese font-medium">{slang.term}</span> — {slang.explanation}
                      </div>
                    )
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Advance button */}
        {!isComplete ? (
          <button
            onClick={() => setRevealed(prev => Math.min(prev + 1, selected.messages.length))}
            className="w-full py-3 rounded-xl bg-[#00d4ff]/10 border border-[#00d4ff]/30 text-[#00d4ff] hover:bg-[#00d4ff]/20 transition-all font-medium"
          >
            Reveal Next Line →
          </button>
        ) : (
          <div className="bg-[#00ff88]/5 border border-[#00ff88]/20 rounded-xl p-4 text-center">
            <div className="text-[#00ff88] font-bold text-lg mb-1">🎉 Conversation Complete!</div>
            <p className="text-[#6b7280] text-sm">Review the slang terms above to master natural Mandarin speech</p>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🎭</span>
          <div>
            <h1 className="text-2xl font-bold text-[#00d4ff]">Slang Hang</h1>
            <p className="text-[#6b7280] text-sm">Real native conversations — learn to sound less like a textbook</p>
          </div>
        </div>
      </div>

      <div className="bg-[#00ff88]/5 border border-[#00ff88]/20 rounded-xl p-4">
        <p className="text-[#94a3b8] text-sm">
          Authentic conversations between native speakers. Reveal one line at a time.
          Tap the highlighted slang terms to see what makes them colloquial.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {slangConversations.map((conv) => (
          <button
            key={conv.id}
            onClick={() => selectConversation(conv)}
            className="bg-[#12121a] border border-[#1a1a28] rounded-xl p-5 text-left hover:border-[#00ff88]/30 hover:bg-[#00ff88]/5 transition-all group"
          >
            <div className="flex items-start gap-3">
              <span className="text-3xl">{conv.emoji}</span>
              <div>
                <div className="text-[#e2e8f0] font-semibold group-hover:text-[#00ff88] transition-colors">
                  {conv.title}
                </div>
                <div className="text-[#6b7280] text-sm mt-1 leading-relaxed">{conv.setting}</div>
                <div className="text-[#6b7280] text-xs mt-2">{conv.messages.length} lines</div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
