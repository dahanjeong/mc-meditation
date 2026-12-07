"use client"

import { useState } from 'react'
import { BottomNav } from '@/components/BottomNav/BottomNav'
import { Timer } from '@/components/Timer/Timer'
import { useAudioStore } from '@/stores/audio.store'
import { AudioPlayer } from '@/components/AudioPlayer/AudioPlayer'

export default function SleepPage() {
  const { play, pause, toggle, isPlaying, volume, setVolume, backgroundSound, setBackgroundSound, timeElapsed, duration, setTimeElapsed } = useAudioStore()
  const [selectedDuration, setSelectedDuration] = useState(1800)
  const [showBgSound, setShowBgSound] = useState(false)
  const [isRunning, setIsRunning] = useState(false)

  const durations = [
    { value: 1800, label: '30분' },
    { value: 3600, label: '1시간' },
    { value: 5400, label: '1.5시간' },
    { value: 7200, label: '2시간' },
  ]

  const handleStart = () => {
    play('sleep', selectedDuration)
    setIsRunning(true)
  }

  const handlePause = () => {
    pause()
    setIsRunning(false)
  }

  const handleResume = () => {
    play('sleep', selectedDuration)
    setIsRunning(true)
  }

  const progress = duration > 0 ? (timeElapsed / duration) * 100 : 0

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 pb-20">
      <AudioPlayer audioUrl="/audio/sample.mp3" onTimeUpdate={setTimeElapsed} />

      <header className="px-4 pt-12 pb-6">
        <div className="max-w-lg mx-auto">
          <h1 className="text-2xl font-bold text-white">수면 가이드</h1>
          <p className="text-slate-400 mt-1">깊은 수면을 위한 명상</p>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4">
        <div className="bg-slate-800 rounded-3xl p-8 shadow-sm text-center mb-6">
          <Timer time={timeElapsed} duration={duration} progress={progress} isPlaying={isPlaying} onToggle={toggle} />
          <div className="flex items-center justify-center gap-4 mt-6">
            {!isRunning ? (
              <button onClick={handleStart} className="px-8 py-3 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600">시작</button>
            ) : isPlaying ? (
              <button onClick={handlePause} className="px-8 py-3 bg-slate-700 text-slate-300 rounded-xl font-medium hover:bg-slate-600">일시정지</button>
            ) : (
              <>
                <button onClick={handleResume} className="px-6 py-3 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600">재개</button>
                <button onClick={() => { pause(); setTimeElapsed(0); setIsRunning(false) }} className="px-6 py-3 bg-slate-700 text-slate-300 rounded-xl font-medium hover:bg-slate-600">초기화</button>
              </>
            )}
          </div>
        </div>

        <div className="bg-slate-800 rounded-2xl p-6 shadow-sm mb-6">
          <h3 className="font-semibold text-white mb-4">시간 선택</h3>
          <div className="grid grid-cols-2 gap-3">
            {durations.map((d) => (
              <button key={d.value} onClick={() => setSelectedDuration(d.value)} className={`py-3 rounded-xl text-center font-medium transition-colors ${selectedDuration === d.value ? 'bg-primary-500 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-slate-800 rounded-2xl p-6 shadow-sm mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">배경음</h3>
            <button onClick={() => setShowBgSound(!showBgSound)} className="text-primary-400 text-sm font-medium">{showBgSound ? '접기' : '펼치기'}</button>
          </div>
          {showBgSound && (
            <div className="grid grid-cols-4 gap-3">
              {[{ id: 'rain', name: '비', icon: '🌧️' }, { id: 'waves', name: '파도', icon: '🌊' }, { id: 'forest', name: '숲', icon: '🌲' }, { id: 'white-noise', name: '백색소음', icon: '📻' }].map((sound) => (
                <button key={sound.id} onClick={() => setBackgroundSound(sound.id as any)} className={`p-3 rounded-xl text-center transition-colors ${backgroundSound === sound.id ? 'bg-primary-500 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>
                  <div className="text-xl mb-1">{sound.icon}</div>
                  <div className="text-xs">{sound.name}</div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="bg-slate-800 rounded-2xl p-6 shadow-sm mb-6">
          <h3 className="font-semibold text-white mb-4">볼륨</h3>
          <input type="range" min="0" max="1" step="0.1" value={volume} onChange={(e) => setVolume(parseFloat(e.target.value))} className="w-full" />
          <div className="flex justify-between text-xs text-slate-400 mt-1"><span>0%</span><span>{Math.round(volume * 100)}%</span><span>100%</span></div>
        </div>

        <div className="bg-slate-800 rounded-2xl p-6 shadow-sm">
          <h3 className="font-semibold text-white mb-4">수면 가이드</h3>
          <div className="space-y-3">
            {[{ id: 1, title: '바디스캔 명상', desc: '신체 이완', duration: 900 }, { id: 2, title: '호흡 명상', desc: '깊은 호흡', duration: 600 }, { id: 3, title: '수면 스토리', desc: '이야기 듣기', duration: 1800 }].map((item) => (
              <button key={item.id} className="w-full flex items-center gap-4 p-3 rounded-xl bg-slate-700 hover:bg-slate-600 text-left">
                <div className="w-12 h-12 rounded-lg bg-primary-500/20 flex items-center justify-center text-xl">🌙</div>
                <div className="flex-1">
                  <h4 className="font-medium text-white">{item.title}</h4>
                  <p className="text-xs text-slate-400">{item.desc} • {Math.floor(item.duration / 60)}분</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  )
}
