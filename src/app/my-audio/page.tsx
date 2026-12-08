"use client"

import { useState } from 'react'
import { BottomNav } from '@/components/BottomNav/BottomNav'

const myAudios = [
  {
    id: 1,
    title: '아침 명상 가이드',
    description: '내가 직접 녹음한 아침 명상',
    duration: 600,
    createdAt: '2024-01-15',
    type: 'recorded',
    cover: '🎙️',
  },
  {
    id: 2,
    title: '수면 스토리',
    description: 'AI가 생성한 수면 가이드',
    duration: 1800,
    createdAt: '2024-01-14',
    type: 'ai',
    cover: '🤖',
  },
]

export default function MyAudioPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'recorded' | 'ai'>('all')

  const filteredAudios = activeTab === 'all'
    ? myAudios
    : myAudios.filter((audio) => audio.type === activeTab)

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 to-stone-100 pb-20">
      <header className="px-4 pt-12 pb-6">
        <div className="max-w-lg mx-auto">
          <h1 className="text-2xl font-bold text-stone-800">내 오디오</h1>
          <p className="text-stone-500 mt-1">나의 오디오 가이드 관리</p>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4">
        <div className="flex gap-2 mb-6">
          {([
            { id: 'all', label: '전체' },
            { id: 'recorded', label: '녹음' },
            { id: 'ai', label: 'AI 생성' },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-primary-500 text-white shadow-md'
                  : 'bg-white text-stone-600 hover:bg-stone-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {filteredAudios.length > 0 ? (
          <div className="space-y-4">
            {filteredAudios.map((audio) => (
              <div key={audio.id} className="bg-white rounded-2xl p-5 shadow-sm">
                <div className="flex gap-4">
                  <div className="w-16 h-16 rounded-xl bg-primary-100 flex items-center justify-center text-3xl flex-shrink-0">
                    {audio.cover}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-stone-800 mb-1">{audio.title}</h3>
                    <p className="text-sm text-stone-500 mb-2">{audio.description}</p>
                    <div className="flex items-center gap-3 text-xs text-stone-400">
                      <span>{audio.duration}s</span>
                      <span>•</span>
                      <span>{audio.createdAt}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🎵</div>
            <p className="text-stone-500">아직 오디오가 없습니다</p>
            <p className="text-stone-400 text-sm mt-1">새로운 오디오를 생성해보세요</p>
          </div>
        )}

        <div className="fixed bottom-24 left-4 right-4 max-w-lg mx-auto">
          <button className="w-full py-4 bg-primary-500 text-white rounded-2xl font-semibold hover:bg-primary-600 transition-colors shadow-lg flex items-center justify-center gap-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            새 오디오 생성
          </button>
        </div>
      </main>

      <BottomNav />
    </div>
  )
}

