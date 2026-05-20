import { render, screen, fireEvent } from '@testing-library/react'
import ReviewPage from '../review/page'

jest.mock('@/lib/srs', () => ({
  getDueCharacters: jest.fn(() => ['好']),
  updateSRS: jest.fn(),
}))

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn() }),
}))

jest.mock('@/components/SpeakButton', () => ({
  __esModule: true,
  default: () => null,
}))

jest.mock('@/lib/hsk-vocabulary', () => ({
  hskWords: [],
  hskByLevel: {},
}))

beforeEach(() => {
  jest.spyOn(Math, 'random').mockReturnValue(0.9999)
})

afterEach(() => {
  jest.restoreAllMocks()
})

describe('ReviewPage', () => {
  it('shows the character on the card', async () => {
    render(<ReviewPage />)
    expect(await screen.findByText('好')).toBeInTheDocument()
  })

  it('shows pinyin on the card', async () => {
    render(<ReviewPage />)
    expect(await screen.findByText('hǎo')).toBeInTheDocument()
  })

  it('shows a Reveal button before the card is flipped', async () => {
    render(<ReviewPage />)
    expect(await screen.findByRole('button', { name: /Reveal/i })).toBeInTheDocument()
  })

  it('shows English after clicking Reveal', async () => {
    render(<ReviewPage />)
    fireEvent.click(await screen.findByRole('button', { name: /Reveal/i }))
    expect(screen.getByText('good')).toBeInTheDocument()
  })

  it('calls updateSRS with true when Got it is clicked', async () => {
    const { updateSRS } = jest.requireMock('@/lib/srs')
    render(<ReviewPage />)
    fireEvent.click(await screen.findByRole('button', { name: /Reveal/i }))
    fireEvent.click(screen.getByRole('button', { name: /Got it/i }))
    expect(updateSRS).toHaveBeenCalledWith('好', true)
  })

  it('calls updateSRS with false when Not yet is clicked', async () => {
    const { updateSRS } = jest.requireMock('@/lib/srs')
    render(<ReviewPage />)
    fireEvent.click(await screen.findByRole('button', { name: /Reveal/i }))
    fireEvent.click(screen.getByRole('button', { name: /Not yet/i }))
    expect(updateSRS).toHaveBeenCalledWith('好', false)
  })

  it('shows session complete screen after rating the last card', async () => {
    render(<ReviewPage />)
    fireEvent.click(await screen.findByRole('button', { name: /Reveal/i }))
    fireEvent.click(screen.getByRole('button', { name: /Got it/i }))
    expect(await screen.findByText(/Session complete/i)).toBeInTheDocument()
  })

  it('shows nothing due message when no characters are due', async () => {
    const { getDueCharacters } = jest.requireMock('@/lib/srs')
    getDueCharacters.mockReturnValueOnce([])
    render(<ReviewPage />)
    expect(await screen.findByText(/Nothing due today/i)).toBeInTheDocument()
  })
})
