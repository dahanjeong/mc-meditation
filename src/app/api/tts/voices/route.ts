import { NextResponse } from "next/server"

export async function GET() {
  try {
    const API_KEY = process.env.ELEVENLABS_API_KEY

    if (!API_KEY) {
      return NextResponse.json(
        { error: "ELEVENLABS_API_KEY가 설정되지 않았습니다." },
        { status: 500 }
      )
    }

    // ElevenLabs에서 사용 가능한 보이스 목록 가져오기
    const response = await fetch("https://api.elevenlabs.io/v1/voices", {
      headers: {
        "xi-api-key": API_KEY,
      },
    })

    if (!response.ok) {
      throw new Error("ElevenLabs API 오류")
    }

    const data = await response.json()

    // 기본 보이스만 필터링 (premade 보이스만 반환)
    const voices = data.voices.filter((v: any) => v.isPremade === true)

    return NextResponse.json({ voices })
  } catch (error) {
    console.error("ElevenLabs 보이스 목록 조회 실패:", error)
    return NextResponse.json(
      { error: "보이스 목록을 가져오지 못했습니다." },
      { status: 500 }
    )
  }
}
