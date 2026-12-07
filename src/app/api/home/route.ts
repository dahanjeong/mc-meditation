import { NextResponse } from 'next/server'

export async function GET() {
  const data = {
    streak: 7,
    todayRecommendation: {
      id: 1,
      title: '아침 명상',
      description: '새로운 하루를 시작하는 마음챙김',
      duration: 600,
      image: '🌅',
    },
    quickStart: [
      { id: 1, title: '3분 브리핑', duration: 180, image: '⚡' },
      { id: 2, title: '5분 집중', duration: 300, image: '🎯' },
      { id: 3, title: '10분 휴식', duration: 600, image: '🍃' },
    ],
    recentHistory: [
      { id: 1, title: '스트레스 해소', duration: 900, completedAt: '2024-01-14' },
      { id: 2, title: '밤 명상', duration: 900, completedAt: '2024-01-13' },
    ],
  }
  return NextResponse.json(data)
}
