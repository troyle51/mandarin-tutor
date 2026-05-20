export interface SRSEntry {
  interval: number
  dueDate: string
  reviewCount: number
}

type SRSData = Record<string, SRSEntry>

function formatDate(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function today(): string {
  return formatDate(new Date())
}

function addDays(dateStr: string, n: number): string {
  const [y, mo, d] = dateStr.split('-').map(Number)
  return formatDate(new Date(y, mo - 1, d + n))
}

export function getSRSData(): SRSData {
  if (typeof window === 'undefined') return {}
  try {
    return JSON.parse(localStorage.getItem('srs_data') || '{}')
  } catch {
    return {}
  }
}

function saveSRSData(data: SRSData): void {
  if (typeof window === 'undefined') return
  localStorage.setItem('srs_data', JSON.stringify(data))
}

export function addToSRS(character: string): void {
  const data = getSRSData()
  if (data[character]) return
  data[character] = { interval: 1, dueDate: today(), reviewCount: 0 }
  saveSRSData(data)
}

export function updateSRS(character: string, gotIt: boolean): void {
  const data = getSRSData()
  const entry = data[character] ?? { interval: 1, dueDate: today(), reviewCount: 0 }
  entry.reviewCount += 1
  if (gotIt) {
    entry.interval = entry.interval * 2
    entry.dueDate = addDays(today(), entry.interval)
  } else {
    entry.interval = 1
    entry.dueDate = addDays(today(), 1)
  }
  data[character] = entry
  saveSRSData(data)
  updateAccuracyHistory(gotIt)
  updateStreak()
}

export function getDueCharacters(): string[] {
  const data = getSRSData()
  const t = today()
  return Object.entries(data)
    .filter(([, e]) => e.dueDate <= t)
    .map(([char]) => char)
}

export function getWordSRS(character: string): SRSEntry | null {
  return getSRSData()[character] ?? null
}

function updateAccuracyHistory(gotIt: boolean): void {
  if (typeof window === 'undefined') return
  const history: boolean[] = JSON.parse(
    localStorage.getItem('srs_accuracy_history') || '[]'
  )
  history.push(gotIt)
  if (history.length > 30) history.shift()
  localStorage.setItem('srs_accuracy_history', JSON.stringify(history))
}

function updateStreak(): void {
  if (typeof window === 'undefined') return
  const t = today()
  const last = localStorage.getItem('srs_last_review_date')
  let streak = parseInt(localStorage.getItem('srs_streak') || '0', 10)
  if (last === t) {
    // already counted today — no change
  } else if (last && addDays(last, 1) === t) {
    streak += 1
  } else {
    streak = 1
  }
  localStorage.setItem('srs_streak', String(streak))
  localStorage.setItem('srs_last_review_date', t)
}

export function getSRSStats(): { totalLearned: number; streak: number; accuracy: number } {
  if (typeof window === 'undefined') return { totalLearned: 0, streak: 0, accuracy: 0 }
  const data = getSRSData()
  const totalLearned = Object.keys(data).length
  const streak = parseInt(localStorage.getItem('srs_streak') || '0', 10)
  const history: boolean[] = JSON.parse(
    localStorage.getItem('srs_accuracy_history') || '[]'
  )
  const accuracy =
    history.length === 0
      ? 0
      : Math.round((history.filter(Boolean).length / history.length) * 100)
  return { totalLearned, streak, accuracy }
}
