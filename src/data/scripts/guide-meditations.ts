// 가이드 명상 스크립트 데이터
export const guideMeditations = [
  {
    id: "1",
    title: "아침 마음챙김",
    description: "새로운 하루를 시작하는 10분 명상",
    duration: 600,
    voiceId: "pNInz6obpgDQGcFmaJgB", // Adam (남성, 부드럽고 차분한 목소리)
    script: [
      { type: "intro", text: "안녕하세요. 아침 마음챙김 명상을 시작하겠습니다. 편안한 자세로 앉아 눈을 가볍게 감아주세요." },
      { type: "breathing", text: "천천히 코로 숨을 들이마십니다. 3, 2, 1. 그리고 입으로 천천히 내뱉습니다." },
      { type: "breathing", text: "다시 들이마십니다. 3, 2, 1. 내뱉습니다. 숨에 집중해보세요." },
      { type: "breathing", text: "자연스러운 호흡이 될 때까지 계속합니다. 강제로 조절하려 하지 마세요." },
      { type: "guidance", text: "이제 몸의 감각에 주목해보세요. 무릎이 닿는 느낌, 등이 닿는 느낌, 공기가 피부에 닿는 느낌." },
      { type: "guidance", text: "생각이 떠오르면, 그것을 밀어내지 말고 구름처럼 지나가는 것으로 바라보세요." },
      { type: "guidance", text: "오늘의 하루를 따뜻하고 밝은 마음으로 시작할 수 있습니다." },
      { type: "outro", text: "명상이 끝났습니다. 눈을 천천히 뜨고, 오늘 하루를 평온하게 보내시길 바랍니다. 수고하셨습니다." },
    ],
  },
  {
    id: "2",
    title: "스트레스 해소",
    description: "일상의 스트레스를 날려버리는 15분 명상",
    duration: 900,
    voiceId: "AZnzlk1XvdvUeBnXmlld", // Domi (여성, 부드럽고 위로하는 목소리)
    script: [
      { type: "intro", text: "스트레스 해소 명상을 시작하겠습니다. 오늘 하루 고생 많으셨습니다. 편안한 자세로 앉아주세요." },
      { type: "breathing", text: "코로 깊게 들이마십니다. 4, 3, 2, 1. 그리고 입으로 길게 내뱉습니다." },
      { type: "breathing", text: "다시 들이마십니다. 4, 3, 2, 1. 내뱉습니다. 숨을 내쉴 때마다 스트레스가 빠져나가는 것을 상상해보세요." },
      { type: "breathing", text: "세 번 더 반복합니다. 들이마시고, 내뱉습니다. 들이마시고, 내뱉습니다." },
      { type: "guidance", text: "이제 어깨에 힘이 들어가지 않았는지 확인해보세요. 힘을 빼고 내려놓습니다." },
      { type: "guidance", text: "턱도 이완합니다. 이마의 주름도 펴줍니다. 온몸의 긴장을 하나씩 풀어줍니다." },
      { type: "guidance", text: "마음속에 쌓인 스트레스를 숨과 함께 내뱉고 있습니다. 점점 가벼워지는 자신을 느껴보세요." },
      { type: "guidance", text: "모든 것을 내려놓을 수 있습니다. 당신은 충분히頑張았습니다." },
      { type: "outro", text: "명상이 끝났습니다. 마음이 가벼워진 것을 느껴보세요. 오늘 하루 평온하게 보내시길 바랍니다." },
    ],
  },
  {
    id: "3",
    title: "집중력 향상",
    description: "집중력을 높이는 15분 명상",
    duration: 900,
    voiceId: "21m00Tcm4TlvDq8ikWAM", // Rachel (여성, 차분하고 명확한 목소리)
    script: [
      { type: "intro", text: "집중력 향상 명상을 시작하겠습니다. 편안한 자세로 앉아 spine을 똑바로 세워주세요." },
      { type: "breathing", text: "코로 들이마십니다. 4, 3, 2, 1. 내뱉습니다. 5번 반복합니다." },
      { type: "breathing", text: "숨을 세면서 합니다. 들이마실 때 1, 내쉴 때 2. 들이마실 때 3, 내쉴 때 4. 10까지 세어봅니다." },
      { type: "guidance", text: "마음이 산만해지면 다시 숫자로 돌아옵니다. 걱정하지 마세요. 계속 돌아오면 됩니다." },
      { type: "guidance", text: "호흡에 집중합니다. 공기가 코를 지나는 느낌, 폐가 가득해지는 느낌." },
      { type: "guidance", text: "이 순간에 머무릅니다. 과거도 미래도 아닌, 지금 이 순간에." },
      { type: "guidance", text: "집중력이 높아지는 것을 느끼세요. 마음이 맑아지고 선명해집니다." },
      { type: "guidance", text: "이 집중력을 일상에서도 활용할 수 있습니다. 지금 이 순간에 머무르는 연습입니다." },
      { type: "outro", text: "명상이 끝났습니다. 맑은 마음으로 하루를 이어가시길 바랍니다. 수고하셨습니다." },
    ],
  },
  {
    id: "4",
    title: "감정 조절",
    description: "감정을 이해하고 수용하는 15분 명상",
    duration: 900,
    voiceId: "ErXwobaYiN019PkySvjV", // Antoni (남성, 깊고 안정적인 목소리)
    script: [
      { type: "intro", text: "감정 조절 명상을 시작하겠습니다. 편안한 자세로 앉아주세요." },
      { type: "breathing", text: "천천히 숨을 들이마십니다. 3, 2, 1. 내뱉습니다. 반복합니다." },
      { type: "guidance", text: "이제 마음속에 있는 감정에 주목해보세요. 기쁜 감정이든 슬픈 감정이든, 모두 허용합니다." },
      { type: "guidance", text: "감정은 파도와 같습니다. 밀려왔다가 빠집니다. 감정에 휩쓸리지 말고 관찰者가 되어보세요." },
      { type: "guidance", text: "감정을 판단하지 마세요. 좋은 감정이든 나쁜 감정이든, 모두 자연스러운 것입니다." },
      { type: "guidance", text: "감정 위에 서서 바라보세요. 감정은 당신 자체가 아닙니다. 지나가는 날씨와 같습니다." },
      { type: "guidance", text: "자신을 이해하고 수용할 때, 감정은 자연스럽게 정리됩니다." },
      { type: "outro", text: "명상이 끝났습니다. 감정을 이해하고 수용하는 연습을 해보았습니다. 평온한 하루 보내시길 바랍니다." },
    ],
  },
  {
    id: "5",
    title: "자기 사랑",
    description: "나를 사랑하는 마음 기르는 10분 명상",
    duration: 600,
    voiceId: "AZnzlk1XvdvUeBnXmlld", // Domi (여성, 부드럽고 위로하는 목소리)
    script: [
      { type: "intro", text: "자기 사랑 명상을 시작하겠습니다. 나를 사랑하고 수용하는 시간을 가집니다." },
      { type: "breathing", text: "천천히 숨을 들이마십니다. 3, 2, 1. 내뱉습니다. 자신을 향한 따뜻한 마음으로 숨을 쉰습니다." },
      { type: "guidance", text: "손을 가슴 위에 올려놓습니다. 따뜻함이 느껴질 때까지." },
      { type: "guidance", text: "자신에게 말을 걸어봅니다. 당신은 충분히 사랑받을 가치가 있습니다." },
      { type: "guidance", text: "모든 것을 완벽하게 할 필요 없습니다. 있는 그대로의 당신이 소중합니다." },
      { type: "guidance", text: "자신을 칭찬합니다. 오늘도 고생했습니다. 당신은 열심히 살아가고 있습니다." },
      { type: "guidance", text: "자기 자신을 다그치지 마세요. 친구에게 말하는 것처럼 부드럽게 대해주세요." },
      { type: "outro", text: "명상이 끝났습니다. 자신을 사랑하는 마음을 일상에서도 기억해주세요. 수고하셨습니다." },
    ],
  },
  {
    id: "6",
    title: "밤 명상",
    description: "하루를 마무리하는 15분 명상",
    duration: 900,
    voiceId: "pNInz6obpgDQGcFmaJgB", // Adam (남성, 부드럽고 잔잔한 목소리)
    script: [
      { type: "intro", text: "밤 명상을 시작하겠습니다. 오늘 하루를 반추하며 마무리하는 시간입니다." },
      { type: "breathing", text: "천천히 숨을 들이마십니다. 3, 2, 1. 내뱉습니다. 낮의 긴장을 풀어냅니다." },
      { type: "breathing", text: "다시 들이마십니다. 3, 2, 1. 내뱉습니다. 하루를 뒤로 남겨놓고 있습니다." },
      { type: "guidance", text: "오늘의 하루를 떠오르게 해보세요. 좋았던 순간, 아쉬웠던 순간, 모두 지나간 것입니다." },
      { type: "guidance", text: "아쉬운 마음이 있다면, 그것을 내뱉는 숨과 함께 보내보냅니다. 내일은 새로운 시작입니다." },
      { type: "guidance", text: "오늘 잘 살았습니다. 당신은 충분히 노력했습니다." },
      { type: "guidance", text: "이제 편안한 잠자리에 들 준비가 되었습니다. 몸과 마음을 이완시킵니다." },
      { type: "guidance", text: "천천히 발에서 시작해 머리까지 온몸을 이완합니다. 편안해집니다." },
      { type: "outro", text: "명상이 끝났습니다. 편안한 꿈꾸시길 바랍니다. 좋은 밤 되세요." },
    ],
  },
]
