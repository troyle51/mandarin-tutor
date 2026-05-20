import {
  addToSRS,
  updateSRS,
  getDueCharacters,
  getWordSRS,
  getSRSStats,
  getSRSData,
} from '../srs'

const store: Record<string, string> = {}
const mockLocalStorage = {
  getItem: (k: string) => store[k] ?? null,
  setItem: (k: string, v: string) => { store[k] = v },
  removeItem: (k: string) => { delete store[k] },
  clear: () => { Object.keys(store).forEach(k => delete store[k]) },
}

beforeEach(() => {
  mockLocalStorage.clear()
  Object.defineProperty(globalThis, 'localStorage', {
    value: mockLocalStorage,
    writable: true,
    configurable: true,
  })
  jest.useFakeTimers({ now: new Date('2026-05-19T10:00:00') })
})

afterEach(() => {
  jest.useRealTimers()
})

describe('addToSRS', () => {
  it('creates entry with interval 1 and dueDate today', () => {
    addToSRS('好')
    expect(getWordSRS('好')).toEqual({ interval: 1, dueDate: '2026-05-19', reviewCount: 0 })
  })

  it('is idempotent — second call does not reset an existing entry', () => {
    addToSRS('好')
    updateSRS('好', true) // advances interval to 2
    addToSRS('好')        // must not reset
    expect(getWordSRS('好')!.interval).toBe(2)
  })
})

describe('updateSRS', () => {
  it('doubles interval and sets dueDate to today + new interval on Got it', () => {
    addToSRS('好') // interval=1, dueDate=2026-05-19
    updateSRS('好', true)
    const entry = getWordSRS('好')!
    expect(entry.interval).toBe(2)
    expect(entry.dueDate).toBe('2026-05-21') // today + 2
    expect(entry.reviewCount).toBe(1)
  })

  it('resets interval to 1 and dueDate to tomorrow on Not yet', () => {
    addToSRS('好')
    updateSRS('好', false)
    const entry = getWordSRS('好')!
    expect(entry.interval).toBe(1)
    expect(entry.dueDate).toBe('2026-05-20') // tomorrow
  })

  it('keeps doubling on repeated Got it', () => {
    addToSRS('好')
    updateSRS('好', true) // interval 2
    updateSRS('好', true) // interval 4
    expect(getWordSRS('好')!.interval).toBe(4)
  })
})

describe('getDueCharacters', () => {
  it('returns characters with dueDate <= today', () => {
    addToSRS('好') // dueDate = today
    expect(getDueCharacters()).toContain('好')
  })

  it('excludes characters due in the future', () => {
    addToSRS('好')
    updateSRS('好', true) // dueDate = today + 2
    expect(getDueCharacters()).not.toContain('好')
  })

  it('returns all due characters', () => {
    addToSRS('好')
    addToSRS('大')
    expect(getDueCharacters()).toEqual(expect.arrayContaining(['好', '大']))
  })
})

describe('getSRSStats', () => {
  it('returns totalLearned as count of words in SRS', () => {
    addToSRS('好')
    addToSRS('大')
    expect(getSRSStats().totalLearned).toBe(2)
  })

  it('returns accuracy 0 when no history', () => {
    expect(getSRSStats().accuracy).toBe(0)
  })

  it('calculates accuracy as percentage of Got it in last 30 reviews', () => {
    addToSRS('好')
    updateSRS('好', true)  // got it
    addToSRS('大')
    updateSRS('大', false) // not yet
    expect(getSRSStats().accuracy).toBe(50)
  })
})

describe('streak', () => {
  it('sets streak to 1 on first review', () => {
    addToSRS('好')
    updateSRS('好', true)
    expect(getSRSStats().streak).toBe(1)
  })

  it('increments streak on consecutive day review', () => {
    addToSRS('好')
    updateSRS('好', true) // day 1
    jest.setSystemTime(new Date('2026-05-20T10:00:00'))
    addToSRS('大')
    updateSRS('大', true) // day 2
    expect(getSRSStats().streak).toBe(2)
  })

  it('resets streak to 1 if 2+ days missed', () => {
    addToSRS('好')
    updateSRS('好', true) // day 1
    jest.setSystemTime(new Date('2026-05-21T10:00:00')) // skipped day
    addToSRS('大')
    updateSRS('大', true)
    expect(getSRSStats().streak).toBe(1)
  })

  it('does not double-count reviews on the same day', () => {
    addToSRS('好')
    updateSRS('好', true) // first review today
    addToSRS('大')
    updateSRS('大', true) // second review same day
    expect(getSRSStats().streak).toBe(1)
  })
})

describe('getSRSData', () => {
  it('returns all entries keyed by character', () => {
    addToSRS('好')
    addToSRS('大')
    const data = getSRSData()
    expect(data['好']).toBeDefined()
    expect(data['大']).toBeDefined()
  })
})

describe('updateSRS on unknown character', () => {
  it('updateSRS on unknown character creates an entry', () => {
    updateSRS('未知', true)
    expect(getWordSRS('未知')).not.toBeNull()
  })
})
