"use client"

import { useState, useEffect } from 'react'
import { BottomNav } from '@/components/BottomNav/BottomNav'
import { useAudioStore } from '@/stores/audio.store'
import { AudioPlayer } from '@/components/AudioPlayer/AudioPlayer'

export default function BreathPage() {
  const { play, pause, toggle, isPlaying, timeElapsed, duration, setTimeElapsed } = useAudioStore()
  const [selectedDuration, setSelectedDuration] = useState(300)
  const [isRunning, setIsRunning] = useState(false)
  const [breathPhase, setBreathPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale')
  const [breathCount, setBreathCount] = useState(0)

  const durations = [
    { value: 300, label: '5분' },
    { value: 600, label: '10분' },
    { value: 900, label: '15분' },
  ]

  const handleStart = () => {
    play('breath', selectedDuration)
    setIsRunning(true)
  }

  useEffect(() => {
    if (!isRunning) return
    const breathCycle = async () => {
      setBreathPhase('inhale')
      await new Promise((r) => setTimeout(r, 4000))
      if (!isRunning) return
      setBreathPhase('hold')
      await new Promise((r) => setTimeout(r, 4000))
      if (!isRunning) return
      setBreathPhase('exhale')
      await new Promise((r) => setTimeout(r, 4000))
      if (!isRunning) return
      setBreathCount((c) => c + 1)
    }
    const interval = setInterval(breathCycle, 12000)
    return () => clearInterval(interval)
  }, [isRunning])

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-primary-100 pb-20">
      <AudioPlayer audioUrl="/audio/sample.mp3" onTimeUpdate={setTimeElapsed} />

      <header className="px-4 pt-12 pb-6">
        <div className="max-w-lg mx-auto">
          <h1 className="text-2xl font-bold text-stone-800">호흡 명상</h1>
          <p className="text-stone-500 mt-1">4-4-4 호흡법으로 마음챙김</p>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4">
        <div className="bg-white rounded-3xl p-8 shadow-sm text-center mb-6">
          <div className="relative w-48 h-48 mx-auto mb-6">
            <div className={`absolute inset-0 rounded-full bg-primary-200 transition-all duration-[4000ms] ${breathPhase === 'inhale' ? 'scale-110' : breathPhase === 'hold' ? 'scale-110' : 'scale-90'}`} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold text-stone-800">{breathPhase === 'inhale' ? '들이쉬기' : breathPhase === 'hold' ? '멈춤' : '내쉬기'}</div>
                <div className="text-sm text-stone-500 mt-1">4초</div>
              </div>
            </div>
          </div>

          <div className="text-4xl font-light text-stone-800 tabular-nums mb-2">
            {Math.floor(timeElapsed / 60)}:{(timeElapsed % 60).toString().padStart(2, '0')}
          </div>
          <p className="text-stone-500">호흡 {breathCount}회</p>

          <div className="flex items-center justify-center gap-4 mt-6">
            {!isRunning ? (
              <button onClick={handleStart} className="px-8 py-3 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600">시작</button>
            ) : (
              <button onClick={pause} className="px-8 py-3 bg-stone-200 text-stone-700 rounded-xl font-medium hover:bg-stone-300">일시정지</button>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h3 className="font-semibold text-stone-800 mb-4">시간 선택</h3>
          <div className="grid grid-cols-3 gap-3">
            {durations.map((d) => (
              <button key={d.value} onClick={() => setSelectedDuration(d.value)} className={`py-3 rounded-xl text-center font-medium transition-colors ${selectedDuration === d.value ? 'bg-primary-500 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}>
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="font-semibold text-stone-800 mb-4">4-4-4 호흡법</h3>
          <div className="space-y-3">
            {[{ step: 1, title: '들이마시기', desc: '4초 동안 코로 깊게 들이마십니다' }, { step: 2, title: '멈춤', desc: '4초 동안 숨을 멈춥니다' }, { step: 3, title: '내쉬기', desc: '4초 동안 입으로 천천히 내쉽니다' }].map((item) => (
              <div key={item.step} className="flex items-center gap-3 p-3 rounded-lg bg-primary-50">
                <div className="w-8 h-8 rounded-full bg-primary-500 text-white flex items-center justify-center font-bold">{item.step}</div>
                <div><p className="font-medium text-stone-800">{item.title}</p><p className="text-sm text-stone-500">{item.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  )
}
