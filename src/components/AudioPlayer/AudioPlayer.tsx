"use client"

import { useEffect, useRef, useState } from "react"
import { useAudioStore } from "@/stores/audio.store"

interface AudioPlayerProps {
  audioUrl: string
  onTimeUpdate?: (time: number) => void
  onEnded?: () => void
}

export function AudioPlayer({ audioUrl, onTimeUpdate, onEnded }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const {
    isPlaying,
    volume,
    playbackRate,
    backgroundSound,
    bgVolume,
    setTimeElapsed,
    pause,
    reset,
  } = useAudioStore()
  const [hasError, setHasError] = useState(false)

  // 배경음 오디오
  const bgAudioRef = useRef<HTMLAudioElement | null>(null)
  const hasAudio = audioUrl && audioUrl !== '/audio/sample.mp3'

  // 오디오 에러 처리
  const handleError = () => {
    console.warn('오디오 로딩 실패:', audioUrl)
    setHasError(true)
  }

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate
      audioRef.current.volume = volume
    }
  }, [volume, playbackRate])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    let isCancelled = false

    const handlePlay = async () => {
      if (isCancelled || !audio) return
      try {
        await audio.play()
      } catch (error: any) {
        // 자동 재생 차단 또는 중단된 경우 에러 무시
        if (error.name !== 'AbortError' && error.name !== 'NotAllowedError') {
          console.error('오디오 재생 오류:', error)
        }
      }
    }

    if (isPlaying) {
      handlePlay()
    } else {
      audio.pause()
    }

    return () => {
      isCancelled = true
    }
  }, [isPlaying])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleTimeUpdate = () => {
      setTimeElapsed(Math.floor(audio.currentTime))
      onTimeUpdate?.(Math.floor(audio.currentTime))
    }

    const handleEnded = () => {
      onEnded?.()
      reset()
    }

    audio.addEventListener("timeupdate", handleTimeUpdate)
    audio.addEventListener("ended", handleEnded)

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate)
      audio.removeEventListener("ended", handleEnded)
    }
  }, [onTimeUpdate, onEnded, reset, setTimeElapsed])

  useEffect(() => {
    // 배경음 관리
    if (backgroundSound) {
      if (!bgAudioRef.current) {
        bgAudioRef.current = new Audio(`/sounds/${backgroundSound}.mp3`)
        bgAudioRef.current.loop = true
        bgAudioRef.current.volume = bgVolume
      } else {
        bgAudioRef.current.volume = bgVolume
      }

      if (isPlaying) {
        bgAudioRef.current.play().catch(() => {})
      } else {
        bgAudioRef.current.pause()
      }
    } else if (bgAudioRef.current) {
      bgAudioRef.current.pause()
    }

    return () => {
      bgAudioRef.current?.pause()
    }
  }, [backgroundSound, bgVolume, isPlaying])

  return (
    <>
      {!hasError && (
        <audio
          ref={audioRef}
          src={hasAudio ? audioUrl : undefined}
          preload="metadata"
          onError={handleError}
        />
      )}
      {hasError && (
        <div className="p-4 text-center text-stone-500">
          오디오 파일을 준비 중입니다.
        </div>
      )}
    </>
  )
}

export default AudioPlayer
