'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { getSRSStats, getDueCharacters, getSRSData } from '@/lib/srs'
import { hskByLevel } from '@/lib/hsk-vocabulary'

export default function DashboardPage() {
  const [dueCount, setDueCount] = useState(0)
  const [stats, setStats] = useState({ totalLearned: 0, streak: 0, accuracy: 0 })
  const [currentBlock, setCurrentBlock] = useState(1)
  const [hskLevel, setHskLevel] = useState(1)
  const [hskLearnedCount, setHskLearnedCount] = useState(0)
  const [hskLevelTotal, setHskLevelTotal] = useState(0)

  useEffect(() => {
    setDueCount(getDueCharacters().length)
    setStats(getSRSStats())

    const savedBlock = localStorage.getItem('currentDay')
    const block = savedBlock ? Math.min(parseInt(savedBlock), 30) : 1
    setCurrentBlock(block)

    const savedLevel = localStorage.getItem('hsk_current_level')
    const level = savedLevel ? parseInt(savedLevel) : 1
    setHskLevel(level)

    const levelWords = hskByLevel[level] || []
    setHskLevelTotal(levelWords.length)
    const srsData = getSRSData()
    setHskLearnedCount(levelWords.filter(w => !!srsData[w.character]).length)
  }, [])

  const greeting = () => {
    const h = new Date().getHours()
    if (h < 12) return 'Good morning'
    if (h < 17) return 'Good afternoon'
    return 'Good evening'
  }

  const explore = [
    { href: '/slang-hang', emoji: '🎭', label: 'Slang Hang', sub: 'Native conversations' },
    { href: '/tiny-lesson', emoji: '💬', label: 'Tiny Lesson', sub: 'Situation vocab' },
    { href: '/vocab-story', emoji: '📖', label: 'Vocab Story', sub: 'Context reading' },
    { href: '/vocab', emoji: '📚', label: 'Daily Vocab', sub: 'Pareto 600 words' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#e2e8f0]">{greeting()} 👋</h1>
        <p className="text-[#6b7280] text-sm">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {dueCount > 0 && (
        <Link
          href="/review"
          className="flex items-center justify-between bg-[#00ff88]/5 border border-[#00ff88]/20 rounded-2xl p-5 hover:border-[#00ff88]/40 transition-all"
        >
          <div>
            <div className="text-[#6b7280] text-[10px] uppercase tracking-widest mb-1">Due for review</div>
            <div className="text-[#00ff88] text-2xl font-bold">{dueCount} words</div>
            <div className="text-[#6b7280] text-xs mt-1">~{Math.ceil(dueCount * 0.5)} min · from both tracks</div>
          </div>
          <span className="bg-[#00ff88] text-[#0a0a0f] font-bold px-5 py-2.5 rounded-xl text-sm shrink-0">
            Start Review →
          </span>
        </Link>
      )}

      <div>
        <div className="text-[#94a3b8] text-[10px] uppercase tracking-widest mb-3">Learn new words</div>
        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/vocab"
            className="block bg-[#12121a] border border-[#00d4ff]/20 rounded-xl p-4 hover:border-[#00d4ff]/40 transition-all"
          >
            <div className="text-lg mb-1">📚</div>
            <div className="text-[#00d4ff] font-bold text-sm mb-1">Pareto Track</div>
            <div className="text-[#6b7280] text-[10px] mb-3">High-frequency · Block {currentBlock} / 30</div>
            <div className="bg-[#1a1a28] rounded-full h-1 mb-3">
              <div
                className="bg-[#00d4ff] rounded-full h-1"
                style={{ width: `${Math.round((currentBlock / 30) * 100)}%` }}
              />
            </div>
            <span className="text-[#00d4ff] text-xs">Continue →</span>
          </Link>

          <Link
            href="/hsk"
            className="block bg-[#12121a] border border-[#ffd700]/20 rounded-xl p-4 hover:border-[#ffd700]/40 transition-all"
          >
            <div className="text-lg mb-1">🎓</div>
            <div className="text-[#ffd700] font-bold text-sm mb-1">HSK Track</div>
            <div className="text-[#6b7280] text-[10px] mb-3">Official curriculum · Level {hskLevel}</div>
            <div className="bg-[#1a1a28] rounded-full h-1 mb-3">
              <div
                className="bg-[#ffd700] rounded-full h-1"
                style={{
                  width: hskLevelTotal > 0
                    ? `${Math.round((hskLearnedCount / hskLevelTotal) * 100)}%`
                    : '0%',
                }}
              />
            </div>
            <span className="text-[#ffd700] text-xs">Continue →</span>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { value: stats.totalLearned, label: 'words learned', color: 'text-[#00ff88]' },
          { value: stats.streak, label: 'day streak', color: 'text-[#ffd700]' },
          { value: `${stats.accuracy}%`, label: 'review accuracy', color: 'text-[#00d4ff]' },
        ].map(s => (
          <div key={s.label} className="bg-[#12121a] border border-[#1a1a28] rounded-xl p-3 text-center">
            <div className={`${s.color} text-xl font-bold`}>{s.value}</div>
            <div className="text-[#6b7280] text-[10px]">{s.label}</div>
          </div>
        ))}
      </div>

      <div>
        <div className="text-[#94a3b8] text-[10px] uppercase tracking-widest mb-3">Explore</div>
        <div className="grid grid-cols-2 gap-2">
          {explore.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-2 bg-[#12121a] border border-[#1a1a28] rounded-xl p-3 hover:bg-[#1a1a28]/50 transition-all"
            >
              <span className="text-xl">{item.emoji}</span>
              <div>
                <div className="text-[#e2e8f0] text-xs font-medium">{item.label}</div>
                <div className="text-[#6b7280] text-[10px]">{item.sub}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
