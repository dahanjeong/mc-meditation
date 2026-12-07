"use client"

import { useState } from 'react'
import { BottomNav } from '@/components/BottomNav/BottomNav'
import { Timer } from '@/components/Timer/Timer'
import { useAudioStore } from '@/stores/audio.store'

const sleepStories = [
  { id: 1, title: '바다 이야기', duration: 1800, image: '🌊' },
  { id: 2, title: '숲속 산책', duration: 1200, image: '🌲' },
  { id: 3, title: '별이 빛나는 밤', duration: 1500, image: '⭐' },
  { id: 4, title: '산속 온천', duration: 900, image: '♨️' },
  { id: 5, title: '구름 위 휴식', duration: 1200, image: '☁️' },
]

export default function SleepPage() {
  const { play, pause, toggle, isPlaying, volume, setVolume, backgroundSound, setBackgroundSound, timeElapsed, duration, setTimeElapsed, setDuration } = useAudioStore()
  const [selectedStory, setSelectedStory] = useState<typeof sleepStories[0] | null>(null)
  const [showFadeOut, setShowFadeOut] = useState(true)
  const [fadeOutTime, setFadeOutTime] = useState(30)

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white pb-20">
      <header className="px-4 pt-12 pb-6">
        <div className="max-w-lg mx-auto">
          <h1 className="text-2xl font-bold">수면 가이드</h1>
          <p className="text-slate-300 mt-1">편안한 수면을 위한 스토리</p>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-8">
        {/* 수면 모드 타이머 */}
        {selectedStory && (
          <div className="bg-slate-800/50 backdrop-blur rounded-3xl p-8 shadow-xl mb-8 text-center">
            <Timer
              timeElapsed={timeElapsed}
              duration={duration}
              isPlaying={isPlaying}
              onToggle={toggle}
              variant="dark"
            />
          </div>
        )}

        {/* 스토리 목록 */}
        {!selectedStory && (
          <div className="space-y-4">
            {sleepStories.map((story) => (
              <button
                key={story.id}
                onClick={() => {
                  setSelectedStory(story)
                  setDuration(story.duration)
                }}
                className="w-full bg-slate-800/50 backdrop-blur rounded-2xl p-5 shadow-sm hover:bg-slate-700/50 transition-colors text-left"
              >
                <div className="flex gap-4">
                  <div className="w-16 h-16 rounded-xl bg-slate-700 flex items-center justify-center text-3xl flex-shrink-0">
                    {story.image}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{story.title}</h3>
                    <p className="text-sm text-slate-400">
                      {Math.floor(story.duration / 60)}분
                    </p>
                  </div>
                  <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            ))}
          </div>
        )}


        {/* 설정 */}
        {selectedStory && (
          <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 shadow-sm mb-6">
            <h3 className="font-semibold mb-4">설정</h3>

            {/* 페이드 아웃 */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm text-slate-300">자동 정지</label>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" checked={showFadeOut} onChange={() => setShowFadeOut(!showFadeOut)} />
                  <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
                </label>
              </div>
              {showFadeOut && (
                <div className="mt-2">
                  <label className="text-xs text-slate-400 mb-1 block">정지 시간</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[15, 30, 45, 60].map((time) => (
                      <button
                        key={time}
                        onClick={() => setFadeOutTime(time)}
                        className={`py-2 rounded-lg text-sm font-medium transition-colors ${
                          fadeOutTime === time
                            ? 'bg-primary-500 text-white'
                            : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                        }`}
                      >
                        {time}분
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 볼륨 */}
            <div>
              <label className="text-sm text-slate-300 mb-2 block">볼륨</label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
          </div>
        )}

        {/* 돌아가기 */}
        {selectedStory && (
          <button
            onClick={() => setSelectedStory(null)}
            className="w-full py-4 rounded-xl bg-slate-700 text-white font-medium hover:bg-slate-600 transition-colors"
          >
            ← 목록으로 돌아가기
          </button>
        )}
      </main>

      <BottomNav />
    </div>
  )
}
