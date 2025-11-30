import { Question, ResultType } from './types';

// 50 Hardcoded Verification Codes
export const VERIFICATION_CODES = [
  'A8888', 'B1234', 'VIP01', 'VIP02', 'RED01', 'RED02', 'XHS66', 'XHS88',
  'TEST1', 'TEST2', 'LOVE1', 'LOVE2', 'STAR1', 'STAR2', 'MOON1', 'MOON2',
  'C0001', 'C0002', 'C0003', 'C0004', 'C0005', 'D9999', 'D8888', 'D7777',
  'E1111', 'E2222', 'E3333', 'F4444', 'F5555', 'G6666', 'G7777', 'H8888',
  'J9999', 'K1010', 'K2020', 'L3030', 'M4040', 'N5050', 'P6060', 'Q7070',
  'R8080', 'S9090', 'T1212', 'U2323', 'V3434', 'W4545', 'X5656', 'Y6767',
  'Z7878', 'MVP00'
];

// 3 Sample Questions (in a real scenario, this would be 40)
export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "周末早晨醒来，你发现外面下着大雨，你的第一反应是？",
    options: [
      { label: "太棒了，可以窝在被窝里追剧", score: 1 },
      { label: "有点烦，原本的出门计划泡汤了", score: 3 },
      { label: "无所谓，在家做做家务也挺好", score: 2 },
      { label: "立马发个朋友圈感慨一下天气", score: 4 }
    ]
  },
  {
    id: 2,
    text: "走进一家陌生的咖啡馆，你会选择哪个位置坐下？",
    options: [
      { label: "靠窗的角落，可以观察路人", score: 2 },
      { label: "吧台旁边，方便和咖啡师聊天", score: 4 },
      { label: "正中间的沙发，最舒服的位置", score: 3 },
      { label: "最里面的隐蔽角落，不想被人打扰", score: 1 }
    ]
  },
  {
    id: 3,
    text: "如果朋友突然取消了今晚的约饭，你会？",
    options: [
      { label: "感到轻松，终于可以独处了", score: 1 },
      { label: "有点失落，但马上找其他人约", score: 4 },
      { label: "生气，觉得对方不尊重我的时间", score: 3 },
      { label: "关心对方是不是遇到了急事", score: 2 }
    ]
  }
];

// Result Types
export const RESULTS: ResultType[] = [
  {
    type: 'A',
    title: '孤岛观察者',
    description: '你拥有丰富的内心世界，享受独处带来的能量。外表的冷淡是你保护自己的面具，只有真正懂你的人才能看见你内心的火焰。',
    colorFrom: 'from-blue-400',
    colorTo: 'to-purple-600',
    textColor: 'text-white',
    tags: ['#独立思考', '#高冷反差萌', '#内心戏丰富']
  },
  {
    type: 'B',
    title: '温暖治愈者',
    description: '你是朋友眼中的小太阳，总是能敏锐地察觉他人的情绪。你的温柔不是软弱，而是一种强大的包容力，能治愈周围的一切。',
    colorFrom: 'from-yellow-300',
    colorTo: 'to-orange-500',
    textColor: 'text-white',
    tags: ['#情绪价值满分', '#行走的小太阳', '#共情能力强']
  },
  {
    type: 'C',
    title: '自由冒险家',
    description: '你讨厌被规则束缚，永远追逐新鲜感。你的行动力极强，想到什么就会立刻去做，是人群中最耀眼的存在。',
    colorFrom: 'from-green-400',
    colorTo: 'to-teal-600',
    textColor: 'text-white',
    tags: ['#行动派', '#拒绝内耗', '#魅力值爆表']
  }
];
