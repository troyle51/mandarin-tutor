export interface LessonWord {
  character: string
  pinyin: string
  english: string
}

export interface LessonPhrase {
  chinese: string
  pinyin: string
  english: string
}

export interface TinyLesson {
  id: string
  situation: string
  emoji: string
  vocabulary: LessonWord[]
  phrases: LessonPhrase[]
  tip: string
}

export const tinyLessons: TinyLesson[] = [
  {
    id: 'ordering-food',
    situation: 'Ordering food at a restaurant',
    emoji: '🍜',
    vocabulary: [
      { character: '菜单', pinyin: 'càidān', english: 'menu' },
      { character: '点菜', pinyin: 'diǎncài', english: 'order food' },
      { character: '服务员', pinyin: 'fúwùyuán', english: 'waiter / server' },
      { character: '推荐', pinyin: 'tuījiàn', english: 'recommend' },
      { character: '好吃', pinyin: 'hǎochī', english: 'delicious' },
      { character: '辣', pinyin: 'là', english: 'spicy' },
      { character: '不辣', pinyin: 'bù là', english: 'not spicy' },
      { character: '买单', pinyin: 'mǎidān', english: 'pay the bill' },
      { character: '打包', pinyin: 'dǎbāo', english: 'takeout box / doggy bag' },
      { character: '够了', pinyin: 'gòu le', english: "that's enough" },
    ],
    phrases: [
      { chinese: '我要点菜。', pinyin: 'Wǒ yào diǎncài.', english: "I'd like to order." },
      { chinese: '有什么推荐的？', pinyin: 'Yǒu shénme tuījiàn de?', english: 'What do you recommend?' },
      { chinese: '不要放辣。', pinyin: 'Bú yào fàng là.', english: 'No spice please.' },
      { chinese: '买单！', pinyin: 'Mǎidān!', english: 'Check, please!' },
      { chinese: '太好吃了！', pinyin: 'Tài hǎochī le!', english: 'So delicious!' },
      { chinese: '请问有素食吗？', pinyin: 'Qǐngwèn yǒu sùshí ma?', english: 'Do you have vegetarian options?' },
    ],
    tip: "In China, it's common to wave or call out 服务员 (fúwùyuán) to get a waiter's attention. Tipping is not customary."
  },
  {
    id: 'asking-directions',
    situation: 'Asking for directions',
    emoji: '🗺️',
    vocabulary: [
      { character: '左', pinyin: 'zuǒ', english: 'left' },
      { character: '右', pinyin: 'yòu', english: 'right' },
      { character: '直走', pinyin: 'zhízǒu', english: 'go straight' },
      { character: '转', pinyin: 'zhuǎn', english: 'turn' },
      { character: '路口', pinyin: 'lùkǒu', english: 'intersection / corner' },
      { character: '地铁站', pinyin: 'dìtiě zhàn', english: 'subway station' },
      { character: '多远', pinyin: 'duō yuǎn', english: 'how far' },
      { character: '步行', pinyin: 'bùxíng', english: 'walk (on foot)' },
      { character: '迷路', pinyin: 'mílù', english: 'lost / get lost' },
      { character: '附近', pinyin: 'fùjìn', english: 'nearby' },
    ],
    phrases: [
      { chinese: '请问怎么去...？', pinyin: 'Qǐngwèn zěnme qù...?', english: 'Excuse me, how do I get to...?' },
      { chinese: '往左转。', pinyin: 'Wǎng zuǒ zhuǎn.', english: 'Turn left.' },
      { chinese: '直走五分钟。', pinyin: 'Zhí zǒu wǔ fēnzhōng.', english: 'Go straight for 5 minutes.' },
      { chinese: '不远，就在附近。', pinyin: 'Bù yuǎn, jiù zài fùjìn.', english: "It's not far, just nearby." },
      { chinese: '我迷路了。', pinyin: 'Wǒ mílù le.', english: "I'm lost." },
      { chinese: '请在地图上指给我看。', pinyin: 'Qǐng zài dìtú shàng zhǐ gěi wǒ kàn.', english: 'Please show me on the map.' },
    ],
    tip: 'Addresses in China go from large to small: country → province → city → district → street → building number. The opposite of Western addresses!'
  },
  {
    id: 'shopping',
    situation: 'Shopping for clothes',
    emoji: '🛍️',
    vocabulary: [
      { character: '多少钱', pinyin: 'duōshaoqián', english: 'how much money' },
      { character: '试穿', pinyin: 'shìchuān', english: 'try on' },
      { character: '号码', pinyin: 'hàomǎ', english: 'size number' },
      { character: '颜色', pinyin: 'yánsè', english: 'color' },
      { character: '打折', pinyin: 'dǎzhé', english: 'discount' },
      { character: '贵', pinyin: 'guì', english: 'expensive' },
      { character: '便宜', pinyin: 'piányí', english: 'cheap' },
      { character: '合适', pinyin: 'héshì', english: 'suitable / fits well' },
      { character: '换', pinyin: 'huàn', english: 'exchange / swap' },
      { character: '退货', pinyin: 'tuìhuò', english: 'return goods' },
    ],
    phrases: [
      { chinese: '这个多少钱？', pinyin: 'Zhège duōshaoqián?', english: 'How much is this?' },
      { chinese: '可以试穿吗？', pinyin: 'Kěyǐ shìchuān ma?', english: 'Can I try it on?' },
      { chinese: '有小号吗？', pinyin: 'Yǒu xiǎo hào ma?', english: 'Do you have a small size?' },
      { chinese: '太贵了，能便宜点吗？', pinyin: 'Tài guì le, néng piányí diǎn ma?', english: "It's too expensive, can you make it cheaper?" },
      { chinese: '这个颜色有其他的吗？', pinyin: 'Zhège yánsè yǒu qítā de ma?', english: 'Does this come in other colors?' },
      { chinese: '我买了。', pinyin: 'Wǒ mǎi le.', english: "I'll take it." },
    ],
    tip: "Bargaining is common in markets (市场 shìchǎng) but not in malls or chain stores. Start by offering about 50-60% of the asking price."
  },
  {
    id: 'at-the-doctor',
    situation: 'At the doctor or hospital',
    emoji: '🏥',
    vocabulary: [
      { character: '医生', pinyin: 'yīshēng', english: 'doctor' },
      { character: '护士', pinyin: 'hùshi', english: 'nurse' },
      { character: '挂号', pinyin: 'guàhào', english: 'register at hospital' },
      { character: '症状', pinyin: 'zhèngzhuàng', english: 'symptom' },
      { character: '头疼', pinyin: 'tóuténg', english: 'headache' },
      { character: '发烧', pinyin: 'fāshāo', english: 'fever' },
      { character: '药', pinyin: 'yào', english: 'medicine' },
      { character: '处方', pinyin: 'chǔfāng', english: 'prescription' },
      { character: '过敏', pinyin: 'guòmǐn', english: 'allergy' },
      { character: '住院', pinyin: 'zhùyuàn', english: 'be hospitalized' },
    ],
    phrases: [
      { chinese: '我头很疼。', pinyin: 'Wǒ tóu hěn téng.', english: 'I have a bad headache.' },
      { chinese: '我发烧了。', pinyin: 'Wǒ fāshāo le.', english: 'I have a fever.' },
      { chinese: '我对...过敏。', pinyin: 'Wǒ duì...guòmǐn.', english: "I'm allergic to..." },
      { chinese: '需要住院吗？', pinyin: 'Xūyào zhùyuàn ma?', english: 'Do I need to be hospitalized?' },
      { chinese: '这个药怎么吃？', pinyin: 'Zhège yào zěnme chī?', english: 'How do I take this medicine?' },
      { chinese: '我不舒服。', pinyin: 'Wǒ bù shūfu.', english: "I don't feel well." },
    ],
    tip: "In China, you typically need to 挂号 (guàhào - register) before seeing a doctor. Large hospitals have many departments; know which one you need (内科 nèikē - internal medicine, 外科 wàikē - surgery)."
  },
  {
    id: 'hotel-checkin',
    situation: 'Checking into a hotel',
    emoji: '🏨',
    vocabulary: [
      { character: '订房', pinyin: 'dìng fáng', english: 'reservation / book a room' },
      { character: '入住', pinyin: 'rùzhù', english: 'check in' },
      { character: '退房', pinyin: 'tuìfáng', english: 'check out' },
      { character: '房间', pinyin: 'fángjiān', english: 'room' },
      { character: '单人间', pinyin: 'dānrénjiān', english: 'single room' },
      { character: '双人间', pinyin: 'shuāngrénjiān', english: 'double room' },
      { character: '早餐', pinyin: 'zǎocān', english: 'breakfast' },
      { character: '无线网络', pinyin: 'wúxiàn wǎngluò', english: 'WiFi' },
      { character: '叫醒服务', pinyin: 'jiàoxǐng fúwù', english: 'wake-up call service' },
      { character: '钥匙', pinyin: 'yàoshi', english: 'key / key card' },
    ],
    phrases: [
      { chinese: '我有预订，我叫...', pinyin: 'Wǒ yǒu yùdìng, wǒ jiào...', english: 'I have a reservation, my name is...' },
      { chinese: '包括早餐吗？', pinyin: 'Bāokuò zǎocān ma?', english: 'Is breakfast included?' },
      { chinese: 'WiFi密码是什么？', pinyin: 'WiFi mìmǎ shì shénme?', english: "What's the WiFi password?" },
      { chinese: '几点退房？', pinyin: 'Jǐ diǎn tuìfáng?', english: 'What time is checkout?' },
      { chinese: '能帮我叫辆出租车吗？', pinyin: 'Néng bāng wǒ jiào liàng chūzūchē ma?', english: 'Can you call a taxi for me?' },
      { chinese: '房间里没有热水。', pinyin: 'Fángjiān lǐ méiyǒu rè shuǐ.', english: "There's no hot water in the room." },
    ],
    tip: "In China, you'll need your passport to check in at any hotel. Always keep it handy. Many budget hotels (快捷酒店 kuàijié jiǔdiàn) are clean and modern."
  },
  {
    id: 'meeting-people',
    situation: 'Meeting someone new',
    emoji: '🤝',
    vocabulary: [
      { character: '认识', pinyin: 'rènshi', english: 'know / meet for the first time' },
      { character: '介绍', pinyin: 'jièshào', english: 'introduce' },
      { character: '名字', pinyin: 'míngzi', english: 'name' },
      { character: '哪里人', pinyin: 'nǎlǐ rén', english: 'where are you from' },
      { character: '职业', pinyin: 'zhíyè', english: 'occupation / profession' },
      { character: '年龄', pinyin: 'niánlíng', english: 'age' },
      { character: '爱好', pinyin: 'àihào', english: 'hobby' },
      { character: '联系方式', pinyin: 'liánxì fāngshì', english: 'contact information' },
      { character: '微信', pinyin: 'Wēixìn', english: 'WeChat' },
      { character: '加好友', pinyin: 'jiā hǎoyǒu', english: 'add as friend' },
    ],
    phrases: [
      { chinese: '你好，我叫...', pinyin: 'Nǐhǎo, wǒ jiào...', english: 'Hello, my name is...' },
      { chinese: '很高兴认识你！', pinyin: 'Hěn gāoxìng rènshi nǐ!', english: 'Nice to meet you!' },
      { chinese: '你是哪里人？', pinyin: 'Nǐ shì nǎlǐ rén?', english: 'Where are you from?' },
      { chinese: '你做什么工作？', pinyin: 'Nǐ zuò shénme gōngzuò?', english: 'What do you do for work?' },
      { chinese: '我们加个微信吧。', pinyin: 'Wǒmen jiā gè Wēixìn ba.', english: "Let's add each other on WeChat." },
      { chinese: '你有什么爱好？', pinyin: 'Nǐ yǒu shénme àihào?', english: 'What are your hobbies?' },
    ],
    tip: "Exchanging WeChat (微信) contact info is the standard way to stay in touch in China. It's used for everything from messaging to payments to business."
  },
  {
    id: 'at-work',
    situation: 'At work or in a meeting',
    emoji: '💼',
    vocabulary: [
      { character: '会议', pinyin: 'huìyì', english: 'meeting / conference' },
      { character: '报告', pinyin: 'bàogào', english: 'report / presentation' },
      { character: '截止日期', pinyin: 'jiézhǐ rìqī', english: 'deadline' },
      { character: '项目', pinyin: 'xiàngmù', english: 'project' },
      { character: '客户', pinyin: 'kèhù', english: 'client / customer' },
      { character: '同事', pinyin: 'tóngshì', english: 'colleague' },
      { character: '老板', pinyin: 'lǎobǎn', english: 'boss' },
      { character: '出差', pinyin: 'chūchāi', english: 'business trip' },
      { character: '加班', pinyin: 'jiābān', english: 'work overtime' },
      { character: '完成', pinyin: 'wánchéng', english: 'complete / finish' },
    ],
    phrases: [
      { chinese: '这个什么时候要？', pinyin: 'Zhège shénme shíhou yào?', english: 'When do you need this by?' },
      { chinese: '我明白了。', pinyin: 'Wǒ míngbái le.', english: 'I understand.' },
      { chinese: '我来负责这个。', pinyin: 'Wǒ lái fùzé zhège.', english: "I'll take responsibility for this." },
      { chinese: '需要我帮忙吗？', pinyin: 'Xūyào wǒ bāngmáng ma?', english: 'Do you need my help?' },
      { chinese: '我们开个会讨论一下。', pinyin: 'Wǒmen kāi gè huì tǎolùn yīxià.', english: "Let's have a meeting to discuss it." },
      { chinese: '我需要多一点时间。', pinyin: 'Wǒ xūyào duō yīdiǎn shíjiān.', english: 'I need a bit more time.' },
    ],
    tip: "Business cards (名片 míngpiàn) are exchanged with both hands in China. Receiving one with both hands and taking a moment to look at it is considered respectful."
  },
  {
    id: 'public-transport',
    situation: 'Using public transportation',
    emoji: '🚇',
    vocabulary: [
      { character: '地铁', pinyin: 'dìtiě', english: 'subway / metro' },
      { character: '公交车', pinyin: 'gōngjiāochē', english: 'bus' },
      { character: '换乘', pinyin: 'huànchéng', english: 'transfer (lines)' },
      { character: '终点站', pinyin: 'zhōngdiǎnzhàn', english: 'terminal station / last stop' },
      { character: '上车', pinyin: 'shàngchē', english: 'board / get on' },
      { character: '下车', pinyin: 'xiàchē', english: 'get off' },
      { character: '刷卡', pinyin: 'shuākǎ', english: 'swipe card / tap card' },
      { character: '晚点', pinyin: 'wǎndiǎn', english: 'delayed / running late' },
      { character: '拥挤', pinyin: 'yōngjǐ', english: 'crowded' },
      { character: '出口', pinyin: 'chūkǒu', english: 'exit' },
    ],
    phrases: [
      { chinese: '请问这趟车去...吗？', pinyin: 'Qǐngwèn zhè tàng chē qù...ma?', english: 'Excuse me, does this go to...?' },
      { chinese: '在哪一站下车？', pinyin: 'Zài nǎ yī zhàn xiàchē?', english: 'Which stop do I get off at?' },
      { chinese: '需要换乘吗？', pinyin: 'Xūyào huànchéng ma?', english: 'Do I need to transfer?' },
      { chinese: '这里能用手机扫码吗？', pinyin: 'Zhèlǐ néng yòng shǒujī sǎomǎ ma?', english: 'Can I pay with my phone here?' },
      { chinese: '还有几站？', pinyin: 'Hái yǒu jǐ zhàn?', english: 'How many stops are left?' },
      { chinese: '我在哪里买票？', pinyin: 'Wǒ zài nǎlǐ mǎi piào?', english: 'Where do I buy a ticket?' },
    ],
    tip: "Chinese subway systems are modern and efficient. Download apps like 高德地图 (Gaode Maps) or 百度地图 (Baidu Maps) for navigation. Many cities allow mobile payments directly at the gate."
  },
  {
    id: 'emergency',
    situation: 'Emergency situations',
    emoji: '🚨',
    vocabulary: [
      { character: '救命', pinyin: 'jiùmìng', english: 'Help! / Save me!' },
      { character: '警察', pinyin: 'jǐngchá', english: 'police' },
      { character: '医院', pinyin: 'yīyuàn', english: 'hospital' },
      { character: '救护车', pinyin: 'jiùhùchē', english: 'ambulance' },
      { character: '失窃', pinyin: 'shīqiè', english: 'theft / stolen' },
      { character: '受伤', pinyin: 'shòushāng', english: 'injured / hurt' },
      { character: '护照', pinyin: 'hùzhào', english: 'passport' },
      { character: '大使馆', pinyin: 'dàshǐguǎn', english: 'embassy' },
      { character: '火', pinyin: 'huǒ', english: 'fire' },
      { character: '帮帮我', pinyin: 'bāng bāng wǒ', english: 'Please help me' },
    ],
    phrases: [
      { chinese: '救命！', pinyin: 'Jiùmìng!', english: 'Help!' },
      { chinese: '请叫救护车！', pinyin: 'Qǐng jiào jiùhùchē!', english: 'Please call an ambulance!' },
      { chinese: '我的护照丢了。', pinyin: 'Wǒ de hùzhào diū le.', english: 'My passport is lost.' },
      { chinese: '我被偷了。', pinyin: 'Wǒ bèi tōu le.', english: "I've been robbed." },
      { chinese: '请带我去医院。', pinyin: 'Qǐng dài wǒ qù yīyuàn.', english: 'Please take me to the hospital.' },
      { chinese: '我需要帮助。', pinyin: 'Wǒ xūyào bāngzhù.', english: 'I need help.' },
    ],
    tip: "Emergency numbers in China: Police 110, Fire 119, Ambulance 120. The China Tourism Helpline is 12301 and has English support."
  },
  {
    id: 'social-situations',
    situation: 'Social situations & making friends',
    emoji: '🎉',
    vocabulary: [
      { character: '聚会', pinyin: 'jùhuì', english: 'gathering / party' },
      { character: '干杯', pinyin: 'gānbēi', english: 'cheers / bottoms up' },
      { character: '聊天', pinyin: 'liáotiān', english: 'chat / have a conversation' },
      { character: '开玩笑', pinyin: 'kāi wánxiào', english: 'joke / kid around' },
      { character: '有意思', pinyin: 'yǒu yìsi', english: 'interesting / fun' },
      { character: '约', pinyin: 'yuē', english: 'make plans / meet up' },
      { character: '好久不见', pinyin: 'hǎo jiǔ bú jiàn', english: 'long time no see' },
      { character: '保持联系', pinyin: 'bǎochí liánxì', english: 'stay in touch' },
      { character: '下次', pinyin: 'xià cì', english: 'next time' },
      { character: '随便', pinyin: 'suíbiàn', english: 'whatever / as you like' },
    ],
    phrases: [
      { chinese: '好久不见！最近怎么样？', pinyin: 'Hǎo jiǔ bú jiàn! Zuìjìn zěnmeyàng?', english: "Long time no see! How have you been?" },
      { chinese: '下次一起吃饭吧。', pinyin: 'Xià cì yīqǐ chīfàn ba.', english: "Let's eat together next time." },
      { chinese: '你有空吗？', pinyin: 'Nǐ yǒu kòng ma?', english: 'Are you free?' },
      { chinese: '干杯！', pinyin: 'Gānbēi!', english: 'Cheers!' },
      { chinese: '随便，你决定吧。', pinyin: 'Suíbiàn, nǐ juédìng ba.', english: "Whatever, you decide." },
      { chinese: '我请客！', pinyin: 'Wǒ qǐngkè!', english: "It's my treat!" },
    ],
    tip: "Fighting over the bill (抢着付钱 qiǎngzhe fù qián) is common in China — it's a gesture of generosity. The phrase 我请客 (wǒ qǐngkè) means 'It's my treat!'"
  },
]

export function getLessonById(id: string): TinyLesson | undefined {
  return tinyLessons.find(l => l.id === id)
}
