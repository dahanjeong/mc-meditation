"use client"

import { BottomNav } from '@/components/BottomNav/BottomNav'
import Link from 'next/link'

const meditations = [
  {
    id: 1,
    title: '아침 명상',
    description: '새로운 하루를 시작하는 마음챙김',
    duration: 600,
    category: '가이드 명상',
    image: '🌅',
  },
  {
    id: 2,
    title: '스트레스 해소',
    description: '일상의 스트레스를 날려버리기',
    duration: 900,
    category: '가이드 명상',
    image: '🍃',
  },
  {
    id: 3,
    title: '집중력 향상',
    description: '집중력을 높이는 명상',
    duration: 1200,
    category: '가이드 명상',
    image: '🎯',
  },
  {
    id: 4,
    title: '감정 조절',
    description: '감정을 이해하고 수용하기',
    duration: 900,
    category: '가이드 명상',
    image: '🌊',
  },
  {
    id: 5,
    title: '자기 사랑',
    description: '나를 사랑하는 마음기르기',
    duration: 600,
    category: '가이드 명상',
    image: '💚',
  },
  {
    id: 6,
    title: '밤 명상',
    description: '하루를 마무리하는 명상',
    duration: 900,
    category: '가이드 명상',
    image: '🌙',
  },
]

export default function MeditationPage() {
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    return `${mins}분`
  }

  return (
    <div className="min-h-screen bg-stone-50 pb-20">
      {/* 헤더 */}
      <header className="bg-white px-4 pt-12 pb-6 shadow-sm">
        <div className="max-w-lg mx-auto">
          <h1 className="text-2xl font-bold text-stone-800">가이드 명상</h1>
          <p className="text-stone-500 mt-1">전문가의 가이드와 함께 명상하기</p>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-6">
        {/* 명상 목록 */}
        <div className="space-y-4">
          {meditations.map((item) => (
            <Link
              key={item.id}
              href={`/meditation/${item.id}`}
              className="block bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex gap-4">
                <div className="w-16 h-16 rounded-xl bg-primary-100 flex items-center justify-center text-3xl flex-shrink-0">
                  {item.image}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-stone-800 mb-1">{item.title}</h3>
                  <p className="text-sm text-stone-500 mb-2">{item.description}</p>
                  <div className="flex items-center gap-3 text-xs text-stone-400">
                    <span>{formatDuration(item.duration)}</span>
                    <span>•</span>
                    <span>{item.category}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  )
}
