"use client"

import { useState } from 'react'
import { BottomNav } from '@/components/BottomNav/BottomNav'
import { useAudioStore } from '@/stores/audio.store'
import { AudioPlayer } from '@/components/AudioPlayer/AudioPlayer'

const sleepStories = [
  {
    id: 1,
    title: '바다의 파도',
    description: '잔잔한 파도 소리와 함께 깊은 수면으로',
    duration: 1800,
    category: '수면 스토리',
    image: '🌊',
  },
  {
    id: 2,
    title: '숲의 밤',
    description: '숲속 밤공기의 향기와 올빼미 소리',
    duration: 2400,
    category: '수면 스토리',
    image: '🌲',
  },
  {
    id: 3,
    title: '비 오는 밤',
    description: '창문에 내리는 빗소리에 푹 잠들기',
    duration: 3600,
    category: '수면 스토리',
    image: '🌧️',
  },
  {
    id: 4,
    title: '몸 스캔 명상',
    description: '부분별로 이완시키는 수면 가이드',
    duration: 1200,
    category: '수면 가이드',
    image: '🧘',
  },
  {
    id: 5,
    title: '호흡 수면법',
    description: '4-7-8 호흡법으로 잠들기',
    duration: 900,
    category: '수면 가이드',
    image: '💨',
  },
  {
    id: 6,
    title: '마음 정리하기',
    description: '하루의 생각들을 내려놓고 잠들기',
    duration: 600,
    category: '수면 가이드',
    image: '🌙',
  },
]

const sleepTimers = [
  { value: 900, label: '15분' },
  { value: 1800, label: '30분' },
  { value: 2700, label: '45분' },
  { value: 3600, label: '1시간' },
  { value: 0, label: '종료 없음' },
]

