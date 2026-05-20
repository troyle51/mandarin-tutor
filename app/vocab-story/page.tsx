'use client'
import { useState } from 'react'
import { vocabStories } from '@/lib/vocab-stories'
import { vocabBlocks } from '@/lib/vocabulary'
import SpeakButton from '@/components/SpeakButton'

export default function VocabStoryPage() {
  const [selectedBlock, setSelectedBlock] = useState<number | null>(null)
  const [showPinyin, setShowPinyin] = useState(false)
  const [showTranslation, setShowTranslation] = useState(false)

  const story = selectedBlock ? vocabStories.find(s => s.block === selectedBlock) : null
  const block = selectedBlock ? vocabBlocks[selectedBlock - 1] : null

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <span className="text-3xl">📖</span>
          <div>
            <h1 className="text-2xl font-bold text-[#00d4ff]">Vocab Story</h1>
            <p className="text-[#6b7280] text-sm">Short stories using your daily vocabulary — context makes words stick</p>
          </div>
        </div>
      </div>

      {/* Block selector */}
      <div className="bg-[#12121a] border border-[#1a1a28] rounded-xl p-4 space-y-3">
        <div className="text-[#94a3b8] text-sm">Select a vocab block to read its story:</div>
        <div className="grid grid-cols-6 sm:grid-cols-10 gap-2">
          {Array.from({ length: 30 }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              onClick={() => setSelectedBlock(num)}
              className={`aspect-square rounded-lg text-sm font-bold transition-all ${
                selectedBlock === num
                  ? 'bg-[#00d4ff] text-[#0a0a0f]'
                  : 'bg-[#1a1a28] text-[#6b7280] hover:text-[#e2e8f0] hover:bg-[#1f1f32]'
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      {story && block ? (
        <div className="space-y-6">
          {/* Story header */}
          <div className="bg-[#12121a] border border-[#1a1a28] rounded-xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="text-[#6b7280] text-xs uppercase font-medium mb-1">Block {story.block} · {block.theme}</div>
                <h2 className="chinese text-2xl font-bold text-[#e2e8f0]">{story.title}</h2>
                <p className="text-[#6b7280] text-sm mt-0.5">{story.titleEnglish}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowPinyin(!showPinyin)}
                  className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${showPinyin ? 'border-[#00d4ff]/40 bg-[#00d4ff]/10 text-[#00d4ff]' : 'border-[#1a1a28] text-[#6b7280] hover:text-[#e2e8f0]'}`}
                >
                  拼音
                </button>
                <button
                  onClick={() => setShowTranslation(!showTranslation)}
                  className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${showTranslation ? 'border-[#ffd700]/40 bg-[#ffd700]/10 text-[#ffd700]' : 'border-[#1a1a28] text-[#6b7280] hover:text-[#e2e8f0]'}`}
                >
                  English
                </button>
              </div>
            </div>

            {/* Chinese text */}
            <div className="space-y-3">
              <div className="relative">
                <div className="chinese text-lg leading-relaxed text-[#e2e8f0] p-4 bg-[#1a1a28] rounded-lg pr-12">
                  {story.text}
                </div>
                <SpeakButton text={story.text} className="absolute top-2 right-2" />
              </div>
              {showPinyin && (
                <div className="text-[#00d4ff] text-sm leading-relaxed p-4 bg-[#00d4ff]/5 rounded-lg border border-[#00d4ff]/10">
                  {story.pinyin}
                </div>
              )}
              {showTranslation && (
                <div className="text-[#94a3b8] text-sm leading-relaxed italic p-4 bg-[#ffd700]/5 rounded-lg border border-[#ffd700]/10">
                  {story.translation}
                </div>
              )}
            </div>
          </div>

          {/* Vocabulary reminder */}
          <div>
            <h3 className="text-[#ffd700] font-semibold mb-3">📝 Block {block.block} Vocabulary</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {block.words.map((word, i) => (
                <div key={i} className="bg-[#12121a] border border-[#1a1a28] rounded-lg p-3 hover:border-[#00d4ff]/20 transition-all">
                  <div className="flex items-center gap-1 mb-0.5">
                    <div className="chinese text-xl font-medium text-[#e2e8f0] flex-1">{word.character}</div>
                    <SpeakButton text={word.character} className="w-6 h-6 shrink-0 text-xs" />
                  </div>
                  <div className="text-[#00d4ff] text-xs">{word.pinyin}</div>
                  <div className="text-[#6b7280] text-xs mt-0.5">{word.english}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            <button
              onClick={() => setSelectedBlock(Math.max(1, (selectedBlock || 1) - 1))}
              disabled={(selectedBlock || 1) === 1}
              className="px-5 py-2 rounded-xl border border-[#1a1a28] text-[#94a3b8] hover:text-[#00d4ff] hover:border-[#00d4ff]/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm"
            >← Previous Story</button>
            <button
              onClick={() => setSelectedBlock(Math.min(30, (selectedBlock || 1) + 1))}
              disabled={(selectedBlock || 1) === 30}
              className="px-5 py-2 rounded-xl bg-[#00d4ff]/10 border border-[#00d4ff]/30 text-[#00d4ff] hover:bg-[#00d4ff]/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm font-medium"
            >Next Story →</button>
          </div>
        </div>
      ) : (
        <div className="text-center py-16 text-[#6b7280]">
          <div className="text-6xl mb-4">📖</div>
          <p>Select a block above to read its story</p>
          <p className="text-sm mt-2">Each story uses vocabulary from that block in a natural context</p>
        </div>
      )}
    </div>
  )
}
