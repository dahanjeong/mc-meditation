"use client"

import { useState } from 'react'
import { BottomNav } from '@/components/BottomNav/BottomNav'
import { Timer } from '@/components/Timer/Timer'
import { useAudioStore } from '@/stores/audio.store'

const presets = [
  { id: 1, name: '5분', minutes: 5 },
  { id: 2, name: '10분', minutes: 10 },
  { id: 3, name: '15분', minutes: 15 },
  { id: 4, name: '20분', minutes: 20 },
  { id: 5, name: '30분', minutes: 30 },
  { id: 6, name: '맞춤', minutes: 0 },
]

export default function FreeMeditationPage() {
  const { play, pause, toggle, isPlaying, volume, setVolume, backgroundSound, setBackgroundSound, bgVolume, setBgVolume, timeElapsed, duration, setTimeElapsed, setDuration } = useAudioStore()
  const [selectedPreset, setSelectedPreset] = useState(2)
  const [showBgSound, setShowBgSound] = useState(false)
  const [customMinutes, setCustomMinutes] = useState(10)

  const preset = presets.find(p => p.id === selectedPreset)

  const handlePresetSelect = (p: typeof presets[0]) => {
    setSelectedPreset(p.id)
    if (p.minutes > 0) {
      setDuration(p.minutes * 60)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-100 to-stone-200 pb-20">
      <header className="px-4 pt-12 pb-6 bg-white shadow-sm">
        <div className="max-w-lg mx-auto">
          <h1 className="text-2xl font-bold text-stone-800">자유 명상</h1>
          <p className="text-stone-500 mt-1">나만의 방식으로 명상하기</p>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-8">
        {/* 타이머 */}
        <div className="bg-white rounded-3xl p-8 shadow-sm mb-8 text-center">
          <Timer
            timeElapsed={timeElapsed}
            duration={duration}
            isPlaying={isPlaying}
            onToggle={toggle}
          />
        </div>


        {/* 프리셋 선택 */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h3 className="font-semibold text-stone-800 mb-4">시간 설정</h3>
          <div className="grid grid-cols-3 gap-3">
            {presets.map((p) => (
              <button
                key={p.id}
                onClick={() => handlePresetSelect(p)}
                className={`py-3 rounded-xl text-sm font-medium transition-colors ${
                  selectedPreset === p.id
                    ? 'bg-primary-500 text-white'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>

          {selectedPreset === 6 && (
            <div className="mt-4">
              <label className="text-sm text-stone-500 mb-2 block">분</label>
              <input
                type="number"
                min="1"
                max="120"
                value={customMinutes}
                onChange={(e) => {
                  setCustomMinutes(parseInt(e.target.value) || 0)
                  setDuration((parseInt(e.target.value) || 0) * 60)
                }}
                className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none"
              />
            </div>
          )}
        </div>
        {/* 설정 */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h3 className="font-semibold text-stone-800 mb-4">설정</h3>

          {/* 볼륨 */}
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

          {/* 배경음 */}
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
        {/* 배경음 선택 */}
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



        {/* 알림 설정 */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h3 className="font-semibold text-stone-800 mb-4">알림</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-stone-800">시작 알림</p>
                <p className="text-sm text-stone-500">명상 시작 시 알림</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-stone-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
              </label>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-stone-800">종료 알림</p>
                <p className="text-sm text-stone-500">명상 종료 시 알림</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-stone-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
              </label>
            </div>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  )
}
