'use client'
import { useState, useEffect, useCallback } from 'react'
import { hskByLevel } from '@/lib/hsk-vocabulary'
import type { HSKWord } from '@/lib/hsk-vocabulary'
import { addToSRS, getWordSRS } from '@/lib/srs'
import type { SRSEntry } from '@/lib/srs'

const COMING_SOON = [5, 6]

export default function HSKPage() {
  const [activeLevel, setActiveLevel] = useState(1)
  const [srsData, setSrsData] = useState<Record<string, SRSEntry | null>>({})

  const levelWords: HSKWord[] = hskByLevel[activeLevel] || []

  const refreshSRS = useCallback(() => {
    const entries: Record<string, SRSEntry | null> = {}
    for (const w of levelWords) {
      entries[w.character] = getWordSRS(w.character)
    }
    setSrsData(entries)
  }, [levelWords])

  useEffect(() => {
    const saved = localStorage.getItem('hsk_current_level')
    if (saved) setActiveLevel(parseInt(saved))
  }, [])

  useEffect(() => {
    refreshSRS()
  }, [refreshSRS])

  const handleLevelChange = (level: number) => {
    setActiveLevel(level)
    if (!COMING_SOON.includes(level)) {
      localStorage.setItem('hsk_current_level', String(level))
    }
  }

  const addNextTen = () => {
    const notInSRS = levelWords.filter(w => !srsData[w.character])
    notInSRS.slice(0, 10).forEach(w => addToSRS(w.character))
    refreshSRS()
  }

  const learnedCount = levelWords.filter(w => !!srsData[w.character]).length

  const todayStr = (() => {
    const d = new Date()
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  })()

  const getBadge = (word: HSKWord): 'learned' | 'due' | 'new' => {
    const entry = srsData[word.character]
    if (!entry) return 'new'
    if (entry.dueDate <= todayStr) return 'due'
    return 'learned'
  }

  const hasMore = levelWords.some(w => !srsData[w.character])

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <span className="text-3xl">🎓</span>
        <div>
          <h1 className="text-2xl font-bold text-[#ffd700]">HSK Track</h1>
          <p className="text-[#6b7280] text-sm">Official curriculum · HSK 1–6</p>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        {[1, 2, 3, 4, 5, 6].map(level => (
          <button
            key={level}
            onClick={() => handleLevelChange(level)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeLevel === level
                ? 'bg-[#ffd700] text-[#0a0a0f]'
                : 'bg-[#12121a] border border-[#1a1a28] text-[#6b7280] hover:text-[#e2e8f0]'
            }`}
          >
            HSK {level}
          </button>
        ))}
      </div>

      {COMING_SOON.includes(activeLevel) ? (
        <div className="bg-[#12121a] border border-[#1a1a28] rounded-xl p-8 text-center">
          <div className="text-4xl mb-3">🚧</div>
          <div className="text-[#e2e8f0] font-semibold mb-1">HSK {activeLevel} Coming Soon</div>
          <div className="text-[#6b7280] text-sm">We&apos;re working on it. Check back later.</div>
        </div>
      ) : (
        <>
          <div className="bg-[#ffd700]/5 border border-[#ffd700]/20 rounded-xl p-4">
            <div className="flex justify-between items-center mb-3">
              <div>
                <div className="text-[#ffd700] font-bold">HSK Level {activeLevel}</div>
                <div className="text-[#6b7280] text-xs">{levelWords.length} words</div>
              </div>
              <div className="text-right">
                <div className="text-[#00ff88] font-bold text-lg">{learnedCount} / {levelWords.length}</div>
                <div className="text-[#6b7280] text-[10px]">in study queue</div>
              </div>
            </div>
            <div className="bg-[#1a1a28] rounded-full h-1.5">
              <div
                className="bg-[#ffd700] rounded-full h-1.5 transition-all"
                style={{
                  width: levelWords.length > 0
                    ? `${Math.round((learnedCount / levelWords.length) * 100)}%`
                    : '0%',
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {levelWords.map(word => {
              const badge = getBadge(word)
              return (
                <div
                  key={word.character}
                  className={`bg-[#12121a] rounded-xl p-3 border ${
                    badge === 'learned'
                      ? 'border-[#00ff88]/20'
                      : badge === 'due'
                      ? 'border-[#ffd700]/20'
                      : 'border-[#1a1a28]'
                  }`}
                >
                  <div className="text-[#e2e8f0] text-2xl mb-0.5">{word.character}</div>
                  <div className="text-[#00d4ff] text-[10px]">{word.pinyin}</div>
                  <div className="text-[#6b7280] text-[10px] mb-2">{word.english}</div>
                  {badge === 'learned' && (
                    <span className="bg-[#00ff88]/10 text-[#00ff88] px-1.5 py-0.5 rounded text-[9px]">
                      ✓ learned
                    </span>
                  )}
                  {badge === 'due' && (
                    <span className="bg-[#ffd700]/10 text-[#ffd700] px-1.5 py-0.5 rounded text-[9px]">
                      🔁 due
                    </span>
                  )}
                  {badge === 'new' && (
                    <span className="bg-[#1a1a28] text-[#6b7280] px-1.5 py-0.5 rounded text-[9px]">
                      new
                    </span>
                  )}
                </div>
              )
            })}
          </div>

          {hasMore && (
            <button
              onClick={addNextTen}
              className="w-full bg-[#ffd700]/5 border border-[#ffd700]/30 text-[#ffd700] py-3 rounded-xl text-sm font-medium hover:bg-[#ffd700]/10 transition-all"
            >
              + Add next 10 words to study →
            </button>
          )}
        </>
      )}
    </div>
  )
}
