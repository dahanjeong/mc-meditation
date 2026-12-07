"use client"

import { useAudioStore } from "@/stores/audio.store"

interface TimerProps {
  showProgress?: boolean
  showControls?: boolean
  time?: number
  duration?: number
  progress?: number
  isPlaying?: boolean
  onToggle?: () => void
}

export function Timer({ showProgress = true, showControls = true, time: customTime, duration: customDuration, progress: customProgress, isPlaying: customIsPlaying, onToggle: customOnToggle }: TimerProps) {
  const { timeElapsed, duration: storeDuration, toggle: storeToggle } = useAudioStore()
  
  const time = customTime ?? timeElapsed
  const duration = customDuration ?? storeDuration
  const progress = customProgress ?? (duration > 0 ? (time / duration) * 100 : 0)
  const isPlaying = customIsPlaying ?? useAudioStore.getState().isPlaying
  const onToggle = customOnToggle ?? storeToggle

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60

    if (hrs > 0) {
      return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
    }
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {/* 시간 표시 */}
      <div className="text-5xl font-light text-gray-800 tabular-nums">
        {formatTime(time)}
        {showProgress && duration > 0 && (
          <span className="text-lg text-gray-400 ml-2">
            / {formatTime(duration)}
          </span>
        )}
      </div>

      {/* 진행 바 */}
      {showProgress && duration > 0 && (
        <div className="w-full max-w-md">
          <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary-500 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* 재생/일시정지 버튼 */}
      {showControls && (
        <button
          onClick={onToggle}
          className="w-16 h-16 flex items-center justify-center rounded-full bg-primary-500 text-white hover:bg-primary-600 transition-colors"
          aria-label={isPlaying ? "일시정지" : "재생"}
        >
          {isPlaying ? (
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
            </svg>
          ) : (
            <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
      )}
    </div>
  )
}

export default Timer
