import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { text, voiceId, modelId = "eleven_monolingual_v1" } = await request.json()

    if (!text || !voiceId) {
      return NextResponse.json(
        { error: "text와 voiceId는 필수입니다." },
        { status: 400 }
      )
    }

    const API_KEY = process.env.ELEVENLABS_API_KEY

    if (!API_KEY) {
      return NextResponse.json(
        { error: "ELEVENLABS_API_KEY가 설정되지 않았습니다." },
        { status: 500 }
      )
    }

    // ElevenLabs API 호출
    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
      {
        method: "POST",
        headers: {
          "xi-api-key": API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text,
          model_id: modelId,
          output_format: "mp3_44100_128",
        }),
      }
    )

    if (!response.ok) {
      const error = await response.json()
      console.error("ElevenLabs API error:", error)
      return NextResponse.json(
        { error: "TTS 생성 실패", details: error },
        { status: 500 }
      )
    }

    // 오디오 파일 반환
    const audioBuffer = await response.arrayBuffer()

    return new NextResponse(audioBuffer, {
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Length": audioBuffer.byteLength.toString(),
      },
    })
  } catch (error) {
    console.error("TTS 생성 오류:", error)
    return NextResponse.json(
      { error: "TTS 생성 중 오류가 발생했습니다." },
      { status: 500 }
    )
  }
}
