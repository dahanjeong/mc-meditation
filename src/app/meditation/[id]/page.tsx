"use client"

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { BottomNav } from '@/components/BottomNav/BottomNav'
import { useAudioStore } from '@/stores/audio.store'
import { AudioPlayer } from '@/components/AudioPlayer/AudioPlayer'

export default function MeditationPlayer({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = React.use(params)
  const router = useRouter()
  const { play, pause, toggle, isPlaying, volume, setVolume, playbackRate, setPlaybackRate, backgroundSound, setBackgroundSound, timeElapsed, duration, setTimeElapsed } = useAudioStore()
  const [showControls, setShowControls] = useState(false)
  const [showBgSound, setShowBgSound] = useState(false)

  const meditation = {
    id: parseInt(resolvedParams.id),
    title: '아침 명상',
    description: '새로운 하루를 시작하는 마음챙김 명상',
    duration: 600,
    audioUrl: '/audio/sample.mp3',
  }

  useEffect(() => {
    play(meditation.id.toString(), meditation.duration)
    return () => {
      pause()
    }
  }, [meditation.id, meditation.duration, play, pause])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const progress = duration > 0 ? (timeElapsed / duration) * 100 : 0

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-100 to-stone-200 pb-20">
      <AudioPlayer
        audioUrl={meditation.audioUrl}
        onTimeUpdate={setTimeElapsed}
      />

      <header className="px-4 pt-12 pb-4">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="p-2 rounded-full bg-white/80 hover:bg-white transition-colors"
          >
            <svg className="w-6 h-6 text-stone-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-lg font-semibold text-stone-800">{meditation.title}</h1>
          <button
            onClick={() => setShowControls(!showControls)}
            className="p-2 rounded-full bg-white/80 hover:bg-white transition-colors"
          >
            <svg className="w-6 h-6 text-stone-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
            </svg>
          </button>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <div className="w-32 h-32 mx-auto rounded-full bg-white shadow-lg flex items-center justify-center text-6xl mb-6">
            🌅
          </div>
          <h2 className="text-2xl font-bold text-stone-800 mb-2">{meditation.title}</h2>
          <p className="text-stone-500">{meditation.description}</p>
        </div>

        <div className="text-center mb-8">
          <div className="text-5xl font-light text-stone-800 tabular-nums mb-2">
            {formatTime(timeElapsed)}
            <span className="text-lg text-stone-400 ml-2">
              / {formatTime(duration)}
            </span>
          </div>

          <div className="w-full max-w-xs mx-auto">
            <div className="h-1.5 bg-stone-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary-500 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>


        <div className="flex items-center justify-center gap-8 mb-8">
          <button className="p-3 text-stone-400 hover:text-stone-600 transition-colors">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11 18V6l-8.5 6 8.5 6zm.5-6l8.5 6V6l-8.5 6z" />
            </svg>
          </button>

          <button
            onClick={toggle}
            className="w-20 h-20 rounded-full bg-primary-500 text-white hover:bg-primary-600 transition-colors shadow-lg flex items-center justify-center"
          >
            {isPlaying ? (
              <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
              </svg>
            ) : (
              <svg className="w-10 h-10 ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          <button className="p-3 text-stone-400 hover:text-stone-600 transition-colors">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13 6v12l8.5-6L13 6zM13 6V6L4.5 12L13 18z" />
            </svg>
          </button>
        </div>

        {showControls && (
          <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
            <h3 className="font-semibold text-stone-800 mb-4">설정</h3>

            <div className="mb-6">
              <label className="text-sm text-stone-500 mb-2 block">볼륨</label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-stone-400 mt-1">
                <span>0%</span>
                <span>{Math.round(volume * 100)}%</span>
                <span>100%</span>
              </div>
            </div>

            <div className="mb-6">
              <label className="text-sm text-stone-500 mb-2 block">재생 속도</label>
              <div className="flex gap-2">
                {[0.5, 0.75, 1, 1.25, 1.5, 2].map((rate) => (
                  <button
                    key={rate}
                    onClick={() => setPlaybackRate(rate)}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                      playbackRate === rate
                        ? 'bg-primary-500 text-white'
                        : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                    }`}
                  >
                    {rate}x
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm text-stone-500 mb-2 block">배경음</label>
              <button
                onClick={() => setShowBgSound(!showBgSound)}
                className="w-full py-3 rounded-lg bg-stone-100 text-stone-600 font-medium hover:bg-stone-200 transition-colors"
              >
                {backgroundSound ? `${backgroundSound} 변경` : '배경음 설정'}
              </button>
            </div>
          </div>
        )}

        {showBgSound && (
          <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
            <h3 className="font-semibold text-stone-800 mb-4">배경음 선택</h3>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'rain', name: '비', icon: '🌧️' },
                { id: 'waves', name: '파도', icon: '🌊' },
                { id: 'forest', name: '숲', icon: '🌲' },
                { id: 'white-noise', name: '백색소음', icon: '📻' },
              ].map((sound) => (
                <button
                  key={sound.id}
                  onClick={() => setBackgroundSound(sound.id as any)}
                  className={`p-4 rounded-xl text-center transition-colors ${
                    backgroundSound === sound.id
                      ? 'bg-primary-500 text-white'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  <div className="text-2xl mb-1">{sound.icon}</div>
                  <div className="text-xs">{sound.name}</div>
                </button>
              ))}
            </div>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  )
}
