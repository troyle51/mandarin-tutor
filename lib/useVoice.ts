'use client'
import { useState, useEffect, useCallback } from 'react'

export type VoiceState = 'idle' | 'playing' | 'listening' | 'pass' | 'fail' | 'downloading'

export interface UseVoiceReturn {
  state: VoiceState
  sttSupported: boolean
  speak: () => void
  startListening: () => void
  download: () => void
}

export function useVoice(character: string): UseVoiceReturn {
  const [state, setState] = useState<VoiceState>('idle')
  const [sttSupported, setSttSupported] = useState(false)

  useEffect(() => {
    setSttSupported(
      typeof window !== 'undefined' &&
        ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)
    )
  }, [])

  const speak = useCallback(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(character)
    utterance.lang = 'zh-CN'
    utterance.rate = 0.8
    utterance.onend = () => setState('idle')
    utterance.onerror = () => setState('idle')
    setState('playing')
    window.speechSynthesis.speak(utterance)
  }, [character])

  const startListening = useCallback(() => {
    if (!sttSupported) return
    const SR =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    const recognition = new SR()
    recognition.lang = 'zh-CN'
    recognition.interimResults = false
    recognition.maxAlternatives = 3

    let gotResult = false

    recognition.onresult = (event: any) => {
      gotResult = true
      const alternatives: string[] = Array.from(
        { length: event.results[0].length },
        (_: unknown, i: number) => event.results[0][i].transcript
      )
      const passed = alternatives.some((t) => t.includes(character))
      setState(passed ? 'pass' : 'fail')
      setTimeout(() => setState('idle'), 2000)
    }

    recognition.onerror = () => setState('idle')

    recognition.onend = () => {
      if (!gotResult) setState('idle')
    }

    setState('listening')
    try {
      recognition.start()
    } catch {
      setState('idle')
    }
  }, [character, sttSupported])

  const download = useCallback(async () => {
    setState('downloading')
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(character)}&tl=zh-CN&client=tw-ob`
    try {
      const response = await fetch(url)
      if (!response.ok) throw new Error('fetch failed')
      const blob = await response.blob()
      const objectUrl = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = objectUrl
      a.download = `${character}.mp3`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(objectUrl)
    } catch {
      window.open(url)
    } finally {
      setState('idle')
    }
  }, [character])

  return { state, sttSupported, speak, startListening, download }
}
