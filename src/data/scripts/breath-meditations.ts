// 호흡 명상 스크립트 데이터
export const breathMeditations = [
  {
    id: "1",
    title: "아침 브리핑",
    description: "5분 아침 호흡 명상으로 하루 시작하기",
    duration: 300,
    voiceId: "AZnzlk1XvdvUeBnXmlld", // Domi (여성, 부드럽고 차분한 목소리)
    script: [
      { type: "intro", text: "5분 호흡 명상을 시작하겠습니다. 편안한 자세로 앉아주세요." },
      { type: "breathing", text: "코로 들이마십니다. 4, 3, 2, 1. 내뱉습니다. 5번 반복합니다." },
      { type: "breathing", text: "4초 들이마시고, 7초 멈추고, 8초 내뱉습니다. 4-7-8 호흡법입니다." },
      { type: "breathing", text: "다시 시작합니다. 들이마십니다. 4, 3, 2, 1. 멈춥니다. 7, 6, 5, 4, 3, 2, 1. 내뱉습니다. 8, 7, 6, 5, 4, 3, 2, 1." },
      { type: "guidance", text: "이 호흡법은 신경계를 진정시키고 마음을 안정시킵니다." },
      { type: "guidance", text: "계속합니다. 들이마시고, 멈추고, 내뱉습니다. 자연스럽게 합니다." },
      { type: "outro", text: "5분이 지났습니다. 안정된 마음으로 하루를 시작하세요. 수고하셨습니다." },
    ],
  },
  {
    id: "2",
    title: "집중 호흡",
    description: "10분 집중력 향상을 위한 호흡 명상",
    duration: 600,
    voiceId: "21m00Tcm4TlvDq8ikWAM", // Rachel (여성, 차분하고 명확한 목소리)
    script: [
      { type: "intro", text: "10분 호흡 명상을 시작하겠습니다. 집중력을 높이는 호흡법입니다." },
      { type: "breathing", text: "코로 들이마십니다. 4, 3, 2, 1. 내뱉습니다." },
      { type: "breathing", text: "4초 들이마시고, 4초 멈추고, 4초 내뱉습니다. 사방 호흡법입니다." },
      { type: "breathing", text: "다시 시작합니다. 들이마십니다. 4, 3, 2, 1. 멈춥니다. 4, 3, 2, 1. 내뱉습니다. 4, 3, 2, 1." },
      { type: "guidance", text: "호흡에 집중합니다. 숫자에 집중합니다. 마음이 산만해지면 다시 돌아옵니다." },
      { type: "guidance", text: "이 호흡법은 집중력을 높이고 마음을 맑게 합니다." },
      { type: "breathing", text: "계속합니다. 들이마시고, 멈추고, 내뱉습니다. 4, 4, 4." },
      { type: "guidance", text: "호흡이 자연스러워집니다. 숫자를 세지 않아도 자연스럽게 됩니다." },
      { type: "outro", text: "10분이 지났습니다. 맑은 마음으로 하루를 이어가세요. 수고하셨습니다." },
    ],
  },
  {
    id: "3",
    title: "깊은 호흡",
    description: "15분 깊은 이완을 위한 호흡 명상",
    duration: 900,
    voiceId: "ErXwobaYiN019PkySvjV", // Antoni (남성, 깊고 안정적인 목소리)
    script: [
      { type: "intro", text: "15분 깊은 호흡 명상을 시작하겠습니다. 몸과 마음을 깊게 이완시킵니다." },
      { type: "breathing", text: "코로 깊게 들이마십니다. 5, 4, 3, 2, 1. 내뱉습니다. 5, 4, 3, 2, 1." },
      { type: "breathing", text: "복부 호흡을 합니다. 배가 부풀어 오르는 것을 느낌니다. 들이마시고, 내뱉습니다." },
      { type: "breathing", text: "6초 들이마시고, 6초 내뱉습니다. 천천히, 깊게." },
      { type: "guidance", text: "호흡이 깊어질수록 몸이 이완됩니다. 어깨, 턱, 이마, 손의 힘을 뺍니다." },
      { type: "guidance", text: "호흡에 집중합니다. 공기가 들어오고 나가는 것만 바라봅니다." },
      { type: "breathing", text: "들이마십니다. 6, 5, 4, 3, 2, 1. 내뱉습니다. 6, 5, 4, 3, 2, 1." },
      { type: "guidance", text: "깊은 이완 상태입니다. 몸이 가볍고 마음이 맑습니다." },
      { type: "guidance", text: "자연스럽게 호흡합니다. 더 깊게, 더 천천히." },
      { type: "outro", text: "15분이 지났습니다. 깊은 이완을 경험하셨습니다. 평온한 하루 보내세요." },
    ],
  },
]
