'use client'
import { useState, useEffect, useCallback } from 'react'

export type VoiceState = 'idle' | 'playing' | 'listening' | 'pass' | 'fail' | 'denied'

export type MicPermission = 'unknown' | 'prompt' | 'granted' | 'denied'

export interface UseVoiceReturn {
  state: VoiceState
  sttSupported: boolean
  micPermission: MicPermission
  speak: () => void
  startListening: () => void
  requestMicPermission: () => Promise<void>
}

export function useVoice(character: string): UseVoiceReturn {
  const [state, setState] = useState<VoiceState>('idle')
  const [sttSupported, setSttSupported] = useState(false)
  const [micPermission, setMicPermission] = useState<MicPermission>('unknown')

  useEffect(() => {
    const supported =
      typeof window !== 'undefined' &&
      ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)
    setSttSupported(supported)

    if (!supported || !navigator.permissions) return
    navigator.permissions
      .query({ name: 'microphone' as PermissionName })
      .then((status) => {
        setMicPermission(status.state as MicPermission)
        status.onchange = () => setMicPermission(status.state as MicPermission)
      })
      .catch(() => {})
  }, [])

  const speak = useCallback(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return

    const doSpeak = () => {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(character)
      utterance.lang = 'zh-CN'
      utterance.rate = 0.8
      utterance.onend = () => setState('idle')
      utterance.onerror = () => setState('idle')
      window.speechSynthesis.speak(utterance)
    }

    setState('playing')
    if (window.speechSynthesis.getVoices().length > 0) {
      doSpeak()
    } else {
      window.speechSynthesis.addEventListener('voiceschanged', doSpeak, { once: true })
    }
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

    recognition.onerror = (event: any) => {
      const denied = event.error === 'not-allowed' || event.error === 'service-not-allowed'
      if (denied) setMicPermission('denied')
      setState(denied ? 'denied' : 'fail')
      if (!denied) setTimeout(() => setState('idle'), 2500)
    }

    recognition.onend = () => {
      if (!gotResult) {
        setState('fail')
        setTimeout(() => setState('idle'), 2000)
      }
    }

    setState('listening')
    try {
      recognition.start()
    } catch {
      setState('idle')
    }
  }, [character, sttSupported])

  const requestMicPermission = useCallback(async () => {
    if (!navigator.mediaDevices?.getUserMedia) return
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      stream.getTracks().forEach(t => t.stop())
      setMicPermission('granted')
    } catch {
      setMicPermission('denied')
    }
  }, [])

  return { state, sttSupported, micPermission, speak, startListening, requestMicPermission }
}
