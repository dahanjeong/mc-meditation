"use client"

import { useState } from 'react'
import { BottomNav } from '@/components/BottomNav/BottomNav'
import Link from 'next/link'

const categories = [
  {
    id: 1,
    name: '가이드 명상',
    href: '/meditation',
    icon: '🧘',
    gradient: 'from-emerald-400 to-teal-500',
  },
  {
    id: 2,
    name: '자유 명상',
    href: '/meditation/free',
    icon: '🌬️',
    gradient: 'from-violet-400 to-purple-500',
  },
  {
    id: 3,
    name: '수면 가이드',
    href: '/sleep',
    icon: '🌙',
    gradient: 'from-indigo-400 to-blue-500',
  },
  {
    id: 4,
    name: '호흡 명상',
    href: '/breath',
    icon: '💨',
    gradient: 'from-amber-400 to-orange-500',
  },
]

const moodOptions = [
  { emoji: '😊', label: '기쁨', color: 'bg-amber-100 border-amber-300' },
  { emoji: '😌', label: '평화', color: 'bg-emerald-100 border-emerald-300' },
  { emoji: '😔', label: '슬픔', color: 'bg-blue-100 border-blue-300' },
  { emoji: '😰', label: '불안', color: 'bg-rose-100 border-rose-300' },
  { emoji: '😤', label: '화', color: 'bg-red-100 border-red-300' },
]

const resources = [
  { id: 1, title: '스트레스 관리 가이드', type: '가이드', icon: '📖' },
  { id: 2, title: '수면 개선 팁', type: '팁', icon: '💡' },
  { id: 3, title: '마음챙김 일기', type: '일기', icon: '📝' },
]

export default function Home() {
  const [selectedMood, setSelectedMood] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-surface pb-20">
      <header className="px-4 pt-12 pb-6">
        <div className="max-w-lg mx-auto">
          <div className="neu-card p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-text">MC Meditation</h1>
                <p className="text-text-secondary mt-1">마음을 챙기는 시간</p>
              </div>
              <div className="neu-pressed w-12 h-12 rounded-full flex items-center justify-center text-2xl">
                🧘
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-text-secondary">이번 주 연속</span>
                <span className="text-2xl font-bold text-primary">3일</span>
              </div>
              <div className="flex gap-2">
                {[...Array(7)].map((_, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-10 rounded-lg flex items-center justify-center text-xs font-semibold transition-all ${
                      i < 3
                        ? 'neu-pressed text-primary bg-primary-50'
                        : 'neu-card text-text-secondary'
                    }`}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 space-y-6">
        <section>
          <div className="neu-card p-6 bg-gradient-to-br from-primary-500 to-primary-600 text-white">
            <div className="text-center">
              <div className="text-4xl mb-3">✨</div>
              <h2 className="text-xl font-bold mb-2">오늘의 마음</h2>
              <p className="text-white/90 text-sm">
                "명상은 지금 이 순간에 머무르는 연습입니다"
              </p>
              <Link
                href="/meditation"
                className="inline-block mt-4 neu-pressed bg-white text-primary px-6 py-2 rounded-full font-semibold text-sm hover:shadow-inner transition-shadow"
              >
                명상 시작하기
              </Link>
            </div>
          </div>
        </section>

        <section>
          <div className="neu-card p-6">
            <h3 className="text-lg font-semibold text-text mb-4">오늘의 기분은?</h3>
            <div className="grid grid-cols-5 gap-2">
              {moodOptions.map((mood, index) => (
                <button
                  key={mood.label}
                  onClick={() => setSelectedMood(index)}
                  className={`neu-card p-3 rounded-xl text-center transition-all ${
                    selectedMood === index
                      ? 'neu-pressed scale-105'
                      : 'hover:shadow-inner'
                  }`}
                >
                  <div className="text-2xl mb-1">{mood.emoji}</div>
                  <div className="text-xs text-text-secondary">{mood.label}</div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-text mb-4">명상 섹션</h3>
          <div className="grid grid-cols-2 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={cat.href}
                className={`neu-card p-5 rounded-2xl bg-gradient-to-br ${cat.gradient} text-white hover:shadow-inner transition-all`}
              >
                <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl mb-3">
                  {cat.icon}
                </div>
                <h4 className="font-bold text-base mb-1">{cat.name}</h4>
                <p className="text-xs text-white/80">시작하기 →</p>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-text mb-4">오늘의 추천</h3>
          <Link href="/meditation/1" className="block">
            <div className="neu-card p-5 rounded-2xl">
              <div className="flex gap-4">
                <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-3xl flex-shrink-0">
                  🌅
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-text mb-1">아침 마음챙김</h4>
                  <p className="text-sm text-text-secondary mb-2">
                    새로운 하루를 시작하는 10분 명상
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="neu-pressed text-xs px-2 py-1 rounded-full bg-primary-100 text-primary">
                      10분
                    </span>
                    <span className="neu-pressed text-xs px-2 py-1 rounded-full bg-emerald-100 text-emerald-700">
                      가이드
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-text mb-4">빠른 시작</h3>
          <div className="space-y-3">
            {[
              { id: 1, name: '아침 브리핑', duration: 5, icon: '☀️' },
              { id: 2, name: '스트레스 릴리즈', duration: 10, icon: '🍃' },
              { id: 3, name: '집중력 향상', duration: 15, icon: '🎯' },
            ].map((item) => (
              <Link
                key={item.id}
                href={`/meditation/${item.id}`}
                className="neu-card p-4 rounded-xl flex items-center gap-4 hover:shadow-inner transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center text-xl">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-text">{item.name}</h4>
                  <p className="text-sm text-text-secondary">{item.duration}분</p>
                </div>
                <svg className="w-5 h-5 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-text mb-4">리소스</h3>
          <div className="grid grid-cols-3 gap-3">
            {resources.map((resource) => (
              <div key={resource.id} className="neu-card p-4 rounded-xl text-center hover:shadow-inner transition-all">
                <div className="text-2xl mb-2">{resource.icon}</div>
                <h4 className="text-sm font-semibold text-text mb-1">{resource.title}</h4>
                <span className="text-xs text-text-secondary">{resource.type}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="neu-card p-6 bg-gradient-to-br from-rose-500 to-pink-500 text-white">
            <div className="text-center">
              <div className="text-3xl mb-2">🆘</div>
              <h3 className="font-bold text-lg mb-2">긴급 지원이 필요하신가요?</h3>
              <p className="text-white/90 text-sm mb-4">
                혼자 고민하지 마세요. 전문가의 도움이 필요합니다.
              </p>
              <button className="neu-pressed bg-white text-rose-600 px-6 py-2 rounded-full font-semibold text-sm">
                상담 신청하기
              </button>
            </div>
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  )
}
