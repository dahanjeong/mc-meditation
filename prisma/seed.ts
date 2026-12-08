// 가이드 명상 시드 데이터
import { guideMeditations } from "../src/data/scripts/guide-meditations"
import { PrismaClient } from "../src/generated/prisma"
import { PrismaPg } from "@prisma/adapter-pg"

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log("🌱 가이드 명상 시드 데이터 삽입 시작...")

  // 카테고리 생성 또는 조회
  const category = await prisma.category.upsert({
    where: { slug: "guide-meditation" },
    update: {},
    create: {
      name: "가이드 명상",
      slug: "guide-meditation",
      description: "전문가의 가이드와 함께하는 명상",
      icon: "🧘",
      color: "#7BA68E",
      order: 1,
    },
  })

  console.log(`✅ 카테고리 생성: ${category.name}`)

  // 가이드 명상 생성
  for (const meditation of guideMeditations) {
    const existing = await prisma.audio.findFirst({
      where: {
        title: meditation.title,
      },
    })

    if (existing) {
      console.log(`⏭️ 이미 존재: ${meditation.title}`)
      continue
    }

    const audio = await prisma.audio.create({
      data: {
        title: meditation.title,
        description: meditation.description,
        duration: meditation.duration,
        category: {
          connect: { id: category.id },
        },
        voiceType: meditation.voiceId,
        isPublished: true,
        scripts: {
          create: {
            voiceId: meditation.voiceId,
            script: meditation.script,
          },
        },
      },
    })

    console.log(`✅ 생성: ${audio.title} (${audio.id})`)
  }

  console.log("🎉 가이드 명상 시드 데이터 삽입 완료!")
}

main()
  .catch((e) => {
    console.error("❌ 시드 데이터 삽입 실패:", e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