export default function SleepPage() {
  const { play, pause, toggle, isPlaying, volume, setVolume, backgroundSound, setBackgroundSound, timeElapsed, duration, setTimeElapsed } = useAudioStore()
  const [selectedDuration, setSelectedDuration] = useState(1800)
  const [selectedStory, setSelectedStory] = useState<typeof sleepStories[0] | null>(null)
  const [showBgSound, setShowBgSound] = useState(false)
  const [isRunning, setIsRunning] = useState(false)
  const [autoStopTime, setAutoStopTime] = useState(1800)
  const [showAutoStop, setShowAutoStop] = useState(false)

  const handlePlayStory = (story: typeof sleepStories[0]) => {
    setSelectedStory(story)
    play(story.id.toString(), story.duration)
    setIsRunning(true)
  }

  const handlePause = () => {
    pause()
    setIsRunning(false)
  }

  const handleResume = () => {
    if (selectedStory) {
      play(selectedStory.id.toString(), selectedStory.duration)
      setIsRunning(true)
    }
  }

  const handleStartTimer = () => {
    if (autoStopTime > 0) {
      play('sleep-timer', autoStopTime)
      setIsRunning(true)
    }
  }

  const handleStopTimer = () => {
    pause()
    setIsRunning(false)
    setTimeElapsed(0)
  }

  const progress = duration > 0 ? (timeElapsed / duration) * 100 : 0

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const remainingTime = autoStopTime > 0 ? Math.max(0, autoStopTime - timeElapsed) : 0

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-950 via-purple-950 to-slate-900 pb-20">
      <AudioPlayer audioUrl="/audio/sample.mp3" onTimeUpdate={setTimeElapsed} />

      <header className="px-4 pt-12 pb-6">
        <div className="max-w-lg mx-auto">
          <h1 className="text-2xl font-bold text-white">수면 가이드</h1>
          <p className="text-indigo-300 mt-1">깊은 잠을 위한 명상과 이야기</p>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4">
        {/* 현재 재생 중인 수면 스토리 */}
        {selectedStory && (
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 mb-6 border border-white/10">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-3xl">
                {selectedStory.image}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-white">{selectedStory.title}</h3>
                <p className="text-sm text-indigo-300">{selectedStory.description}</p>
              </div>
            </div>

            <div className="text-center mb-4">
              <div className="text-4xl font-light text-white tabular-nums mb-2">
                {formatTime(timeElapsed)}
                <span className="text-lg text-indigo-300 ml-2">
                  / {formatTime(selectedStory.duration)}
                </span>
              </div>

              <div className="w-full">
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4">
              <button
                onClick={toggle}
                className="w-16 h-16 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:opacity-90 transition-opacity flex items-center justify-center shadow-lg"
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
            </div>
          </div>
        )}
        {/* 자동 정지 타이머 */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">자동 정지 타이머</h3>
            <button onClick={() => setShowAutoStop(!showAutoStop)} className="text-indigo-300 text-sm font-medium">
              {showAutoStop ? '접기' : '펼치기'}
            </button>
          </div>

          {showAutoStop && (
            <>
              <div className="grid grid-cols-3 gap-3 mb-4">
                {sleepTimers.map((t) => (
                  <button
                    key={t.value}
                    onClick={() => setAutoStopTime(t.value)}
                    className={`py-3 rounded-xl text-center font-medium transition-colors ${
                      autoStopTime === t.value
                        ? 'bg-indigo-500 text-white'
                        : 'bg-white/10 text-indigo-200 hover:bg-white/20'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="text-center mb-4">
                <div className="text-3xl font-light text-white tabular-nums">
                  {autoStopTime > 0 ? formatTime(remainingTime) : '종료 없음'}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleStartTimer}
                  className="flex-1 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
                >
                  시작
                </button>
                {isRunning && (
                  <button
                    onClick={handleStopTimer}
                    className="flex-1 py-3 bg-white/10 text-white rounded-xl font-medium hover:bg-white/20 transition-colors"
                  >
                    중지
                  </button>
                )}
              </div>
            </>
          )}
        </div>

        {/* 수면 스토리 목록 */}
        <section className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">수면 스토리</h3>
          <div className="space-y-3">
            {sleepStories.filter(s => s.category === '수면 스토리').map((story) => (
              <button
                key={story.id}
                onClick={() => handlePlayStory(story)}
                className="w-full bg-white/10 backdrop-blur-lg rounded-2xl p-4 flex items-center gap-4 hover:bg-white/15 transition-colors border border-white/10 text-left"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500/50 to-purple-600/50 flex items-center justify-center text-2xl flex-shrink-0">
                  {story.image}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-white mb-1">{story.title}</h4>
                  <p className="text-sm text-indigo-300">{story.description}</p>
                  <span className="text-xs text-indigo-400">{Math.floor(story.duration / 60)}분</span>
                </div>
                <svg className="w-5 h-5 text-indigo-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            ))}
          </div>
        </section>

        {/* 수면 가이드 */}
        <section className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">수면 가이드</h3>
          <div className="space-y-3">
            {sleepStories.filter(s => s.category === '수면 가이드').map((story) => (
              <button
                key={story.id}
                onClick={() => handlePlayStory(story)}
                className="w-full bg-white/10 backdrop-blur-lg rounded-2xl p-4 flex items-center gap-4 hover:bg-white/15 transition-colors border border-white/10 text-left"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-teal-500/50 to-emerald-600/50 flex items-center justify-center text-2xl flex-shrink-0">
                  {story.image}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-white mb-1">{story.title}</h4>
                  <p className="text-sm text-teal-200">{story.description}</p>
                  <span className="text-xs text-teal-300">{Math.floor(story.duration / 60)}분</span>
                </div>
                <svg className="w-5 h-5 text-teal-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            ))}
          </div>
        </section>

        {/* 배경음 & 볼륨 */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">배경음 & 볼륨</h3>
            <button onClick={() => setShowBgSound(!showBgSound)} className="text-indigo-300 text-sm font-medium">
              {showBgSound ? '접기' : '펼치기'}
            </button>
          </div>

          {showBgSound && (
            <>
              <div className="mb-4">
                <label className="text-sm text-indigo-300 mb-2 block">배경음</label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { id: 'rain', name: '비', icon: '🌧️' },
                    { id: 'waves', name: '파도', icon: '🌊' },
                    { id: 'forest', name: '숲', icon: '🌲' },
                    { id: 'white-noise', name: '백색소음', icon: '📻' },
                  ].map((sound) => (
                    <button
                      key={sound.id}
                      onClick={() => setBackgroundSound(sound.id as any)}
                      className={`p-3 rounded-xl text-center transition-colors ${
                        backgroundSound === sound.id
                          ? 'bg-indigo-500 text-white'
                          : 'bg-white/10 text-indigo-200 hover:bg-white/20'
                      }`}
                    >
                      <div className="text-lg mb-1">{sound.icon}</div>
                      <div className="text-xs">{sound.name}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm text-indigo-300 mb-2 block">볼륨</label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="w-full accent-indigo-500"
                />
                <div className="flex justify-between text-xs text-indigo-400 mt-1">
                  <span>0%</span>
                  <span>{Math.round(volume * 100)}%</span>
                  <span>100%</span>
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      <BottomNav />
    </div>
  )
}

