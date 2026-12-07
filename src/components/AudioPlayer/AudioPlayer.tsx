"use client"

import { useEffect, useRef } from "react"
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

  // 배경음 오디오
  const bgAudioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate
      audioRef.current.volume = volume
    }
  }, [volume, playbackRate])

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(console.error)
      } else {
        audioRef.current.pause()
      }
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
      <audio ref={audioRef} src={audioUrl} preload="metadata" />
    </>
  )
}

export default AudioPlayer
