"use client"

import { BottomNav } from '@/components/BottomNav/BottomNav'
import Link from 'next/link'

const categories = [
  {
    id: 1,
    name: '가이드 명상',
    href: '/meditation',
    icon: '🧘',
    color: 'bg-primary-100 text-primary-700',
    description: '전문가의 가이드와 함께',
  },
  {
    id: 2,
    name: '자유 명상',
    href: '/meditation/free',
    icon: '🌬️',
    color: 'bg-secondary-100 text-secondary-700',
    description: '나만의 속도로',
  },
  {
    id: 3,
    name: '수면 가이드',
    href: '/sleep',
    icon: '🌙',
    color: 'bg-accent-100 text-accent-700',
    description: '편안한 수면을 위해',
  },
  {
    id: 4,
    name: '호흡 명상',
    href: '/breath',
    icon: '💨',
    color: 'bg-tertiary-100 text-tertiary-700',
    description: '호흡에 집중하여',
  },
]

const quickSessions = [
  { id: 1, name: '아침 명상', duration: 5, category: '브리핑' },
  { id: 2, name: '오후 산책', duration: 10, category: '브리핑' },
  { id: 3, name: '잠들기 전', duration: 15, category: '수면' },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50 pb-20">
      {/* 헤더 */}
      <header className="bg-white px-4 pt-12 pb-6 shadow-sm">
        <div className="max-w-lg mx-auto">
          <h1 className="text-2xl font-bold text-stone-800">MC Meditation</h1>
          <p className="text-stone-500 mt-1">마음을챙기는 명상 앱</p>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-6 space-y-8">
        {/* 연속 기록 */}
        <section className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-stone-800">연속 기록</h2>
            <span className="text-3xl font-bold text-primary-500">0</span>
          </div>
          <div className="flex gap-2">
            {[...Array(7)].map((_, i) => (
              <div
                key={i}
                className={`flex-1 h-12 rounded-lg flex items-center justify-center text-sm font-medium ${
                  i === 0
                    ? 'bg-primary-500 text-white'
                    : 'bg-stone-100 text-stone-400'
                }`}
              >
                {i + 1}
              </div>
            ))}
          </div>
        </section>

        {/* 오늘의 추천 */}
        <section>
          <h2 className="text-lg font-semibold text-stone-800 mb-4">오늘의 추천</h2>
          <Link href="/meditation" className="block">
            <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-6 text-white shadow-lg">
              <div className="text-4xl mb-3">🌅</div>
              <h3 className="text-xl font-bold mb-2">아침 명상</h3>
              <p className="text-sm text-white/80 mb-3">
                새로운 하루를 시작하는 마음챙김 명상
              </p>
              <div className="flex items-center gap-3 text-sm">
                <span className="bg-white/20 px-3 py-1 rounded-full">10분</span>
                <span className="bg-white/20 px-3 py-1 rounded-full">가이드 명상</span>
              </div>
            </div>
          </Link>
        </section>

        {/* 카테고리 */}
        <section>
          <h2 className="text-lg font-semibold text-stone-800 mb-4">명상 카테고리</h2>
          <div className="grid grid-cols-2 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={cat.href}
                className="block bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`w-12 h-12 rounded-xl ${cat.color} flex items-center justify-center text-2xl mb-3`}>
                  {cat.icon}
                </div>
                <h3 className="font-semibold text-stone-800 mb-1">{cat.name}</h3>
                <p className="text-sm text-stone-500">{cat.description}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* 빠른 시작 */}
        <section>
          <h2 className="text-lg font-semibold text-stone-800 mb-4">빠른 시작</h2>
          <div className="space-y-3">
            {quickSessions.map((session) => (
              <Link
                key={session.id}
                href="/meditation"
                className="block bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-stone-800">{session.name}</h3>
                    <p className="text-sm text-stone-500">{session.category}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-primary-500 font-semibold">{session.duration}분</span>
                    <p className="text-xs text-stone-400">브리핑 명상</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  )
}
