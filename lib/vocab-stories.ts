export interface StoryWord {
  word: string
  pinyin: string
  english: string
  startIndex: number
  endIndex: number
}

export interface VocabStory {
  block: number
  title: string
  titleEnglish: string
  text: string
  pinyin: string
  translation: string
}

export const vocabStories: VocabStory[] = [
  {
    block: 1,
    title: '小明和他的朋友们',
    titleEnglish: 'Xiao Ming and His Friends',
    text: '小明是一个好人。他来我家看我，说："你好！我们去吃饭吧。"我说："好啊！"这家餐厅很大，菜很好。我们都很高兴。',
    pinyin: 'Xiǎo Míng shì yī gè hǎo rén. Tā lái wǒ jiā kàn wǒ, shuō: "Nǐhǎo! Wǒmen qù chīfàn ba." Wǒ shuō: "Hǎo a!" Zhè jiā cāntīng hěn dà, cài hěn hǎo. Wǒmen dōu hěn gāoxìng.',
    translation: 'Xiao Ming is a good person. He came to my home to see me and said: "Hello! Let\'s go eat." I said: "Great!" The restaurant was big, and the food was good. We were all very happy.'
  },
  {
    block: 2,
    title: '买东西',
    titleEnglish: 'Shopping',
    text: '"这个多少钱？"王小姐问。"三百元，"老板说。"什么？太贵了！二百五十行吗？"老板说："二百八十，不能再少了。"王小姐买了两个，高高兴兴地走了。',
    pinyin: '"Zhège duōshaoqián?" Wáng xiǎojiě wèn. "Sānbǎi yuán," lǎobǎn shuō. "Shénme? Tài guì le! Liǎngbǎi wǔshí xíng ma?" Lǎobǎn shuō: "Liǎngbǎi bāshí, bù néng zài shǎo le." Wáng xiǎojiě mǎi le liǎng gè, gāogāoxìngxìng de zǒu le.',
    translation: '"How much is this?" Miss Wang asked. "Three hundred yuan," the boss said. "What? Too expensive! Will 250 do?" The boss said: "280, can\'t go lower." Miss Wang bought two and left happily.'
  },
  {
    block: 3,
    title: '忙碌的一天',
    titleEnglish: 'A Busy Day',
    text: '今天早上六点，小李起床了。上午九点，他在学校上课。中午十二点，他吃了午饭。下午三点，他有一个考试。晚上八点，他终于回家了。他告诉妈妈："今天太忙了！明天我要好好休息。"',
    pinyin: "Jīntiān zǎoshang liù diǎn, Xiǎo Lǐ qǐchuáng le. Shàngwǔ jiǔ diǎn, tā zài xuéxiào shàngkè. Zhōngwǔ shí'èr diǎn, tā chī le wǔfàn. Xiàwǔ sān diǎn, tā yǒu yī gè kǎoshì. Wǎnshang bā diǎn, tā zhōngyú huíjiā le.",
    translation: 'Today at 6am, Xiao Li woke up. At 9am, he was at school in class. At noon, he ate lunch. At 3pm, he had an exam. At 8pm, he finally got home. He told his mom: "Today was so busy! Tomorrow I want to rest properly."'
  },
  {
    block: 4,
    title: '美食家小王',
    titleEnglish: 'Foodie Xiao Wang',
    text: '小王非常喜欢吃东西。今天他去了一家有名的餐厅。他喝了茶，点了米饭和两个菜。服务员说今天的鱼很好吃。"我还要一碗面条，"小王说，"我很饿！"吃完了，他叫了买单，打包了剩下的菜。',
    pinyin: 'Xiǎo Wáng fēicháng xǐhuān chī dōngxi. Jīntiān tā qù le yī jiā yǒumíng de cāntīng. Tā hē le chá, diǎn le mǐfàn hé liǎng gè cài. Fúwùyuán shuō jīntiān de yú hěn hǎochī.',
    translation: 'Xiao Wang loves eating. Today he went to a famous restaurant. He drank tea and ordered rice and two dishes. The waiter said today\'s fish was delicious. "I also want a bowl of noodles," Xiao Wang said, "I\'m hungry!" After eating, he asked for the bill and packed up the leftovers.'
  },
  {
    block: 5,
    title: '我的新家',
    titleEnglish: 'My New Home',
    text: '我的新家很大。门口右边有一张桌子，上面放了一盆花。客厅里面有沙发和电视。厨房在左边，卫生间在右边，中间是客厅。楼上有两个房间，床很舒服。朋友来了，我说："欢迎来我家！"',
    pinyin: 'Wǒ de xīn jiā hěn dà. Ménkǒu yòubiān yǒu yī zhāng zhuōzi, shàngmiàn fàng le yī pén huā. Kètīng lǐmiàn yǒu shāfā hé diànshì.',
    translation: 'My new home is big. To the right of the entrance is a table with a flower pot on top. Inside the living room there\'s a sofa and TV. The kitchen is on the left, the bathroom on the right, with the living room in the middle. Upstairs there are two bedrooms, and the beds are comfortable. When friends come, I say: "Welcome to my home!"'
  },
  {
    block: 6,
    title: '努力的学生',
    titleEnglish: 'The Hardworking Student',
    text: '陈明是一个好学生。他每天上课认真听讲，下课以后做作业。老师布置的问题，他都认真回答。他不懂的时候，就问老师。考试前，他认真复习和练习。老师说："你真的很努力，明白了很多！"',
    pinyin: 'Chén Míng shì yī gè hǎo xuésheng. Tā měitiān shàngkè rènzhēn tīngjiǎng, xiàkè yǐhòu zuò zuòyè.',
    translation: 'Chen Ming is a good student. He listens carefully in every class and does homework after class. He answers all the questions the teacher assigns. When he doesn\'t understand, he asks the teacher. Before exams, he reviews and practices carefully. The teacher says: "You really work hard and understand so much!"'
  },
  {
    block: 7,
    title: '大家庭聚会',
    titleEnglish: 'Family Gathering',
    text: '今天是周末，我们全家在一起。爸爸、妈妈、哥哥、姐姐都来了。我的女朋友也来了，大家第一次认识她。哥哥介绍说："这是我弟弟的女朋友，大家认识一下！"大家都很高兴，说喜欢她，她也喜欢我们家。',
    pinyin: 'Jīntiān shì zhōumò, wǒmen quánjiā zài yīqǐ. Bàba, māma, gēge, jiějie dōu lái le.',
    translation: 'Today is the weekend and the whole family is together. Dad, mom, older brother, and older sister all came. My girlfriend came too, and everyone met her for the first time. My brother introduced her: "This is my younger brother\'s girlfriend, everyone say hello!" Everyone was happy, said they liked her, and she liked our family too.'
  },
  {
    block: 8,
    title: '周末的早晨',
    titleEnglish: 'Weekend Morning',
    text: '周末早上，我慢慢走出家门，去公园跑步。我先跑了三十分钟，然后走回家。路上，我看见邻居。"你去哪儿？"他问。"刚跑步回来，"我说。"快点回家，今天要下雨，"他说。我马上快走，进了家门。',
    pinyin: 'Zhōumò zǎoshang, wǒ màn màn zǒu chū jiāmén, qù gōngyuán pǎobù.',
    translation: 'On the weekend morning, I slowly walked out of the house and went to the park to run. I ran for 30 minutes, then walked home. On the way, I saw my neighbor. "Where are you going?" he asked. "Just coming back from running," I said. "Get home quick, it\'s going to rain today," he said. I walked fast right away and went inside.'
  },
  {
    block: 9,
    title: '第一次坐地铁',
    titleEnglish: 'Taking the Subway for the First Time',
    text: '我来北京的第一天，要坐地铁去公司。我看了地图，找到了地铁站。我不知道在哪里买票，就问旁边的人。他告诉我怎么换乘，在哪一站下车。三十分钟后，我到了。虽然有点堵，但比出租车快多了！',
    pinyin: 'Wǒ lái Běijīng de dì yī tiān, yào zuò dìtiě qù gōngsī.',
    translation: 'On my first day in Beijing, I needed to take the subway to the office. I looked at the map and found the subway station. I didn\'t know where to buy a ticket, so I asked someone nearby. They told me how to transfer and which stop to get off at. 30 minutes later, I arrived. Although it was a bit crowded, it was much faster than a taxi!'
  },
  {
    block: 10,
    title: '去看医生',
    titleEnglish: 'Going to the Doctor',
    text: '今天我感觉不舒服，头疼，发烧，还咳嗽。妈妈说："你要去看医生！"我们去了医院。医生检查了我的身体，说："你感冒了，要好好休息，多喝水。"他给了我药，叫我吃三天。现在我在家休息，感觉好多了。',
    pinyin: 'Jīntiān wǒ gǎnjué bù shūfu, tóuténg, fāshāo, hái késou.',
    translation: "Today I felt unwell — headache, fever, and coughing too. Mom said: 'You need to see a doctor!' We went to the hospital. The doctor checked my body and said: 'You have a cold, you need to rest well and drink lots of water.' He gave me medicine and told me to take it for three days. Now I'm resting at home and feeling much better."
  },
  {
    block: 11,
    title: '手机不见了',
    titleEnglish: 'Lost Phone',
    text: '今天我的手机不见了！我到处找，找不到。我给自己打了个电话，听见振动声。原来手机在床下面！我松了口气。我赶紧充电，然后发短信告诉朋友："对不起，刚才没有回复，手机找不到了。现在找到了！"',
    pinyin: 'Jīntiān wǒ de shǒujī bú jiàn le! Wǒ dàochù zhǎo, zhǎo bù dào.',
    translation: 'Today my phone was missing! I looked everywhere but couldn\'t find it. I called my own number and heard it vibrating. Turns out the phone was under the bed! I breathed a sigh of relief. I quickly charged it, then sent a text telling my friend: "Sorry, I couldn\'t reply earlier, I lost my phone. Found it now!"'
  },
  {
    block: 12,
    title: '今天的天气',
    titleEnglish: "Today's Weather",
    text: '早上，天气很好，太阳出来了，我很高兴。我没带伞就出门了。下午，天阴了，风也大了。突然下起了大雨！我全身都湿了。晚上，气温降了，变得很冷。妈妈说："明天要穿厚一点的衣服！"',
    pinyin: 'Zǎoshang, tiānqì hěn hǎo, tàiyáng chūlái le, wǒ hěn gāoxìng.',
    translation: 'In the morning the weather was great, the sun came out and I was happy. I left without an umbrella. In the afternoon it got overcast and windy. Suddenly it started raining heavily! I got completely soaked. In the evening the temperature dropped and it got cold. Mom said: "Tomorrow you need to wear thicker clothes!"'
  },
  {
    block: 13,
    title: '周末逛街',
    titleEnglish: 'Weekend Shopping Trip',
    text: '周末，我和朋友去商场买衣服。我看上了一件红色的外套，问："这个多少钱？"销售员说："原价五百，现在打八折，四百元。"我觉得有点贵，说："能便宜一点吗？"她说："这已经是最低价了。"我用信用卡付款，买了一件新衣服。',
    pinyin: 'Zhōumò, wǒ hé péngyou qù shāngchǎng mǎi yīfu.',
    translation: 'On the weekend, my friend and I went to a mall to buy clothes. I liked a red jacket and asked: "How much is this?" The saleswoman said: "Original price 500, now 20% off, 400 yuan." I thought it was a bit expensive and said: "Can you make it cheaper?" She said: "This is already the lowest price." I paid by credit card and bought a new item of clothing.'
  },
  {
    block: 14,
    title: '新邻居',
    titleEnglish: 'The New Neighbor',
    text: '昨天我们来了一个新邻居。我去敲门说："你好！欢迎来这里。我叫李明，住在你旁边。"他说："谢谢！我叫王强。很高兴认识你。需要帮忙吗？"我说："不客气，有什么需要随时问我。"他说："对不起，问一下，附近有超市吗？"我告诉了他，我们成了好朋友。',
    pinyin: 'Zuótiān wǒmen lái le yī gè xīn línjū.',
    translation: 'Yesterday a new neighbor moved in. I went to knock on the door and said: "Hello! Welcome here. My name is Li Ming, I live next door to you." He said: "Thank you! My name is Wang Qiang. Nice to meet you. Need any help?" I said: "You\'re welcome, ask me anytime you need anything." He said: "Sorry to bother you, but is there a supermarket nearby?" I told him, and we became good friends.'
  },
  {
    block: 15,
    title: '考试的心情',
    titleEnglish: 'Feelings About the Exam',
    text: '明天有一个重要的考试，我很担心。我觉得自己没准备好，很害怕。朋友看到了，问："你怎么了，看起来很难过。"我说："我担心考不好。"她说："别害怕！你已经复习了那么多，应该没问题。相信自己！"听了她的话，我感觉好多了，有信心了。',
    pinyin: 'Míngtiān yǒu yī gè zhòngyào de kǎoshì, wǒ hěn dānxīn.',
    translation: 'Tomorrow there\'s an important exam and I\'m very worried. I feel like I haven\'t prepared enough and I\'m scared. My friend noticed and asked: "What\'s wrong, you look sad." I said: "I\'m worried I won\'t do well." She said: "Don\'t be afraid! You\'ve reviewed so much already, it should be fine. Believe in yourself!" After hearing her words, I felt much better and more confident.'
  },
  {
    block: 16,
    title: '城市探索',
    titleEnglish: 'Exploring the City',
    text: '今天是我来上海的第一天。早上，我去银行换了一些钱，然后去了图书馆看书。下午，我去了一个公园，公园附近有一家很有名的咖啡馆。晚上，我去看了一部电影。上海是一个大城市，人很多，很热闹。我很喜欢这里！',
    pinyin: 'Jīntiān shì wǒ lái Shànghǎi de dì yī tiān.',
    translation: 'Today is my first day in Shanghai. In the morning, I went to the bank to exchange some money, then went to the library to read. In the afternoon, I went to a park; near the park was a famous café. In the evening, I went to watch a movie. Shanghai is a big city, crowded and lively. I really like it here!'
  },
  {
    block: 17,
    title: '健康生活',
    titleEnglish: 'A Healthy Lifestyle',
    text: '我的朋友张伟非常注重健康。他每天早上跑步，周末打篮球或者游泳。他说："运动是我最大的爱好。"他不喜欢打牌，更喜欢爬山。他还经常看书、听音乐放松。他的生活很规律，工作、运动、休息都安排得很好。我也想像他一样！',
    pinyin: 'Wǒ de péngyou Zhāng Wěi fēicháng zhùzhòng jiànkāng.',
    translation: 'My friend Zhang Wei is very health-conscious. He runs every morning and plays basketball or swims on weekends. He says: "Sports are my biggest hobby." He doesn\'t like playing cards, preferring to hike mountains. He also often reads and listens to music to relax. His lifestyle is very regular — work, exercise, and rest are all well-organized. I want to be like him!'
  },
  {
    block: 18,
    title: '买新房子',
    titleEnglish: 'Buying a New House',
    text: '我们找到了一套新房子。房子不大不小，刚好合适。墙是白色的，地板是浅棕色的，很干净漂亮。房间有点长，窗户大，光线很好。妈妈说："旧房子太脏了，这套新的更好！"爸爸说："虽然贵一点，但是值得。"我们都很高兴。',
    pinyin: 'Wǒmen zhǎodào le yī tào xīn fángzi.',
    translation: 'We found a new house. It\'s not too big or too small — just right. The walls are white, the floors are light brown, very clean and pretty. The rooms are somewhat long, with big windows and good lighting. Mom said: "The old house was too dirty, this new one is much better!" Dad said: "Although it\'s a bit expensive, it\'s worth it." We\'re all very happy.'
  },
  {
    block: 19,
    title: '为什么学中文',
    titleEnglish: 'Why Learn Chinese',
    text: '很多人问我为什么学中文。因为我喜欢中国文化，所以我开始学习。虽然中文很难，但是我觉得很有趣。如果你努力，你会学好的。我不只是学语言，也学文化和历史。我已经学了两年了，还在继续。我相信，终于有一天，我能说一口流利的中文！',
    pinyin: 'Hěn duō rén wèn wǒ wèishénme xué Zhōngwén.',
    translation: "Many people ask me why I'm learning Chinese. Because I love Chinese culture, I started learning. Although Chinese is difficult, I find it very interesting. If you work hard, you'll learn it well. I'm not just learning the language, but also the culture and history. I've been studying for two years already and I'm still going. I believe that one day I'll finally be able to speak fluent Chinese!"
  },
  {
    block: 20,
    title: '总算放假了',
    titleEnglish: 'Finally on Holiday',
    text: '这个学期非常累，我天天加班学习，太辛苦了！但是今天终于放假了，我非常高兴。我的计划是：首先好好睡一觉，然后慢慢做我喜欢的事。一般来说，我放假会看电影或者出去玩。朋友说："我们一起出去旅游吧！"我马上同意了。当然，这是我最好的假期！',
    pinyin: 'Zhège xuéqī fēicháng lèi, wǒ tiāntiān jiābān xuéxí, tài xīnkǔ le!',
    translation: 'This semester has been exhausting — studying overtime every day, so tough! But today we\'re finally on holiday and I\'m so happy. My plan is: first sleep well, then slowly do what I love. Generally speaking, on holiday I watch movies or go out to play. My friend said: "Let\'s travel together!" I agreed immediately. Of course, this is my best holiday!'
  },
  {
    block: 21,
    title: '帮妈妈搬家',
    titleEnglish: 'Helping Mom Move',
    text: '上周末，我帮妈妈搬家。我先把大箱子搬出来，放在门口。然后我们把所有东西打包，准备好了就开始搬。我找了一辆大车，把东西都搬进新家。有些家具需要修，我帮她修好了。妈妈说："谢谢你，我要送你一个礼物！"我说："不用，帮你是应该的。"',
    pinyin: 'Shàng zhōumò, wǒ bāng māma bānjiā.',
    translation: 'Last weekend I helped mom move house. First I brought out the big boxes and put them by the door. Then we packed everything up, and once ready we started moving. I found a big truck and moved everything into the new home. Some furniture needed fixing and I fixed it for her. Mom said: "Thank you, I want to give you a gift!" I said: "No need, helping you is what I should do."'
  },
  {
    block: 22,
    title: '找工作',
    titleEnglish: 'Job Hunting',
    text: '我大学毕业了，开始找工作。我投了很多简历，参加了几次面试。第一次面试没有成功，我很失望。但是我没有放弃，继续努力。第二家公司的老板很好，工资也不错。他说："你什么时候可以上班？"我激动地说："我随时可以！"终于，我找到了满意的工作！',
    pinyin: 'Wǒ dàxué bìyè le, kāishǐ zhǎo gōngzuò.',
    translation: "I graduated from university and started job hunting. I submitted many resumes and attended several interviews. The first interview wasn't successful and I was disappointed. But I didn't give up and kept working hard. The second company's boss was very good, and the salary was decent too. He said: \"When can you start work?\" I said excitedly: \"Anytime!\" Finally, I found a satisfying job!"
  },
  {
    block: 23,
    title: '吃火锅',
    titleEnglish: 'Eating Hot Pot',
    text: '朋友约我吃火锅！我们去了一家著名的火锅店，预订了位置。服务员问："要辣的还是不辣的？"我们要了鸳鸯锅，一半辣一半不辣。我们点了饺子、肉、蔬菜。汤汁很香，饺子也很好吃。吃得太多了，够了！"打包吧，"朋友说。我们叫了外卖打包带走，太满足了！',
    pinyin: 'Péngyou yuē wǒ chī huǒguō!',
    translation: 'My friend invited me to eat hot pot! We went to a famous hot pot restaurant and reserved a table. The server asked: "Spicy or not spicy?" We got the combo pot, half spicy half not. We ordered dumplings, meat, and vegetables. The broth was fragrant and the dumplings were delicious. We ate too much — enough! "Let\'s pack it up," my friend said. We packed the leftovers to go — so satisfying!'
  },
  {
    block: 24,
    title: '第一次出国',
    titleEnglish: 'First Time Abroad',
    text: '这是我第一次出国旅游！我准备好了护照和签证，打包了行李。到了机场，过了海关，我感到很兴奋。我预订了一家旅馆，入住的时候有点迷路，但是好心的人帮了我。我参观了很多景点，拍了很多照片，买了很多纪念品。只有一次我找不到路，找了警察帮忙。这次旅游太棒了！',
    pinyin: 'Zhè shì wǒ dì yī cì chūguó lǚyóu!',
    translation: "This is my first time traveling abroad! I prepared my passport and visa, and packed my luggage. At the airport, after going through customs, I was very excited. I had booked a hotel; I got a bit lost checking in, but a kind person helped me. I visited many attractions, took lots of photos, and bought many souvenirs. Only once did I get lost — I found a police officer to help. This trip was amazing!"
  },
  {
    block: 25,
    title: '描述我的朋友',
    titleEnglish: 'Describing My Friend',
    text: '我要介绍我最好的朋友小华。他高高的，头发短短的，脸很帅。他很聪明，学习好，但是一点都不骄傲。他非常勤劳，从来不懒。他很热情，对每个人都很友好。他有时候开玩笑，很幽默。我们认识十年了，他对我最重要的朋友。',
    pinyin: 'Wǒ yào jièshào wǒ zuì hǎo de péngyou Xiǎo Huá.',
    translation: "I want to introduce my best friend Xiao Hua. He's tall, with short hair, and a handsome face. He's very smart, does well in school, but is not arrogant at all. He's extremely hardworking and never lazy. He's very enthusiastic and friendly to everyone. He jokes around sometimes — very funny. We've known each other for ten years; he's the most important friend to me."
  },
  {
    block: 26,
    title: '看电视',
    titleEnglish: 'Watching TV',
    text: '我弟弟最喜欢看电视。他每天看体育节目和娱乐新闻，特别喜欢看足球直播。妈妈说："别只看电视！去看书！"但他说："等一下，这个节目很精彩！"他还喜欢看连续剧和小说改编的电影。有时候，他看搞笑节目，在客厅里大声笑。我有时候和他一起看，但是我更喜欢看新闻和纪录片。',
    pinyin: 'Wǒ dìdi zuì xǐhuān kàn diànshì.',
    translation: 'My younger brother loves watching TV. He watches sports programs and entertainment news every day, especially loves watching live soccer. Mom says: "Don\'t just watch TV! Go read!" But he says: "Just a minute, this program is so exciting!" He also loves watching TV dramas and movies adapted from novels. Sometimes he watches comedy shows and laughs loudly in the living room. I sometimes watch with him, but I prefer news and documentaries.'
  },
  {
    block: 27,
    title: '春节快乐',
    titleEnglish: 'Happy Spring Festival',
    text: '今年春节，我们全家一起过年。妈妈做了很多好吃的，还包了饺子。晚上，我们放了烟火，很漂亮！爸爸给了我和弟弟红包，说："恭喜，新年快乐！万事如意！"我们都说："谢谢，祝您身体健康！"家里很热闹，大家都很开心。这是我们的传统文化，我很爱这个节日。',
    pinyin: 'Jīnnián Chūnjié, wǒmen quánjiā yīqǐ guònián.',
    translation: 'This year for the Spring Festival, the whole family celebrated the New Year together. Mom cooked lots of delicious food and also made dumplings. In the evening we set off fireworks — so beautiful! Dad gave me and my younger brother red envelopes saying: "Congratulations, Happy New Year! May everything go as you wish!" We all said: "Thank you, wishing you good health!" The house was very lively and everyone was happy. This is our traditional culture, and I love this holiday.'
  },
  {
    block: 28,
    title: '毕业了',
    titleEnglish: 'Graduation',
    text: '我终于大学毕业了！这四年，我努力学习，成绩不错，还得到了奖学金。我的专业是计算机，我在一家公司实习了半年，积累了很多经验。我写了简历，申请了好几家公司，终于被一家大公司录取了。老师说："你很有技能，以后一定会成功！"这是我新生活的开始，充满了挑战，我很期待未来。',
    pinyin: 'Wǒ zhōngyú dàxué bìyè le!',
    translation: "I finally graduated from university! Over these four years, I studied hard, got good grades, and even received a scholarship. My major was computer science; I interned at a company for half a year and accumulated lots of experience. I wrote my resume, applied to several companies, and was finally accepted by a big company. My teacher said: 'You have great skills, you'll definitely succeed in the future!' This is the beginning of my new life, full of challenges — I'm excited about the future."
  },
  {
    block: 29,
    title: '爱护环境',
    titleEnglish: 'Protecting the Environment',
    text: '最近，我们城市的空气污染很严重。很多人不注意节约能源，垃圾也不回收。我觉得我们应该保护自然环境。于是我开始行动：出门骑自行车，不用一次性产品，把垃圾分类回收。周末，我去公园帮忙种树。那里有美丽的花草和很多小动物，还有鸟、鱼，甚至看到了一只大熊猫的照片！我们应该保护这个美丽的世界。',
    pinyin: 'Zuìjìn, wǒmen chéngshì de kōngqì wūrǎn hěn yánzhòng.',
    translation: "Recently, air pollution in our city has been very serious. Many people don't pay attention to saving energy, and garbage isn't recycled. I think we should protect the natural environment. So I started taking action: cycling when I go out, not using disposable products, and sorting garbage for recycling. On weekends, I go to the park to help plant trees. There are beautiful flowers and grass and many small animals there — birds, fish, and I even saw a photo of a giant panda! We should protect this beautiful world."
  },
  {
    block: 30,
    title: '我的梦想',
    titleEnglish: 'My Dream',
    text: '每个人都有梦想。我的梦想是成为一名作家。这是一个挑战，但是我决定努力追求。我制定了计划：每天写作，多读书，慢慢积累。我知道可能会失败，但是我选择相信自己，继续前进。生活不是只有工作和钱，还有快乐、自由和幸福。我希望将来的我，可以自由地写作，平静地生活，感谢每一天。终于有一天，我的梦想一定会实现！',
    pinyin: 'Měi gè rén dōu yǒu mèngxiǎng. Wǒ de mèngxiǎng shì chéngwéi yī míng zuòjiā.',
    translation: "Everyone has a dream. My dream is to become a writer. It's a challenge, but I've decided to work hard to pursue it. I made a plan: write every day, read more books, and accumulate slowly. I know I might fail, but I choose to believe in myself and keep moving forward. Life isn't just about work and money — there's also happiness, freedom, and joy. I hope my future self can write freely, live peacefully, and be grateful for every day. One day, my dream will definitely come true!"
  },
]
