// 수면 가이드 스크립트 데이터
export const sleepMeditations = [
  {
    id: "1",
    title: "바디 스캔",
    description: "몸의 긴장을 하나씩 풀어주는 수면 가이드",
    duration: 900,
    voiceId: "VR6AewLTigWG4xSOukaG", // Arnold (남성, 따뜻하고 잔잔한 목소리)
    script: [
      { type: "intro", text: "바디 스캔 수면 가이드를 시작하겠습니다. 편안한 자세로 누워주세요." },
      { type: "breathing", text: "천천히 숨을 들이마십니다. 3, 2, 1. 내뱉습니다. 반복합니다." },
      { type: "guidance", text: "발끝에 주목합니다. 발가락, 발바닥, 발뒤꿈치. 느껴지는 감각에 주목합니다." },
      { type: "guidance", text: "발의 긴장을 풉니다. 따뜻하고 무거워지는 것을 상상합니다." },
      { type: "guidance", text: "발목, 종아리, 무릎. 하나씩 이완합니다. 힘이 빠져나가는 것을 느낌니다." },
      { type: "guidance", text: "허벅지, 엉덩이, 골반. 점점 아래로 내려갑니다." },
      { type: "guidance", text: "복부, 가슴, 등. 온몸을 천천히 이완합니다." },
      { type: "guidance", text: "손, 팔, 어깨, 목, 얼굴. 턱을 풀고 이마를 펴줍니다." },
      { type: "guidance", text: "머리 꼭대기까지 이완되었습니다. 온몸이 가볍고 따뜻합니다." },
      { type: "outro", text: "바디 스캔이 끝났습니다. 편안한 몸으로 깊은 잠들 준비가 되었습니다. 좋은 밤 되세요." },
    ],
  },
  {
    id: "2",
    title: "호흡 수면 가이드",
    description: "깊은 숨으로 잠을 유도하는 수면 가이드",
    duration: 900,
    voiceId: "AZnzlk1XvdvUeBnXmlld", // Domi (여성, 부드럽고 잔잔한 목소리)
    script: [
      { type: "intro", text: "호흡 수면 가이드를 시작하겠습니다. 편안한 자세로 누워주세요." },
      { type: "breathing", text: "코로 들이마십니다. 4, 3, 2, 1. 내뱉습니다. 5번 반복합니다." },
      { type: "breathing", text: "4초 들이마시고, 7초 멈추고, 8초 내뱉습니다. 4-7-8 호흡법입니다." },
      { type: "breathing", text: "다시 시작합니다. 들이마십니다. 4, 3, 2, 1. 멈춥니다. 7, 6, 5, 4, 3, 2, 1. 내뱉습니다. 8, 7, 6, 5, 4, 3, 2, 1." },
      { type: "guidance", text: "호흡이 깊어질수록 잠이 찾아옵니다. 자연스럽게 잠들 수 있습니다." },
      { type: "breathing", text: "들이마시고, 멈추고, 내뱉습니다. 계속합니다." },
      { type: "guidance", text: "눈꺼풀이 무거워집니다. 몸이 따뜻하고 무겁습니다." },
      { type: "guidance", text: "호흡에 집중합니다. 숨만 쉰습니다. 나머지는 몸이 알아서 합니다." },
      { type: "outro", text: "깊은 잠에 들어갑니다. 편안한 꿈꾸시길 바랍니다. 좋은 밤 되세요." },
    ],
  },
  {
    id: "3",
    title: "이미지 트레이닝",
    description: "상상력으로 평화로운 곳으로 이동하는 수면 가이드",
    duration: 900,
    voiceId: "21m00Tcm4TlvDq8ikWAM", // Rachel (여성, 차분하고 부드러운 목소리)
    script: [
      { type: "intro", text: "이미지 트레이닝 수면 가이드를 시작하겠습니다. 편안한 자세로 누워주세요." },
      { type: "breathing", text: "천천히 숨을 들이마십니다. 3, 2, 1. 내뱉습니다." },
      { type: "guidance", text: "평화로운 해변을 상상해보세요. 하얀 모래사장, 푸른 바다가 보입니다." },
      { type: "guidance", text: "발바닥이 모래에 닿는 것을 느낌니다. 따뜻하고 부드럽습니다." },
      { type: "guidance", text: "파도 소리가 들립니다. 밀려왔다가 빠지는 파도 소리." },
      { type: "guidance", text: "바람이 불어옵니다. 바다 냄새가 납니다. 갈매기 소리가 들립니다." },
      { type: "guidance", text: "해변을 걷습니다. 발자국이 뒤따라옵니다. 하지만 파도가 씻어냅니다." },
      { type: "guidance", text: "해변에 앉아 하늘을 봅니다. 별이 빛납니다. 은하수가 보입니다." },
      { type: "guidance", text: "이 평화로운 곳에 머물러 있습니다. 모든 것이 안전하고 peaceful합니다." },
      { type: "outro", text: "평화로운 해변에서 깊은 잠에 들어갑니다. 좋은 밤 되세요." },
    ],
  },
]
