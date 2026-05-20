'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/', label: '首页', labelEn: 'Home', emoji: '🏠' },
  { href: '/vocab', label: '每日词汇', labelEn: 'Vocab', emoji: '📚' },
  { href: '/hsk', label: 'HSK', labelEn: 'HSK', emoji: '🎓' },
  { href: '/slang-hang', label: '地道口语', labelEn: 'Slang', emoji: '🎭' },
  { href: '/tiny-lesson', label: '情景对话', labelEn: 'Lesson', emoji: '💬' },
  { href: '/vocab-story', label: '词汇故事', labelEn: 'Story', emoji: '📖' },
]

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-50 border-b border-[#1a1a28] bg-[#0a0a0f]/95 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl">🐉</span>
            <div>
              <div className="text-[#00d4ff] font-bold text-sm leading-tight chinese">普通话 Tutor</div>
              <div className="text-[#6b7280] text-xs">Mandarin in 30 Days</div>
            </div>
          </Link>

          {/* Nav links - desktop */}
          <div className="hidden sm:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[#00d4ff]/10 text-[#00d4ff] border border-[#00d4ff]/30'
                      : 'text-[#94a3b8] hover:text-[#e2e8f0] hover:bg-[#1a1a28]'
                  }`}
                >
                  <span>{item.emoji}</span>
                  <span>{item.labelEn}</span>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Mobile nav */}
        <div className="sm:hidden flex gap-1 pb-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex-1 flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-[#00d4ff]/10 text-[#00d4ff]'
                    : 'text-[#6b7280] hover:text-[#e2e8f0]'
                }`}
              >
                <span className="text-base">{item.emoji}</span>
                <span>{item.labelEn}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
