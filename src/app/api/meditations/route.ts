import { NextResponse } from 'next/server'

const meditations = [
  { id: 1, title: '아침 명상', description: '새로운 하루를 시작하는 마음챙김', duration: 600, category: '가이드 명상', image: '🌅' },
  { id: 2, title: '스트레스 해소', description: '일상의 스트레스를 날려버리기', duration: 900, category: '가이드 명상', image: '🍃' },
  { id: 3, title: '집중력 향상', description: '집중력을 높이는 명상', duration: 1200, category: '가이드 명상', image: '🎯' },
  { id: 4, title: '감정 조절', description: '감정을 이해하고 수용하기', duration: 900, category: '가이드 명상', image: '🌊' },
  { id: 5, title: '자기 사랑', description: '나를 사랑하는 마음기르기', duration: 600, category: '가이드 명상', image: '💚' },
  { id: 6, title: '밤 명상', description: '하루를 마무리하는 명상', duration: 900, category: '가이드 명상', image: '🌙' },
]

export async function GET() {
  return NextResponse.json(meditations)
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')

  if (id) {
    const meditation = meditations.find((m) => m.id === parseInt(id))
    if (!meditation) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }
    return NextResponse.json(meditation)
  }

  return NextResponse.json(meditations)
}
