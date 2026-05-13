export interface SlangTerm {
  term: string
  explanation: string
}

export interface ConversationMessage {
  speaker: string
  chinese: string
  pinyin: string
  english: string
  slangTerms?: SlangTerm[]
}

export interface SlangConversation {
  id: string
  title: string
  emoji: string
  setting: string
  messages: ConversationMessage[]
}

export const slangConversations: SlangConversation[] = [
  {
    id: 'street-food',
    title: 'Street Food Stall',
    emoji: '🥞',
    setting: 'A night market in Beijing. A couple stops at a jianbing (savory crepe) stall.',
    messages: [
      {
        speaker: 'Li Wei (Vendor)',
        chinese: '来来来！吃煎饼果子吗？新鲜的！',
        pinyin: 'Lái lái lái! Chī jiānbing guǒzi ma? Xīnxiān de!',
        english: 'Come, come, come! Want some jianbing? Fresh ones!',
        slangTerms: [{ term: '来来来', explanation: 'Vendors shout this to attract customers — like "step right up!"' }]
      },
      {
        speaker: 'Xiao Mei (Customer)',
        chinese: '来一个！加鸡蛋，要脆的那种。',
        pinyin: 'Lái yī ge! Jiā jīdàn, yào cuì de nà zhǒng.',
        english: 'One please! Add an egg, the crispy kind.',
      },
      {
        speaker: 'Li Wei',
        chinese: '没问题！你辣的行吗？',
        pinyin: 'Méi wèntí! Nǐ là de xíng ma?',
        english: 'No problem! Can you handle it spicy?',
        slangTerms: [{ term: '行', explanation: '行 (xíng) here means "OK/can do" — very common in spoken Mandarin' }]
      },
      {
        speaker: 'Xiao Mei',
        chinese: '行行行，多加点辣！',
        pinyin: 'Xíng xíng xíng, duō jiā diǎn là!',
        english: 'Yes yes yes, extra spicy!',
      },
      {
        speaker: 'Li Wei',
        chinese: '好嘞！一共八块。',
        pinyin: 'Hǎo lei! Yīgòng bā kuài.',
        english: "Got it! Eight yuan total.",
        slangTerms: [
          { term: '好嘞', explanation: '好嘞 (hǎo lei) is a Beijing dialect expression meaning "got it/sure thing!" — more enthusiastic than just 好' },
          { term: '块', explanation: '块 (kuài) is colloquial for yuan (¥), like saying "bucks" instead of "dollars"' }
        ]
      },
      {
        speaker: 'Xiao Mei',
        chinese: '微信收款吗？',
        pinyin: 'Wēixìn shōukuǎn ma?',
        english: 'Do you accept WeChat Pay?',
      },
      {
        speaker: 'Li Wei',
        chinese: '当然啦！扫这个。',
        pinyin: 'Dāngrán la! Sǎo zhège.',
        english: 'Of course! Scan this QR code.',
        slangTerms: [{ term: '扫', explanation: '扫 (sǎo) literally means "sweep" but colloquially means "scan" (a QR code)' }]
      },
    ]
  },
  {
    id: 'friends-catching-up',
    title: 'Friends Catching Up',
    emoji: '☕',
    setting: 'Two college friends run into each other at a coffee shop after a long time.',
    messages: [
      {
        speaker: 'Zhang Hao',
        chinese: '哇，好久不见！你最近咋样？',
        pinyin: 'Wā, hǎo jiǔ bú jiàn! Nǐ zuìjìn zǎ yàng?',
        english: 'Wow, long time no see! How have you been lately?',
        slangTerms: [{ term: '咋样', explanation: '咋样 (zǎ yàng) is colloquial for 怎么样 (how are you/how is it) — very casual, used between close friends' }]
      },
      {
        speaker: 'Lin Na',
        chinese: '还不是老样子，就那样嘛。你呢？',
        pinyin: 'Hái bú shì lǎo yàngzi, jiù nà yàng ma. Nǐ ne?',
        english: 'Same old same old. And you?',
        slangTerms: [{ term: '老样子', explanation: '老样子 (lǎo yàngzi) = "same as always" — a humble way to say nothing much has changed' }]
      },
      {
        speaker: 'Zhang Hao',
        chinese: '最近超忙，天天加班，累死了。',
        pinyin: 'Zuìjìn chāo máng, tiāntiān jiābān, lèi sǐ le.',
        english: "Super busy lately, working overtime every day, I'm dead tired.",
        slangTerms: [
          { term: '超', explanation: '超 (chāo) = "super/ultra" — colloquial intensifier, like saying "super busy" instead of "very busy"' },
          { term: '累死了', explanation: '累死了 (lèi sǐ le) literally "tired to death" — common hyperbolic expression meaning exhausted' }
        ]
      },
      {
        speaker: 'Lin Na',
        chinese: '哎哟，那可得好好休息啊。工资涨了没？',
        pinyin: 'Āiyō, nà kě děi hǎohao xiūxi a. Gōngzī zhǎng le méi?',
        english: 'Oh wow, you need to rest properly. Did you get a pay raise?',
        slangTerms: [{ term: '哎哟', explanation: '哎哟 (āiyō) — an expression of surprise, sympathy, or mild pain. Like "oh wow" or "ow"' }]
      },
      {
        speaker: 'Zhang Hao',
        chinese: '别提了！说好涨的，老板又变卦了。',
        pinyin: 'Bié tí le! Shuō hǎo zhǎng de, lǎobǎn yòu biàn guà le.',
        english: "Don't even mention it! They said they would, but the boss went back on his word.",
        slangTerms: [
          { term: '别提了', explanation: '别提了 (bié tí le) = "don\'t even mention it" — used when something is too frustrating/embarrassing to talk about' },
          { term: '变卦', explanation: '变卦 (biàn guà) = "go back on a promise/change one\'s mind" — often used when someone reverses a decision' }
        ]
      },
      {
        speaker: 'Lin Na',
        chinese: '坑啊！要不要考虑换个地方？',
        pinyin: 'Kēng a! Yào bú yào kǎolǜ huàn gè dìfāng?',
        english: "That's terrible! Have you considered changing jobs?",
        slangTerms: [{ term: '坑', explanation: '坑 (kēng) literally means "pit/hole" but slang for "a rip-off/scam/terrible situation." Very common in modern Mandarin' }]
      },
    ]
  },
  {
    id: 'coworkers-lunch',
    title: 'Coworkers at Lunch',
    emoji: '🍱',
    setting: "Office cafeteria in Shanghai. Two colleagues decide where to eat during lunch break.",
    messages: [
      {
        speaker: 'Wang Fang',
        chinese: '今天吃啥？食堂还是出去？',
        pinyin: 'Jīntiān chī sha? Shítáng háishi chūqù?',
        english: "What are we eating today? Cafeteria or go out?",
        slangTerms: [{ term: '吃啥', explanation: '吃啥 (chī sha) is colloquial for 吃什么 (what to eat) — dropping 什 and shortening 么 to just a sound' }]
      },
      {
        speaker: 'Chen Bo',
        chinese: '食堂今天是番茄炒蛋，不行不行。',
        pinyin: 'Shítáng jīntiān shì fānqié chǎodàn, bù xíng bù xíng.',
        english: "Today's cafeteria is tomato and eggs, no way.",
        slangTerms: [{ term: '不行不行', explanation: '不行不行 (bù xíng bù xíng) — repeating for emphasis: "absolutely not/no way"' }]
      },
      {
        speaker: 'Wang Fang',
        chinese: '那去楼下那家沙县？便宜实惠。',
        pinyin: 'Nà qù lóuxià nà jiā Shāxiàn? Piányí shíhuì.',
        english: "Then the Shaxian place downstairs? Cheap and good value.",
        slangTerms: [
          { term: '沙县', explanation: '沙县小吃 (Shāxiàn xiǎochī) is a famous chain of cheap Chinese restaurants from Fujian province — ubiquitous in Chinese cities' },
          { term: '实惠', explanation: '实惠 (shíhuì) = good value for money, practical and affordable' }
        ]
      },
      {
        speaker: 'Chen Bo',
        chinese: '行啊，我要拌面加卤蛋。对了，下午三点有个会，你知道吗？',
        pinyin: 'Xíng a, wǒ yào bàn miàn jiā lǔdàn. Duìle, xiàwǔ sān diǎn yǒu gè huì, nǐ zhīdào ma?',
        english: "Sure, I want noodles with marinated egg. By the way, there's a meeting at 3pm, did you know?",
        slangTerms: [{ term: '对了', explanation: '对了 (duìle) = "oh right / by the way" — used to introduce a new topic you just remembered' }]
      },
      {
        speaker: 'Wang Fang',
        chinese: '什么？老板没跟我说啊！又临时开会？',
        pinyin: 'Shénme? Lǎobǎn méi gēn wǒ shuō a! Yòu línshí kāihuì?',
        english: "What? The boss didn't tell me! Another last-minute meeting?",
        slangTerms: [{ term: '临时', explanation: '临时 (línshí) = last-minute / impromptu / temporary — 临时开会 is a last-minute meeting called without warning' }]
      },
      {
        speaker: 'Chen Bo',
        chinese: '对，就这样。习惯就好。',
        pinyin: 'Duì, jiù zhèyàng. Xíguàn jiù hǎo.',
        english: "Yep, just like that. You'll get used to it.",
        slangTerms: [{ term: '习惯就好', explanation: '习惯就好 (xíguàn jiù hǎo) = "you\'ll get used to it" — resigned acceptance of an unpleasant situation' }]
      },
    ]
  },
  {
    id: 'shopping-clothes',
    title: 'Shopping for Clothes',
    emoji: '👕',
    setting: 'A clothing store in Guangzhou. A shopper browses with a helpful (pushy) shop assistant.',
    messages: [
      {
        speaker: 'Shop Assistant',
        chinese: '美女，进来看看呀！新款刚到！',
        pinyin: 'Měinǚ, jìnlái kànkan ya! Xīnkuǎn gāng dào!',
        english: 'Hey beautiful, come in and take a look! New arrivals just in!',
        slangTerms: [{ term: '美女', explanation: '美女 (měinǚ) literally "beautiful woman" but used casually to address any young female customer — flattery to attract buyers' }]
      },
      {
        speaker: 'Customer',
        chinese: '这件多少钱？',
        pinyin: 'Zhè jiàn duōshaoqián?',
        english: 'How much is this one?',
      },
      {
        speaker: 'Shop Assistant',
        chinese: '原价三百，现在打七折，两百一。',
        pinyin: 'Yuánjià sānbǎi, xiànzài dǎ qī zhé, liǎngbǎi yī.',
        english: 'Original price 300, now 30% off — 210 yuan.',
        slangTerms: [{ term: '打七折', explanation: '打折 (dǎzhé) = discount. 七折 = 70% OF the original price (not 70% off!) — Chinese discounts work differently from Western ones' }]
      },
      {
        speaker: 'Customer',
        chinese: '能便宜点吗？我买两件。',
        pinyin: 'Néng piányí diǎn ma? Wǒ mǎi liǎng jiàn.',
        english: "Can you go a bit cheaper? I'll buy two.",
      },
      {
        speaker: 'Shop Assistant',
        chinese: '两件的话，一件一百八，行不行？',
        pinyin: 'Liǎng jiàn dehuà, yī jiàn yībǎi bā, xíng bù xíng?',
        english: 'If you buy two, 180 each — deal?',
        slangTerms: [{ term: '行不行', explanation: '行不行 (xíng bù xíng) = "will that work / is that OK?" — a very common way to propose a deal or ask for approval' }]
      },
      {
        speaker: 'Customer',
        chinese: '成交！有没有其他颜色？',
        pinyin: 'Chéngjiao! Yǒu méiyǒu qítā yánsè?',
        english: "Deal! Are there other colors?",
        slangTerms: [{ term: '成交', explanation: '成交 (chéngjiao) = "deal!" — used when both parties agree on a price, like sealing a bargain' }]
      },
    ]
  },
  {
    id: 'asking-directions',
    title: 'Asking Directions in Chengdu',
    emoji: '🐼',
    setting: 'A street in Chengdu. A foreign tourist asks a friendly local auntie for help finding the Giant Panda Base.',
    messages: [
      {
        speaker: 'David (Tourist)',
        chinese: '不好意思，请问成都大熊猫繁育研究基地怎么走？',
        pinyin: 'Bù hǎo yìsi, qǐngwèn Chéngdū Dà Xióngmāo Fányù Yánjiū Jīdì zěnme zǒu?',
        english: 'Excuse me, how do I get to the Chengdu Giant Panda Breeding Research Base?',
        slangTerms: [{ term: '不好意思', explanation: '不好意思 (bù hǎo yìsi) = "excuse me / sorry to bother you" — literally "I feel embarrassed/awkward"' }]
      },
      {
        speaker: 'Auntie',
        chinese: '哟，那可远呢！你坐地铁吧，方便。',
        pinyin: 'Yō, nà kě yuǎn ne! Nǐ zuò dìtiě ba, fāngbiàn.',
        english: 'Oh! That\'s quite far! Take the subway, it\'s convenient.',
        slangTerms: [
          { term: '哟', explanation: '哟 (yō) — an exclamation of mild surprise, like "oh!" Often used by older women' },
          { term: '可远呢', explanation: '可...呢 is an emphatic pattern: 可远呢 = "it\'s quite far indeed!"' }
        ]
      },
      {
        speaker: 'David',
        chinese: '坐哪条线？',
        pinyin: 'Zuò nǎ tiáo xiàn?',
        english: 'Which line?',
      },
      {
        speaker: 'Auntie',
        chinese: '先坐三号线到动物园站，再换四号线，熊猫基地站下。',
        pinyin: 'Xiān zuò sān hào xiàn dào dòngwùyuán zhàn, zài huàn sì hào xiàn, xióngmāo jīdì zhàn xià.',
        english: 'First take Line 3 to Zoo Station, then transfer to Line 4, get off at Panda Base Station.',
      },
      {
        speaker: 'David',
        chinese: '大概要多久？',
        pinyin: 'Dàgài yào duō jiǔ?',
        english: 'About how long will it take?',
        slangTerms: [{ term: '大概', explanation: '大概 (dàgài) = "approximately / roughly / about" — very common in everyday speech for estimates' }]
      },
      {
        speaker: 'Auntie',
        chinese: '四十分钟左右吧。早点去！熊猫上午最活跃。',
        pinyin: 'Sìshí fēnzhōng zuǒyòu ba. Zǎo diǎn qù! Xióngmāo shàngwǔ zuì huóyuè.',
        english: 'About 40 minutes or so. Go early! Pandas are most active in the morning.',
        slangTerms: [{ term: '左右', explanation: '左右 (zuǒyòu) literally "left-right" but means "approximately / thereabouts" — 四十分钟左右 = "about 40 minutes"' }]
      },
    ]
  },
]
