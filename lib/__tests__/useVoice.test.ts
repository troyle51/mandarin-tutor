import { renderHook, act } from '@testing-library/react'
import { useVoice } from '../useVoice'

// ── SpeechSynthesis mock ──────────────────────────────────────────────────────
const mockSpeak = jest.fn()
const mockCancel = jest.fn()

class MockSpeechSynthesisUtterance {
  lang = ''
  rate = 1
  onend: (() => void) | null = null
  onerror: (() => void) | null = null
  constructor(public text: string) {}
}

beforeEach(() => {
  mockSpeak.mockClear()
  mockCancel.mockClear()
  Object.defineProperty(window, 'speechSynthesis', {
    value: { speak: mockSpeak, cancel: mockCancel },
    writable: true,
    configurable: true,
  })
  Object.defineProperty(window, 'SpeechSynthesisUtterance', {
    value: MockSpeechSynthesisUtterance,
    writable: true,
    configurable: true,
  })
})

// ── SpeechRecognition mock ────────────────────────────────────────────────────
class MockSpeechRecognition {
  lang = ''
  interimResults = false
  maxAlternatives = 1
  onresult: ((event: any) => void) | null = null
  onerror: (() => void) | null = null
  onend: (() => void) | null = null
  start = jest.fn()
}

let mockRecognitionInstance: MockSpeechRecognition

beforeEach(() => {
  mockRecognitionInstance = new MockSpeechRecognition()
  const MockClass = jest.fn(() => mockRecognitionInstance)
  ;(window as any).SpeechRecognition = MockClass
  delete (window as any).webkitSpeechRecognition
})

// ── Tests ─────────────────────────────────────────────────────────────────────
describe('useVoice', () => {
  it('initial state is idle', () => {
    const { result } = renderHook(() => useVoice('好'))
    expect(result.current.state).toBe('idle')
  })

  it('sttSupported is true when SpeechRecognition exists on window', () => {
    const { result } = renderHook(() => useVoice('好'))
    expect(result.current.sttSupported).toBe(true)
  })

  it('sttSupported is false when SpeechRecognition is absent', () => {
    delete (window as any).SpeechRecognition
    delete (window as any).webkitSpeechRecognition
    const { result } = renderHook(() => useVoice('好'))
    expect(result.current.sttSupported).toBe(false)
  })

  it('speak() sets state to playing and calls speechSynthesis.speak', () => {
    const { result } = renderHook(() => useVoice('好'))
    act(() => { result.current.speak() })
    expect(result.current.state).toBe('playing')
    expect(mockSpeak).toHaveBeenCalledTimes(1)
  })

  it('speak() resets state to idle when utterance ends', () => {
    const { result } = renderHook(() => useVoice('好'))
    act(() => { result.current.speak() })
    const utterance = mockSpeak.mock.calls[0][0] as MockSpeechSynthesisUtterance
    act(() => { utterance.onend?.() })
    expect(result.current.state).toBe('idle')
  })

  it('speak() resets state to idle when utterance errors', () => {
    const { result } = renderHook(() => useVoice('好'))
    act(() => { result.current.speak() })
    const utterance = mockSpeak.mock.calls[0][0] as MockSpeechSynthesisUtterance
    act(() => { utterance.onerror?.() })
    expect(result.current.state).toBe('idle')
  })

  it('startListening() sets state to listening and calls recognition.start', () => {
    const { result } = renderHook(() => useVoice('好'))
    act(() => { result.current.startListening() })
    expect(result.current.state).toBe('listening')
    expect(mockRecognitionInstance.start).toHaveBeenCalledTimes(1)
  })

  it('startListening() → pass when transcript contains character', () => {
    jest.useFakeTimers()
    const { result } = renderHook(() => useVoice('好'))
    act(() => { result.current.startListening() })
    act(() => {
      mockRecognitionInstance.onresult?.({
        results: [Object.assign([{ transcript: '好' }], { length: 1 })],
      })
    })
    expect(result.current.state).toBe('pass')
    act(() => { jest.advanceTimersByTime(2000) })
    expect(result.current.state).toBe('idle')
    jest.useRealTimers()
  })

  it('startListening() → fail when transcript does not contain character', () => {
    jest.useFakeTimers()
    const { result } = renderHook(() => useVoice('好'))
    act(() => { result.current.startListening() })
    act(() => {
      mockRecognitionInstance.onresult?.({
        results: [Object.assign([{ transcript: '不' }], { length: 1 })],
      })
    })
    expect(result.current.state).toBe('fail')
    act(() => { jest.advanceTimersByTime(2000) })
    expect(result.current.state).toBe('idle')
    jest.useRealTimers()
  })

  it('startListening() resets to idle on recognition error', () => {
    const { result } = renderHook(() => useVoice('好'))
    act(() => { result.current.startListening() })
    act(() => { mockRecognitionInstance.onerror?.() })
    expect(result.current.state).toBe('idle')
  })

  it('startListening() resets to idle when recognition ends with no result', () => {
    const { result } = renderHook(() => useVoice('好'))
    act(() => { result.current.startListening() })
    act(() => { mockRecognitionInstance.onend?.() })
    expect(result.current.state).toBe('idle')
  })
})
