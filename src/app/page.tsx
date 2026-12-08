"use client"

import Link from "next/link"
import { BottomNav } from "@/components/BottomNav/BottomNav"

const categories = [
  { id: "meditation", name: "가이드 명상", icon: "🧘", gradient: "from-emerald-50 to-teal-50" },
  { id: "free", name: "자유 명상", icon: "🕊️", gradient: "from-violet-50 to-purple-50" },
  { id: "sleep", name: "수면 가이드", icon: "🌙", gradient: "from-indigo-50 to-blue-50" },
  { id: "breath", name: "호흡 명상", icon: "💨", gradient: "from-amber-50 to-orange-50" },
]

const quickStarts = [
  { id: 1, name: "아침 브리핑", duration: 5, icon: "☀️" },
  { id: 2, name: "스트레스 릴리즈", duration: 10, icon: "🍃" },
  { id: 3, name: "집중력 업", duration: 15, icon: "🎯" },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F7F5F3]">
      {/* Header */}
      <header className="px-6 pt-16 pb-8">
        <div className="max-w-lg mx-auto">
          <p className="text-stone-500 text-sm mb-1">안녕하세요,</p>
          <h1 className="text-3xl font-bold text-stone-800">마음챙김</h1>
          <p className="text-stone-500 mt-2">오늘도 평온한 하루를 시작하세요</p>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-6 pb-24 space-y-8">
        {/* 연속 기록 */}
        <div className="soft-card p-5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-2xl text-white">
              🔥
            </div>
            <div>
              <p className="text-2xl font-bold text-stone-800">7일</p>
              <p className="text-stone-500 text-sm">연속 명상 기록</p>
            </div>
            <div className="ml-auto flex gap-1">
              {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                <div
                  key={day}
                  className={`w-2 h-8 rounded-full ${
                    day <= 5 ? "bg-emerald-400" : "bg-stone-200"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* 카테고리 */}
        <section>
          <h2 className="text-lg font-semibold text-stone-800 mb-4">카테고리</h2>
          <div className="grid grid-cols-2 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/${cat.id}`}
                className={`soft-card p-5 bg-gradient-to-br ${cat.gradient} hover:scale-105 transition-transform`}
              >
                <div className="text-4xl mb-3">{cat.icon}</div>
                <h3 className="font-semibold text-stone-800">{cat.name}</h3>
                <p className="text-stone-500 text-sm mt-1">시작하기 →</p>
              </Link>
            ))}
          </div>
        </section>

        {/* 오늘의 추천 */}
        <section>
          <h2 className="text-lg font-semibold text-stone-800 mb-4">오늘의 추천</h2>
          <Link href="/meditation/1" className="block">
            <div className="soft-card p-5">
              <div className="flex gap-4">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-3xl flex-shrink-0">
                  🌅
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-stone-800 mb-1">아침 마음챙김</h3>
                  <p className="text-stone-500 text-sm mb-3">
                    새로운 하루를 시작하는 10분 명상
                  </p>
                  <div className="flex gap-2">
                    <span className="text-xs px-3 py-1 rounded-full bg-white/80 text-stone-600">
                      10분
                    </span>
                    <span className="text-xs px-3 py-1 rounded-full bg-white/80 text-stone-600">
                      가이드
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </section>

        {/* 빠른 시작 */}
        <section>
          <h2 className="text-lg font-semibold text-stone-800 mb-4">빠른 시작</h2>
          <div className="space-y-3">
            {quickStarts.map((item) => (
              <Link
                key={item.id}
                href={`/breath/${item.id}`}
                className="soft-card p-4 flex items-center gap-4 hover:scale-[1.02] transition-transform"
              >
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-2xl">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-stone-800">{item.name}</h3>
                  <p className="text-stone-500 text-sm">{item.duration}분</p>
                </div>
                <svg className="w-5 h-5 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  )
}
