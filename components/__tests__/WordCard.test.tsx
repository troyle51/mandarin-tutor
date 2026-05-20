import { render, screen, fireEvent } from '@testing-library/react'
import WordCard from '../WordCard'
import { useVoice } from '@/lib/useVoice'

jest.mock('@/lib/useVoice')
const mockUseVoice = useVoice as jest.MockedFunction<typeof useVoice>

const mockSpeak = jest.fn()
const mockStartListening = jest.fn()
const mockDownload = jest.fn()

const defaultVoice = {
  state: 'idle' as const,
  sttSupported: true,
  speak: mockSpeak,
  startListening: mockStartListening,
  download: mockDownload,
}

beforeEach(() => {
  mockSpeak.mockClear()
  mockStartListening.mockClear()
  mockDownload.mockClear()
  mockUseVoice.mockReturnValue(defaultVoice)
})

const word = { character: '好', pinyin: 'hǎo', english: 'good' }

describe('WordCard voice buttons', () => {
  it('renders all three voice buttons', () => {
    render(<WordCard word={word} index={0} />)
    expect(screen.getByTitle('Listen')).toBeInTheDocument()
    expect(screen.getByTitle('Check pronunciation')).toBeInTheDocument()
    expect(screen.getByTitle('Download audio')).toBeInTheDocument()
  })

  it('Listen button calls speak on click', () => {
    render(<WordCard word={word} index={0} />)
    fireEvent.click(screen.getByTitle('Listen'))
    expect(mockSpeak).toHaveBeenCalledTimes(1)
  })

  it('Check button calls startListening on click', () => {
    render(<WordCard word={word} index={0} />)
    fireEvent.click(screen.getByTitle('Check pronunciation'))
    expect(mockStartListening).toHaveBeenCalledTimes(1)
  })

  it('Download button calls download on click', () => {
    render(<WordCard word={word} index={0} />)
    fireEvent.click(screen.getByTitle('Download audio'))
    expect(mockDownload).toHaveBeenCalledTimes(1)
  })

  it('Check button is disabled when sttSupported is false', () => {
    mockUseVoice.mockReturnValue({ ...defaultVoice, sttSupported: false })
    render(<WordCard word={word} index={0} />)
    expect(screen.getByTitle('Check pronunciation')).toBeDisabled()
  })

  it('Listen button has animate-pulse class while playing', () => {
    mockUseVoice.mockReturnValue({ ...defaultVoice, state: 'playing' })
    render(<WordCard word={word} index={0} />)
    expect(screen.getByTitle('Listen')).toHaveClass('animate-pulse')
  })

  it('Check button shows ✓ in pass state', () => {
    mockUseVoice.mockReturnValue({ ...defaultVoice, state: 'pass' })
    render(<WordCard word={word} index={0} />)
    expect(screen.getByTitle('Check pronunciation')).toHaveTextContent('✓')
  })

  it('Check button shows ✗ in fail state', () => {
    mockUseVoice.mockReturnValue({ ...defaultVoice, state: 'fail' })
    render(<WordCard word={word} index={0} />)
    expect(screen.getByTitle('Check pronunciation')).toHaveTextContent('✗')
  })

  it('Download button shows ⏳ while downloading', () => {
    mockUseVoice.mockReturnValue({ ...defaultVoice, state: 'downloading' })
    render(<WordCard word={word} index={0} />)
    expect(screen.getByTitle('Download audio')).toHaveTextContent('⏳')
  })
})
