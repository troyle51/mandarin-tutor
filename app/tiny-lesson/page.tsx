'use client'
import { useState } from 'react'
import { tinyLessons, TinyLesson } from '@/lib/tiny-lessons'
import SpeakButton from '@/components/SpeakButton'

export default function TinyLessonPage() {
  const [selected, setSelected] = useState<TinyLesson | null>(null)
  const [showPinyin, setShowPinyin] = useState(true)
  const [showTranslation, setShowTranslation] = useState(true)

  if (selected) {
    return (
      <div className="space-y-8">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSelected(null)}
            className="px-3 py-1.5 rounded-lg border border-[#1a1a28] text-[#94a3b8] hover:text-[#00d4ff] hover:border-[#00d4ff]/30 transition-all text-sm"
          >← Back</button>
          <div>
            <h1 className="text-xl font-bold text-[#00d4ff] flex items-center gap-2">
              <span>{selected.emoji}</span> {selected.situation}
            </h1>
          </div>
        </div>

        {/* Tip */}
        <div className="bg-[#00d4ff]/5 border border-[#00d4ff]/20 rounded-xl p-4">
          <div className="flex items-start gap-2">
            <span>💡</span>
            <p className="text-[#94a3b8] text-sm">{selected.tip}</p>
          </div>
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
            English
          </button>
        </div>

        {/* Vocabulary */}
        <div>
          <h2 className="text-[#ffd700] font-bold text-lg mb-4">📝 Vocabulary</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {selected.vocabulary.map((word, i) => (
              <div key={i} className="bg-[#12121a] border border-[#1a1a28] rounded-xl p-4 hover:border-[#00d4ff]/30 transition-all">
                <div className="flex items-center gap-2 mb-1">
                  <div className="chinese text-3xl font-medium text-[#e2e8f0] flex-1">{word.character}</div>
                  <SpeakButton text={word.character} className="shrink-0" />
                </div>
                {showPinyin && <div className="text-[#00d4ff] text-sm">{word.pinyin}</div>}
                {showTranslation && <div className="text-[#94a3b8] text-sm mt-1">{word.english}</div>}
              </div>
            ))}
          </div>
        </div>

        {/* Phrases */}
        <div>
          <h2 className="text-[#00ff88] font-bold text-lg mb-4">💬 Key Phrases</h2>
          <div className="space-y-3">
            {selected.phrases.map((phrase, i) => (
              <div key={i} className="bg-[#12121a] border border-[#1a1a28] rounded-xl p-4 hover:border-[#00ff88]/20 transition-all">
                <div className="flex items-start gap-2">
                  <div className="chinese text-xl font-medium text-[#e2e8f0] flex-1">{phrase.chinese}</div>
                  <SpeakButton text={phrase.chinese} className="shrink-0" />
                </div>
                {showPinyin && <div className="text-[#00d4ff] text-sm mt-1">{phrase.pinyin}</div>}
                {showTranslation && <div className="text-[#94a3b8] text-sm mt-1">{phrase.english}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <span className="text-3xl">💬</span>
          <div>
            <h1 className="text-2xl font-bold text-[#00d4ff]">Tiny Lesson</h1>
            <p className="text-[#6b7280] text-sm">Situation-based vocab — learn what you need, when you need it</p>
          </div>
        </div>
      </div>

      <div className="bg-[#ffd700]/5 border border-[#ffd700]/20 rounded-xl p-4">
        <p className="text-[#94a3b8] text-sm">
          Choose a real-life situation below. You&apos;ll get the essential vocabulary and phrases
          you need — plus a cultural tip to sound more natural.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {tinyLessons.map((lesson) => (
          <button
            key={lesson.id}
            onClick={() => setSelected(lesson)}
            className="bg-[#12121a] border border-[#1a1a28] rounded-xl p-5 text-left hover:border-[#00d4ff]/40 hover:bg-[#00d4ff]/5 transition-all group"
          >
            <div className="flex items-start gap-3">
              <span className="text-3xl">{lesson.emoji}</span>
              <div>
                <div className="text-[#e2e8f0] font-semibold group-hover:text-[#00d4ff] transition-colors">
                  {lesson.situation}
                </div>
                <div className="text-[#6b7280] text-sm mt-1">
                  {lesson.vocabulary.length} words · {lesson.phrases.length} phrases
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
