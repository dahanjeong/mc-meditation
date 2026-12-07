"use client"

import { useState } from 'react'
import { BottomNav } from '@/components/BottomNav/BottomNav'

export default function MyAudioPage() {
  const [activeTab, setActiveTab] = useState<'list' | 'create'>('list')

  const myAudios = [
    { id: 1, title: '나의 아침 명상', duration: 600, created: '2024-01-15' },
    { id: 2, title: '수면 스토리', duration: 1800, created: '2024-01-10' },
    { id: 3, title: '호흡 가이드', duration: 300, created: '2024-01-05' },
  ]

  return (
    <div className="min-h-screen bg-stone-50 pb-20">
      <header className="bg-white px-4 pt-12 pb-6 shadow-sm">
        <div className="max-w-lg mx-auto">
          <h1 className="text-2xl font-bold text-stone-800">내 오디오</h1>
          <p className="text-stone-500 mt-1">나만의 명상 오디오 만들기</p>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4">
        {/* 탭 */}
        <div className="flex gap-2 mb-6">
          <button onClick={() => setActiveTab('list')} className={`flex-1 py-2 rounded-lg font-medium transition-colors ${activeTab === 'list' ? 'bg-primary-500 text-white' : 'bg-stone-100 text-stone-600'}`}>목록</button>
          <button onClick={() => setActiveTab('create')} className={`flex-1 py-2 rounded-lg font-medium transition-colors ${activeTab === 'create' ? 'bg-primary-500 text-white' : 'bg-stone-100 text-stone-600'}`}>생성</button>
        </div>

        {activeTab === 'list' && (
          <div className="space-y-3">
            {myAudios.map((audio) => (
              <div key={audio.id} className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center text-xl">🎵</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-stone-800">{audio.title}</h3>
                  <p className="text-xs text-stone-500">{Math.floor(audio.duration / 60)}분 • {audio.created}</p>
                </div>
                <button className="w-10 h-10 rounded-full bg-primary-500 text-white flex items-center justify-center">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'create' && (
          <div className="space-y-6">
            {/* 오디오 생성 방법 선택 */}
            <div className="grid grid-cols-2 gap-4">
              <button className="p-6 bg-white rounded-2xl shadow-sm text-center hover:shadow-md transition-shadow">
                <div className="text-3xl mb-2">🎤</div>
                <h3 className="font-semibold text-stone-800">녹음하기</h3>
                <p className="text-xs text-stone-500 mt-1">마이크로 녹음</p>
              </button>
              <button className="p-6 bg-white rounded-2xl shadow-sm text-center hover:shadow-md transition-shadow">
                <div className="text-3xl mb-2">📁</div>
                <h3 className="font-semibold text-stone-800">업로드</h3>
                <p className="text-xs text-stone-500 mt-1">파일 선택</p>
              </button>
            </div>

            {/* AI TTS */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-semibold text-stone-800 mb-4">AI 음성 합성</h3>
              <textarea placeholder="명상 가이드 텍스트를 입력하세요" className="w-full p-3 rounded-lg bg-stone-100 text-stone-800 placeholder-stone-400 resize-none h-32 mb-3" />
              <div className="flex gap-2">
                <select className="flex-1 p-2 rounded-lg bg-stone-100 text-stone-800">
                  <option>여성 자연스러운 목소리</option>
                  <option>남성 차분한 목소리</option>
                </select>
                <button className="px-6 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600">생성</button>
              </div>
            </div>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  )
}
