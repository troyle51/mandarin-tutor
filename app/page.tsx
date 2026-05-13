'use client'
import { useState, useEffect } from 'react'
import { vocabBlocks, VocabBlock } from '@/lib/vocabulary'
import WordCard from '@/components/WordCard'
import ProgressBar from '@/components/ProgressBar'

export default function DailyVocabPage() {
  const [currentBlock, setCurrentBlock] = useState(1)
  const [knownWords, setKnownWords] = useState<Set<number>>(new Set())
  const [selectedBlock, setSelectedBlock] = useState<VocabBlock | null>(null)

  useEffect(() => {
    const savedDay = localStorage.getItem('currentDay')
    const savedKnown = localStorage.getItem(`known_block_${currentBlock}`)
    if (savedDay) setCurrentBlock(Math.min(parseInt(savedDay), 30))
    if (savedKnown) setKnownWords(new Set(JSON.parse(savedKnown)))
  }, [])

  useEffect(() => {
    setSelectedBlock(vocabBlocks[currentBlock - 1])
    const savedKnown = localStorage.getItem(`known_block_${currentBlock}`)
    setKnownWords(savedKnown ? new Set(JSON.parse(savedKnown)) : new Set())
  }, [currentBlock])

  const toggleKnown = (wordIndex: number, known: boolean) => {
    setKnownWords(prev => {
      const next = new Set(prev)
      if (known) next.add(wordIndex)
      else next.delete(wordIndex)
      localStorage.setItem(`known_block_${currentBlock}`, JSON.stringify([...next]))
      return next
    })
  }

  const block = selectedBlock || vocabBlocks[0]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <span className="text-3xl">📚</span>
          <div>
            <h1 className="text-2xl font-bold text-[#00d4ff]">Daily Vocabulary</h1>
            <p className="text-[#6b7280] text-sm">20 words per day · 30 days · 600 high-frequency words</p>
          </div>
        </div>
      </div>

      {/* Block selector */}
      <div className="bg-[#12121a] border border-[#1a1a28] rounded-xl p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[#ffd700] font-bold text-lg">Block {currentBlock} / 30</div>
            <div className="text-[#94a3b8] text-sm chinese">{block.theme}</div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentBlock(Math.max(1, currentBlock - 1))}
              disabled={currentBlock === 1}
              className="px-3 py-1.5 rounded-lg border border-[#1a1a28] text-[#94a3b8] hover:text-[#00d4ff] hover:border-[#00d4ff]/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm"
            >← Prev</button>
            <button
              onClick={() => setCurrentBlock(Math.min(30, currentBlock + 1))}
              disabled={currentBlock === 30}
              className="px-3 py-1.5 rounded-lg border border-[#1a1a28] text-[#94a3b8] hover:text-[#00d4ff] hover:border-[#00d4ff]/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm"
            >Next →</button>
          </div>
        </div>

        <ProgressBar current={knownWords.size} total={20} color="green" />

        {/* Block selector grid */}
        <div className="grid grid-cols-10 gap-1.5">
          {vocabBlocks.map((b, i) => {
            const blockNum = i + 1
            const isActive = blockNum === currentBlock
            const savedKnown = typeof window !== 'undefined'
              ? JSON.parse(localStorage.getItem(`known_block_${blockNum}`) || '[]').length
              : 0
            const isComplete = savedKnown === 20

            return (
              <button
                key={blockNum}
                onClick={() => setCurrentBlock(blockNum)}
                className={`aspect-square rounded-md text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-[#00d4ff] text-[#0a0a0f]'
                    : isComplete
                    ? 'bg-[#00ff88]/20 text-[#00ff88] border border-[#00ff88]/30'
                    : 'bg-[#1a1a28] text-[#6b7280] hover:text-[#e2e8f0] hover:bg-[#1f1f32]'
                }`}
              >
                {blockNum}
              </button>
            )
          })}
        </div>
      </div>

      {/* Pareto info */}
      <div className="bg-[#ffd700]/5 border border-[#ffd700]/20 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <span className="text-xl">💡</span>
          <div>
            <div className="text-[#ffd700] font-semibold text-sm mb-1">Pareto Principle Applied</div>
            <p className="text-[#94a3b8] text-xs leading-relaxed">
              These 600 words represent the top 20% of Mandarin vocabulary that covers ~80% of everyday conversation.
              Learn 20 words per day and you&apos;ll be conversational in 30 days. Each block is themed for
              contextual memory — words stick better when they belong together.
            </p>
          </div>
        </div>
      </div>

      {/* Word grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#e2e8f0] font-semibold">
            Block {currentBlock}: <span className="text-[#00d4ff] chinese">{block.theme}</span>
          </h2>
          <span className="text-[#6b7280] text-sm">{knownWords.size}/20 known</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {block.words.map((word, idx) => (
            <WordCard
              key={idx}
              word={word}
              index={idx}
              isKnown={knownWords.has(idx)}
              onToggleKnown={(known) => toggleKnown(idx, known)}
            />
          ))}
        </div>
      </div>

      {/* Bottom navigation */}
      <div className="flex justify-between pt-4 border-t border-[#1a1a28]">
        <button
          onClick={() => setCurrentBlock(Math.max(1, currentBlock - 1))}
          disabled={currentBlock === 1}
          className="px-6 py-2.5 rounded-xl border border-[#1a1a28] text-[#94a3b8] hover:text-[#00d4ff] hover:border-[#00d4ff]/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >← Previous Block</button>
        <button
          onClick={() => {
            setCurrentBlock(Math.min(30, currentBlock + 1))
            localStorage.setItem('currentDay', String(Math.min(30, currentBlock + 1)))
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          disabled={currentBlock === 30}
          className="px-6 py-2.5 rounded-xl bg-[#00d4ff]/10 border border-[#00d4ff]/30 text-[#00d4ff] hover:bg-[#00d4ff]/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all font-medium"
        >Next Block →</button>
      </div>
    </div>
  )
}
