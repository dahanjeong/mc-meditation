import { NextResponse } from 'next/server'

const categories = [
  { id: 1, name: '가이드 명상', description: '전문가의 가이드와 함께', icon: '🧘', count: 6 },
  { id: 2, name: '자유 명상', description: '나만의 속도로', icon: '🧠', count: 0 },
  { id: 3, name: '수면 가이드', description: '깊은 수면을 위한', icon: '🌙', count: 3 },
  { id: 4, name: '호흡 명상', description: '4-4-4 호흡법', icon: '🌬️', count: 1 },
  { id: 5, name: '내 오디오', description: '나만의 오디오', icon: '🎵', count: 3 },
  { id: 6, name: '설정', description: '앱 설정', icon: '⚙️', count: 0 },
]

export async function GET() {
  return NextResponse.json(categories)
}
