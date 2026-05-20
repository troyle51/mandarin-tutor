'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getDueCharacters, updateSRS } from '@/lib/srs'
import { vocabBlocks } from '@/lib/vocabulary'
import { hskWords } from '@/lib/hsk-vocabulary'
// Use require to avoid SWC _interop_require_default wrapping the Jest mock
// eslint-disable-next-line @typescript-eslint/no-require-imports
const _SpeakButtonMod = require('@/components/SpeakButton') as { default?: (props: { text: string }) => JSX.Element | null }
const SpeakButton = (_SpeakButtonMod.default ?? _SpeakButtonMod) as (props: { text: string }) => JSX.Element | null

interface ReviewWord {
  character: string
  pinyin: string
  english: string
}

export default function ReviewPage() {
  const router = useRouter()
  const [words, setWords] = useState<ReviewWord[]>([])
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [done, setDone] = useState(false)
  const [gotItCount, setGotItCount] = useState(0)
  const [notYetCount, setNotYetCount] = useState(0)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const dueChars = getDueCharacters()

    const allWords: Record<string, ReviewWord> = {}
    for (const block of vocabBlocks) {
      for (const w of block.words) {
        allWords[w.character] = w
      }
    }
    for (const w of hskWords) {
      if (!allWords[w.character]) {
        allWords[w.character] = { character: w.character, pinyin: w.pinyin, english: w.english }
      }
    }

    const review: ReviewWord[] = []
    for (const char of dueChars) {
      if (allWords[char]) review.push(allWords[char])
    }

    for (let i = review.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[review[i], review[j]] = [review[j], review[i]]
    }

    setWords(review)
    setLoaded(true)
  }, [])

  const currentWord = words[index]

  const rate = (gotIt: boolean) => {
    updateSRS(currentWord.character, gotIt)
    if (gotIt) setGotItCount(c => c + 1)
    else setNotYetCount(c => c + 1)
    if (index + 1 >= words.length) {
      setDone(true)
    } else {
      setIndex(i => i + 1)
      setRevealed(false)
    }
  }

  if (!loaded) return null

  if (words.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center">
        <div className="text-5xl">🎉</div>
        <h2 className="text-xl font-bold text-[#00ff88]">Nothing due today!</h2>
        <p className="text-[#6b7280] text-sm">Come back tomorrow for your next review.</p>
        <Link
          href="/"
          className="mt-2 px-6 py-2.5 bg-[#00d4ff]/10 border border-[#00d4ff]/30 text-[#00d4ff] rounded-xl text-sm"
        >
          Back to Home
        </Link>
      </div>
    )
  }

  if (done) {
    const total = gotItCount + notYetCount
    const accuracy = total > 0 ? Math.round((gotItCount / total) * 100) : 0
    return (
      <div className="max-w-sm mx-auto mt-8 text-center space-y-6">
        <div className="text-5xl">🎊</div>
        <h2 className="text-xl font-bold text-[#00ff88]">Session complete!</h2>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-[#12121a] border border-[#1a1a28] rounded-xl p-4">
            <div className="text-[#00ff88] text-2xl font-bold">{gotItCount}</div>
            <div className="text-[#6b7280] text-xs">got it</div>
          </div>
          <div className="bg-[#12121a] border border-[#1a1a28] rounded-xl p-4">
            <div className="text-[#ff4466] text-2xl font-bold">{notYetCount}</div>
            <div className="text-[#6b7280] text-xs">not yet</div>
          </div>
          <div className="bg-[#12121a] border border-[#1a1a28] rounded-xl p-4">
            <div className="text-[#ffd700] text-2xl font-bold">{accuracy}%</div>
            <div className="text-[#6b7280] text-xs">accuracy</div>
          </div>
        </div>
        <button
          onClick={() => router.push('/')}
          className="px-6 py-2.5 bg-[#00d4ff]/10 border border-[#00d4ff]/30 text-[#00d4ff] rounded-xl text-sm"
        >
          Back to Home
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-sm mx-auto space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex-1 bg-[#1a1a28] rounded-full h-1.5">
          <div
            className="bg-[#00ff88] rounded-full h-1.5 transition-all"
            style={{ width: `${Math.round((index / words.length) * 100)}%` }}
          />
        </div>
        <span className="text-[#6b7280] text-xs whitespace-nowrap">{index + 1} / {words.length}</span>
        <button
          onClick={() => setDone(true)}
          className="text-[#6b7280] text-xs hover:text-[#e2e8f0] transition-colors"
        >
          ✕ End
        </button>
      </div>

      <div className="bg-[#12121a] border border-[#1a1a28] rounded-2xl p-8 text-center space-y-3">
        <p className="text-[#6b7280] text-xs">What does this mean?{!revealed && ' · tap Reveal'}</p>
        <div className="text-6xl font-bold text-[#e2e8f0]">{currentWord.character}</div>
        <div className="text-[#00d4ff] text-base">{currentWord.pinyin}</div>
        <SpeakButton text={currentWord.character} />
        {revealed && (
          <div className="text-[#ffd700] text-xl font-semibold pt-3 border-t border-[#1a1a28] mt-3">
            {currentWord.english}
          </div>
        )}
      </div>

      {!revealed ? (
        <button
          onClick={() => setRevealed(true)}
          className="w-full py-3 bg-[#1a1a28] border border-[#1a1a28] text-[#94a3b8] rounded-xl font-medium hover:border-[#00d4ff]/30 hover:text-[#00d4ff] transition-all"
        >
          Reveal ↓
        </button>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => rate(false)}
            className="py-4 bg-[#ff4466]/5 border-2 border-[#ff4466]/30 text-[#ff4466] rounded-xl font-bold hover:bg-[#ff4466]/10 transition-all"
          >
            ✗<br />
            <span className="text-xs font-normal opacity-80">Not yet</span>
          </button>
          <button
            onClick={() => rate(true)}
            className="py-4 bg-[#00ff88]/5 border-2 border-[#00ff88]/30 text-[#00ff88] rounded-xl font-bold hover:bg-[#00ff88]/10 transition-all"
          >
            ✓<br />
            <span className="text-xs font-normal opacity-80">Got it</span>
          </button>
        </div>
      )}
    </div>
  )
}
