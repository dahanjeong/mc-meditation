import { NextResponse } from 'next/server'

const history = [
  { id: 1, meditationId: 1, title: '아침 명상', duration: 600, completedAt: '2024-01-15T10:00:00Z' },
  { id: 2, meditationId: 2, title: '스트레스 해소', duration: 900, completedAt: '2024-01-14T18:00:00Z' },
]

export async function GET() {
  return NextResponse.json(history)
}

export async function POST(request: Request) {
  const body = await request.json()
  const newHistory = {
    id: history.length + 1,
    ...body,
    completedAt: new Date().toISOString(),
  }
  return NextResponse.json(newHistory, { status: 201 })
}
