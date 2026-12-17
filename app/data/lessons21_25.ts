import { LessonData } from '../types';

export const LESSONS_21_25: Record<number, LessonData> = {
  21: {
    id: 21,
    title: '我把袋子放在桌子上了',
    pinyin: 'Wǒ bǎ dàizi fàng zài zhuōzi shang le',
    subtitle: 'I Put the Bag on the Table — Tôi đặt túi lên bàn rồi',
    showPinyinDefault: true,
    bookMap: [
      {
        bookKey: 'comp',
        book: 'Tổng hợp 1 (初级综合1)',
        lessonLabel: '第21课 — 我把袋子放在桌子上了',
        pages: 'tr. 232–241',
      },
      {
        bookKey: 'listen',
        book: 'Nghe 1 (初级听力1)',
        lessonLabel: '第21课 — 我的照相机找到了',
        pages: 'tr. 108–112',
      },
      {
        bookKey: 'speak',
        book: 'Khẩu ngữ 1 (初级口语1)',
        lessonLabel: '第21课 — 明天最高气温10度',
        pages: 'tr. 215–226',
      },
      {
        bookKey: 'rw',
        book: 'Đọc viết 1 (初级读写1)',
        lessonLabel: '第11课 — 我喜欢吃饺子 (Bài 21–22)',
        pages: 'tr. 65–71',
      },
    ],
    texts: [
      {
        id: 'l21_t1',
        title: '课文一 (Bài khóa 1 — Văn hóa mời khách & AA制)',
        vocab: [
          {
            hanzi: '付钱',
            pinyin: 'fù qián',
            pos: 'v.o.',
            meaning: 'trả tiền',
          },
          { hanzi: '付', pinyin: 'fù', pos: 'v.', meaning: 'trả, thanh toán' },
          {
            hanzi: '国家',
            pinyin: 'guójiā',
            pos: 'n.',
            meaning: 'quốc gia, đất nước',
          },
          {
            hanzi: '自己',
            pinyin: 'zìjǐ',
            pos: 'pron.',
            meaning: 'tự mình, bản thân',
          },
          { hanzi: '做法', pinyin: 'zuòfǎ', pos: 'n.', meaning: 'cách làm' },
          {
            hanzi: 'AA制',
            pinyin: 'AA zhì',
            pos: 'n.',
            meaning: 'chia đều tiền (cưa đôi / Campuchia)',
          },
          {
            hanzi: '年轻人',
            pinyin: 'niánqīng rén',
            pos: 'n.',
            meaning: 'thanh niên, người trẻ',
          },
          {
            hanzi: '年轻',
            pinyin: 'niánqīng',
            pos: 'adj.',
            meaning: 'trẻ tuổi',
          },
          {
            hanzi: '影响',
            pinyin: 'yǐngxiǎng',
            pos: 'v.',
            meaning: 'ảnh hưởng',
          },
          {
            hanzi: '愿意',
            pinyin: 'yuànyi',
            pos: 'aux.',
            meaning: 'bằng lòng, muốn, sẵn lòng',
          },
          {
            hanzi: '大多数',
            pinyin: 'dàduōshù',
            pos: 'n.',
            meaning: 'đa số, phần lớn',
          },
          {
            hanzi: '习惯',
            pinyin: 'xíguàn',
            pos: 'v.',
            meaning: 'quen, tập quen',
          },
        ],
        lines: [
          {
            hanzi:
              '中国人一起吃饭的时候，一般是一个人付钱，这次我请客，下次他请客。',
            pinyin:
              'Zhōngguórén yìqǐ chīfàn de shíhou, yìbān shì yí ge rén fù qián, zhè cì wǒ qǐngkè, xià cì tā qǐngkè.',
            meaning:
              'Khi người Trung Quốc ăn cơm cùng nhau, thông thường là một người trả tiền, lần này tôi mời, lần sau anh ấy mời.',
          },
          {
            hanzi:
              '很多国家跟中国不一样，大家一起喝完咖啡、吃完饭以后，自己付自己的钱。这种做法，中国人叫“AA制”。',
            pinyin:
              'Hěn duō guójiā gēn Zhōngguó bù yíyàng, dàjiā yìqǐ hē wán kāfēi, chī wán fàn yǐhòu, zìjǐ fù zìjǐ de qián. Zhè zhǒng zuòfǎ, Zhōngguórén jiào “AA zhì”.',
            meaning:
              "Nhiều quốc gia không giống Trung Quốc, mọi người uống cà phê, ăn cơm xong thì tự trả phần tiền của mình. Cách làm này người Trung Quốc gọi là 'AA制' (chia đều).",
          },
          {
            hanzi:
              '“AA制”到了中国，对年轻人影响很大，很多年轻人也愿意这么做，但是大多数中国人还不习惯。',
            pinyin:
              '“AA zhì” dào le Zhōngguó, duì niánqīng rén yǐngxiǎng hěn dà, hěn duō niánqīng rén yě yuànyi zhème zuò, dànshì dàduōshù Zhōngguórén hái bù xíguàn.',
            meaning:
              "'AA制' du nhập vào Trung Quốc có ảnh hưởng rất lớn tới giới trẻ, nhiều bạn trẻ cũng sẵn lòng làm như vậy, nhưng đa số người Trung Quốc vẫn chưa quen.",
          },
        ],
        questions: [
          '大家一起吃饭，付钱的时候中国人一般怎么做？你们国家呢？',
          '中国人都习惯AA制吗？',
        ],
      },
      {
        id: 'l21_t2',
        title: '课文二 (Bài khóa 2 — Thanh toán & đóng gói mang về)',
        contextNote: '在饭馆 (Ở nhà hàng)',
        vocab: [
          {
            hanzi: '结账',
            pinyin: 'jié zhàng',
            pos: 'v.o.',
            meaning: 'thanh toán, tính tiền',
          },
          {
            hanzi: '咱们',
            pinyin: 'zánmen',
            pos: 'pron.',
            meaning: 'chúng ta, chúng mình',
          },
          {
            hanzi: '小费',
            pinyin: 'xiǎofèi',
            pos: 'n.',
            meaning: 'tiền boa (tip)',
          },
          {
            hanzi: '这些',
            pinyin: 'zhèxiē',
            pos: 'pron.',
            meaning: 'những cái này',
          },
          {
            hanzi: '打包',
            pinyin: 'dǎ bāo',
            pos: 'v.',
            meaning: 'gói đồ ăn thừa mang về',
          },
          {
            hanzi: '把',
            pinyin: 'bǎ',
            pos: 'prep.',
            meaning: 'đem, lấy (giới từ câu chữ 把)',
          },
          { hanzi: '饭盒', pinyin: 'fànhé', pos: 'n.', meaning: 'hộp cơm' },
          { hanzi: '放', pinyin: 'fàng', pos: 'v.', meaning: 'đặt, để' },
          { hanzi: '袋子', pinyin: 'dàizi', pos: 'n.', meaning: 'túi, bao' },
          {
            hanzi: '零钱',
            pinyin: 'língqián',
            pos: 'n.',
            meaning: 'tiền lẻ, tiền thừa',
          },
          { hanzi: '收', pinyin: 'shōu', pos: 'v.', meaning: 'nhận, thu' },
          {
            hanzi: '所有',
            pinyin: 'suǒyǒu',
            pos: 'adj.',
            meaning: 'tất cả, toàn bộ',
          },
          {
            hanzi: '宾馆',
            pinyin: 'bīnguǎn',
            pos: 'n.',
            meaning: 'khách sạn, nhà khách',
          },
          { hanzi: '酒吧', pinyin: 'jiǔbā', pos: 'n.', meaning: 'quán bar' },
          {
            hanzi: '有的',
            pinyin: 'yǒude',
            pos: 'pron.',
            meaning: 'có cái, một số',
          },
          { hanzi: '清楚', pinyin: 'qīngchu', pos: 'adj.', meaning: 'rõ ràng' },
        ],
        lines: [
          {
            speaker: '林娜',
            hanzi: '服务员，结账！',
            pinyin: 'Fúwùyuán, jié zhàng!',
            meaning: 'Phục vụ ơi, tính tiền!',
          },
          {
            speaker: '服务员',
            hanzi: '一共180块钱。',
            pinyin: 'Yígòng yìbǎi bāshí kuài qián.',
            meaning: 'Tổng cộng 180 tệ ạ.',
          },
          {
            speaker: '林娜',
            hanzi: '咱们六个人AA制，好吗？',
            pinyin: 'Zánmen liù ge rén AA zhì, hǎo ma?',
            meaning: 'Sáu người chúng ta chia đều tiền nhé, được không?',
          },
          {
            speaker: '大家',
            hanzi: '好，每人30，再给点儿小费。',
            pinyin: 'Hǎo, měi rén sānshí, zài gěi diǎnr xiǎofèi.',
            meaning: 'Được, mỗi người 30 tệ, đưa thêm chút tiền boa nữa.',
          },
          {
            speaker: '林娜',
            hanzi: '这些菜请帮我们打包，把饭盒都放在袋子里。',
            pinyin:
              'Zhèxiē cài qǐng bāng wǒmen dǎ bāo, bǎ fànhé dōu fàng zài dàizi li.',
            meaning:
              'Những món này phiền bạn gói mang về giúp chúng tôi, bỏ hết hộp cơm vào trong túi nhé.',
          },
          {
            speaker: '服务员',
            hanzi: '没问题。',
            pinyin: 'Méi wèntí.',
            meaning: 'Không thành vấn đề ạ.',
          },
          {
            speaker: '林娜',
            hanzi: '这是200块钱，零钱不用找了，是小费。',
            pinyin:
              'Zhè shì liǎngbǎi kuài qián, língqián bú yòng zhǎo le, shì xiǎofèi.',
            meaning:
              'Đây là 200 tệ, tiền thừa không cần thối lại đâu, là tiền boa đấy.',
          },
          {
            speaker: '服务员',
            hanzi: '我们不收小费。',
            pinyin: 'Wǒmen bù shōu xiǎofèi.',
            meaning: 'Chúng tôi không nhận tiền boa ạ.',
          },
          {
            speaker: '林娜',
            hanzi: '不收小费？所有的饭馆都不收小费吗？',
            pinyin:
              'Bù shōu xiǎofèi? Suǒyǒu de fànguǎn dōu bù shōu xiǎofèi ma?',
            meaning:
              'Không nhận tiền boa à? Tất cả các nhà hàng đều không nhận tiền boa sao?',
          },
          {
            speaker: '服务员',
            hanzi: '应该是这样吧。',
            pinyin: 'Yīnggāi shì zhèyàng ba.',
            meaning: 'Chắc là như vậy đấy ạ.',
          },
          {
            speaker: '林娜',
            hanzi: '宾馆和酒吧呢？',
            pinyin: 'Bīnguǎn hé jiǔbā ne?',
            meaning: 'Thế còn khách sạn và quán bar thì sao?',
          },
          {
            speaker: '服务员',
            hanzi: '一般也不收，是不是有的地方收，我不太清楚。',
            pinyin:
              'Yìbān yě bù shōu, shì bu shì yǒude dìfang shōu, wǒ bú tài qīngchu.',
            meaning:
              'Thông thường cũng không nhận, còn có nơi nào nhận hay không thì tôi không rõ lắm.',
          },
        ],
        questions: [
          '林娜他们每人付多少钱？',
          '中国饭馆服务员一般收小费吗？你们国家呢？',
        ],
      },
      {
        id: 'l21_t3',
        title: '课文三 (Bài khóa 3 — Để túi đồ lên bàn)',
        vocab: [
          { hanzi: '慢', pinyin: 'màn', pos: 'adj.', meaning: 'chậm, từ từ' },
          { hanzi: '桌子', pinyin: 'zhuōzi', pos: 'n.', meaning: 'cái bàn' },
          { hanzi: '拿', pinyin: 'ná', pos: 'v.', meaning: 'cầm, lấy' },
        ],
        lines: [
          {
            speaker: '林娜',
            hanzi: '日本人都很习惯AA制吗？',
            pinyin: 'Rìběnrén dōu hěn xíguàn AA zhì ma?',
            meaning: 'Người Nhật đều rất quen với việc chia đều tiền à?',
          },
          {
            speaker: '山田',
            hanzi: '当然习惯了。',
            pinyin: 'Dāngrán xíguàn le.',
            meaning: 'Đương nhiên là quen rồi.',
          },
          {
            speaker: '林娜',
            hanzi: '我觉得大多数中国人不太习惯AA制，他们常一个人请客。',
            pinyin:
              'Wǒ juéde dàduōshù Zhōngguórén bú tài xíguàn AA zhì, tāmen cháng yí ge rén qǐngkè.',
            meaning:
              'Tớ thấy đa số người Trung Quốc không quen chia đều lắm, họ thường một người mời khách.',
          },
          {
            speaker: '山田',
            hanzi: '他们经常这次你请客，下次他请客，这样也不错，和AA制一样。',
            pinyin:
              'Tāmen jīngcháng zhè cì nǐ qǐngkè, xià cì tā qǐngkè, zhèyàng yě búcuò, hé AA zhì yíyàng.',
            meaning:
              'Họ thường lần này cậu mời, lần sau anh ấy mời, như vậy cũng hay, giống như chia đều vậy.',
          },
          {
            speaker: '林娜',
            hanzi: '我们也要慢慢习惯中国人的做法。',
            pinyin: 'Wǒmen yě yào mànman xíguàn Zhōngguórén de zuòfǎ.',
            meaning:
              'Chúng ta cũng phải từ từ quen với cách làm của người Trung Quốc.',
          },
          {
            speaker: '山田',
            hanzi: '我看见你打包了，你把东西放在哪儿了？',
            pinyin: 'Wǒ kànjiàn nǐ dǎ bāo le, nǐ bǎ dōngxi fàng zài nǎr le?',
            meaning: 'Tớ thấy cậu gói đồ rồi, cậu để đồ ở đâu thế?',
          },
          {
            speaker: '林娜',
            hanzi: '我把袋子放在旁边的桌子上了，我去拿。',
            pinyin:
              'Wǒ bǎ dàizi fàng zài pángbiān de zhuōzi shang le, wǒ qù ná.',
            meaning:
              'Tớ đặt cái túi lên chiếc bàn bên cạnh rồi, tớ đi lấy đây.',
          },
        ],
        questions: ['日本人习惯AA制吗？', '林娜已经习惯中国人的做法了吗？'],
      },
    ],
    supplementaryVocab: [
      { hanzi: '椅子', pinyin: 'yǐzi', pos: 'n.', meaning: 'cái ghế' },
      { hanzi: '背包', pinyin: 'bēibāo', pos: 'n.', meaning: 'ba lô' },
      { hanzi: '钱包', pinyin: 'qiánbāo', pos: 'n.', meaning: 'ví tiền' },
    ],
    grammar: [
      {
        title: '1. So sánh giống và khác: A 跟（和）B 一样 / 不一样',
        pattern: 'A + 跟（和）+ B + 一样 / 不一样',
        explanation:
          'Dùng để biểu thị hai sự vật giống nhau (一样) hoặc khác nhau (不一样).',
        examples: [
          {
            hanzi: '我的习惯跟他的习惯不一样。',
            pinyin: 'Wǒ de xíguàn gēn tā de xíguàn bù yíyàng.',
            meaning: 'Thói quen của tôi không giống thói quen của anh ấy.',
          },
          {
            hanzi: '这本书跟那本书不一样。',
            pinyin: 'Zhè běn shū gēn nà běn shū bù yíyàng.',
            meaning: 'Cuốn sách này không giống cuốn sách kia.',
          },
          {
            hanzi: '我的兴趣跟她的一样。',
            pinyin: 'Wǒ de xìngqù gēn tā de yíyàng.',
            meaning: 'Sở thích của tôi giống của cô ấy.',
          },
        ],
      },
      {
        title: '2. Câu hỏi trưng cầu ý kiến: ……，好吗？',
        pattern: 'Ý kiến / Đề nghị + ，好吗？',
        explanation:
          "Người nói nêu quan điểm, đề nghị trước rồi dùng '好吗？' để hỏi ý kiến. Đồng ý đáp '好 / 好的 / 好啊 / 行'; nếu từ chối thường nêu lý do chứ không nói thẳng '不好'.",
        examples: [
          {
            hanzi: '我们一起吃饭，好吗？——好啊。',
            pinyin: 'Wǒmen yìqǐ chīfàn, hǎo ma? —— Hǎo a.',
            meaning: 'Chúng ta cùng ăn cơm nhé, được không? — Được chứ.',
          },
          {
            hanzi: '我用一下你的自行车，好吗？——上午不行，我要去一趟书店。',
            pinyin:
              'Wǒ yòng yíxià nǐ de zìxíngchē, hǎo ma? —— Shàngwǔ bù xíng, wǒ yào qù yí tàng shūdiàn.',
            meaning:
              'Tôi dùng xe đạp của bạn một lát được không? — Buổi sáng không được rồi, tôi phải đi hiệu sách một chuyến.',
          },
        ],
      },
      {
        title: '3. Câu chữ “把” (1) chỉ sự thay đổi vị trí',
        pattern: 'S + （不/没/别）+ 把 + O₁ + V + 在 + O₂',
        explanation:
          "Biểu thị thông qua một động tác làm vị trí của tân ngữ O₁ thay đổi và nằm tại vị trí O₂. Phó từ phủ định '不、没、别' đặt trước '把'.",
        examples: [
          {
            hanzi: '我把词典放在桌子上了。',
            pinyin: 'Wǒ bǎ cídiǎn fàng zài zhuōzi shang le.',
            meaning: 'Tôi đặt cuốn từ điển lên trên bàn rồi.',
          },
          {
            hanzi: '我把袋子放在旁边的桌子上了。',
            pinyin: 'Wǒ bǎ dàizi fàng zài pángbiān de zhuōzi shang le.',
            meaning: 'Tôi đặt cái túi lên chiếc bàn bên cạnh rồi.',
          },
          {
            hanzi: '别把自行车放在桌子上。',
            pinyin: 'Bié bǎ zìxíngchē fàng zài zhuōzi shang.',
            meaning: 'Đừng để xe đạp lên bàn.',
          },
        ],
      },
    ],
    hanzi: {
      radicals: [
        {
          radical: '亻',
          name: 'dānrénpáng (Bộ Nhân đứng)',
          examples: '付、们',
        },
        { radical: '贝', name: 'bèizìpáng (Bộ Bối)', examples: '费、贵' },
      ],
      combinations: [
        {
          radical: '亻',
          parts: '亻+寸 / 亻+门 / 亻+故 / 亻+主 / 亻+云 / 亻+便 / 亻+休',
          examples: '付、们、做、住、会、便、休',
        },
        { radical: '贝', parts: '弗+贝 / 中+一+贝', examples: '费、贵' },
      ],
      practiceChars: ['付', '做', '住', '会', '便', '休', '费', '贵'],
    },
    dailyExpressions: [
      {
        hanzi: '这次我请客，下次你请客。',
        pinyin: 'Zhè cì wǒ qǐngkè, xià cì nǐ qǐngkè.',
        meaning: 'Lần này tôi mời, lần sau bạn mời.',
      },
      {
        hanzi: '零钱不用找了。',
        pinyin: 'Língqián bú yòng zhǎo le.',
        meaning: 'Tiền lẻ không cần thối lại đâu.',
      },
    ],
    exercises: [
      {
        question: 'Chọn câu chữ “把” đúng ngữ pháp:',
        options: [
          '我放把手机在背包里了。',
          '我把手机放在背包里了。',
          '我把放在手机背包里了。',
          '我手机把放在背包里了。',
        ],
        answerIndex: 1,
        explanation:
          'Cấu trúc câu chữ 把 (1): Chủ ngữ + 把 + O₁ (手机) + Động từ (放) + 在 + Vị trí O₂ (背包里) + 了.',
      },
      {
        question: 'Trong câu chữ “把”, từ phủ định “别” (đừng) đặt ở đâu?',
        options: [
          'Sau động từ chính',
          'Sau chữ 把',
          'Trước chữ 把',
          'Cuối câu',
        ],
        answerIndex: 2,
        explanation:
          'Phó từ phủ định 不、没、别 và động từ năng nguyện luôn đứng trước chữ 把 (VD: 别把手机放在桌子上).',
      },
      {
        question:
          'Theo 课文二, nhân viên phục vụ nhà hàng Trung Quốc có nhận tiền boa (小费) không?',
        options: [
          'Có, luôn nhận 10%',
          'Không nhận tiền boa',
          'Chỉ nhận khi thanh toán bằng thẻ',
          'Chỉ nhận vào cuối tuần',
        ],
        answerIndex: 1,
        explanation:
          'Trong bài khóa 2, nhân viên phục vụ nói: “我们不收小费” (Chúng tôi không nhận tiền boa).',
      },
      {
        question:
          '“很多国家跟中国________，大家自己付自己的钱。” Điền từ thích hợp:',
        options: ['一样', '不一样', '差不多', '清楚'],
        answerIndex: 1,
        explanation: 'Cấu trúc A 跟 B 不一样 diễn tả hai đối tượng khác nhau.',
      },
      {
        question: 'Từ nào dưới đây có bộ Thủ 贝 (bèizìpáng)?',
        options: ['付', '休', '费', '袋'],
        answerIndex: 2,
        explanation: 'Chữ 费 (fèi — phí) gồm phần trên 弗 và bộ 贝 ở dưới.',
      },
    ],
  },

  22: {
    id: 22,
    title: '我的自行车是红色的',
    pinyin: 'Wǒ de zìxíngchē shì hóngsè de',
    subtitle: 'My Bike Is Red — Xe đạp của tôi màu đỏ',
    showPinyinDefault: true,
    bookMap: [
      {
        bookKey: 'comp',
        book: 'Tổng hợp 1 (初级综合1)',
        lessonLabel: '第22课 — 我的自行车是红色的',
        pages: 'tr. 242–251',
      },
      {
        bookKey: 'listen',
        book: 'Nghe 1 (初级听力1)',
        lessonLabel: '第22课 — 买什么颜色的',
        pages: 'tr. 113–118',
      },
      {
        bookKey: 'speak',
        book: 'Khẩu ngữ 1 (初级口语1)',
        lessonLabel: '第22课 — 我正在看新闻',
        pages: 'tr. 227–237',
      },
      {
        bookKey: 'rw',
        book: 'Đọc viết 1 (初级读写1)',
        lessonLabel: '第11课 — 我喜欢吃饺子 (Bài 21–22)',
        pages: 'tr. 65–71',
      },
    ],
    texts: [
      {
        id: 'l22_t1',
        title: '课文一 (Bài khóa 1 — Quà mẹ mang từ Pháp sang & mất xe đạp)',
        vocab: [
          { hanzi: '黄色', pinyin: 'huángsè', pos: 'n.', meaning: 'màu vàng' },
          { hanzi: '黄', pinyin: 'huáng', pos: 'adj.', meaning: 'vàng' },
          { hanzi: '衬衫', pinyin: 'chènshān', pos: 'n.', meaning: 'áo sơ mi' },
          {
            hanzi: '蓝色',
            pinyin: 'lánsè',
            pos: 'n.',
            meaning: 'màu xanh lam',
          },
          { hanzi: '蓝', pinyin: 'lán', pos: 'adj.', meaning: 'xanh lam' },
          {
            hanzi: '上衣',
            pinyin: 'shàngyī',
            pos: 'n.',
            meaning: 'áo khoác ngoài, áo trên',
          },
          {
            hanzi: '条',
            pinyin: 'tiáo',
            pos: 'm.',
            meaning: 'chiếc, cái (lượng từ cho vật dài: quần, váy, sông...)',
          },
          { hanzi: '黑色', pinyin: 'hēisè', pos: 'n.', meaning: 'màu đen' },
          { hanzi: '黑', pinyin: 'hēi', pos: 'adj.', meaning: 'đen' },
          { hanzi: '裤子', pinyin: 'kùzi', pos: 'n.', meaning: 'quần' },
          {
            hanzi: '那些',
            pinyin: 'nàxiē',
            pos: 'pron.',
            meaning: 'những cái kia',
          },
          { hanzi: '尝', pinyin: 'cháng', pos: 'v.', meaning: 'nếm, thử' },
          { hanzi: '丢', pinyin: 'diū', pos: 'v.', meaning: 'mất, đánh mất' },
          {
            hanzi: '有点儿',
            pinyin: 'yǒudiǎnr',
            pos: 'adv.',
            meaning: 'hơi, một chút (thường đi với nghĩa không như ý)',
          },
          {
            hanzi: '生气',
            pinyin: 'shēng qì',
            pos: 'v.o.',
            meaning: 'tức giận, giận dữ',
          },
        ],
        lines: [
          {
            hanzi:
              '我妈妈从法国来看我了。她给我带了很多好吃的，还带了一些衣服。',
            pinyin:
              'Wǒ māma cóng Fǎguó lái kàn wǒ le. Tā gěi wǒ dài le hěn duō hǎochī de, hái dài le yìxiē yīfu.',
            meaning:
              'Mẹ tôi từ Pháp sang thăm tôi. Mẹ mang cho tôi rất nhiều đồ ăn ngon, còn mang cả một ít quần áo nữa.',
          },
          {
            hanzi:
              '她给我买了一件黄色的衬衫、一件蓝色的上衣和一条黑色的裤子。那件蓝上衣是我最喜欢的，衬衫和裤子也是我现在需要的。',
            pinyin:
              'Tā gěi wǒ mǎi le yí jiàn huángsè de chènshān, yí jiàn lánsè de shàngyī hé yì tiáo hēisè de kùzi. Nà jiàn lán shàngyī shì wǒ zuì xǐhuan de, chènshān hé kùzi yě shì wǒ xiànzài xūyào de.',
            meaning:
              'Mẹ mua cho tôi một chiếc áo sơ mi màu vàng, một chiếc áo khoác màu xanh lam và một chiếc quần màu đen. Chiếc áo xanh lam đó là thứ tôi thích nhất, áo sơ mi và quần cũng là thứ hiện tại tôi đang cần.',
          },
          {
            hanzi:
              '那些吃的，我要带给大家尝一尝。妈妈来了，我当然很高兴。可是我的自行车丢了，我有点儿生气。',
            pinyin:
              'Nàxiē chī de, wǒ yào dài gěi dàjiā cháng yi cháng. Māma lái le, wǒ dāngrán hěn gāoxìng. Kěshì wǒ de zìxíngchē diū le, wǒ yǒudiǎnr shēng qì.',
            meaning:
              'Những đồ ăn đó, tôi muốn mang cho mọi người cùng nếm thử. Mẹ đến, đương nhiên tôi rất vui. Thế nhưng xe đạp của tôi bị mất rồi, tôi hơi tức giận.',
          },
        ],
        questions: [
          '妈妈给“我”带了什么东西？',
          '“我”最喜欢的是什么东西？',
          '“我”为什么生气？',
        ],
      },
      {
        id: 'l22_t2',
        title: '课文二 (Bài khóa 2 — Thử quần áo ở cửa hàng)',
        contextNote: '在商店里 (Ở trong cửa hàng)',
        vocab: [
          {
            hanzi: '好看',
            pinyin: 'hǎokàn',
            pos: 'adj.',
            meaning: 'đẹp, ưa nhìn',
          },
          { hanzi: '颜色', pinyin: 'yánsè', pos: 'n.', meaning: 'màu sắc' },
          {
            hanzi: '那边',
            pinyin: 'nàbian',
            pos: 'pron.',
            meaning: 'bên kia, đằng kia',
          },
          {
            hanzi: '试衣间',
            pinyin: 'shìyījiān',
            pos: 'n.',
            meaning: 'phòng thử đồ',
          },
          {
            hanzi: '瘦',
            pinyin: 'shòu',
            pos: 'adj.',
            meaning: 'chật, bó (quần áo); gầy',
          },
          { hanzi: '短', pinyin: 'duǎn', pos: 'adj.', meaning: 'ngắn' },
          { hanzi: '换', pinyin: 'huàn', pos: 'v.', meaning: 'đổi, thay' },
          {
            hanzi: '肥',
            pinyin: 'féi',
            pos: 'adj.',
            meaning: 'rộng (quần áo); béo',
          },
          {
            hanzi: '正好',
            pinyin: 'zhènghǎo',
            pos: 'adj.',
            meaning: 'vừa vặn, vừa khít',
          },
          {
            hanzi: '双',
            pinyin: 'shuāng',
            pos: 'm.',
            meaning: 'đôi (giày, tất, đũa...)',
          },
          { hanzi: '鞋', pinyin: 'xié', pos: 'n.', meaning: 'giày' },
          { hanzi: '便宜', pinyin: 'piányi', pos: 'adj.', meaning: 'rẻ' },
        ],
        lines: [
          {
            speaker: '林娜',
            hanzi: '妈妈，您看，这件上衣好看吗？',
            pinyin: 'Māma, nín kàn, zhè jiàn shàngyī hǎokàn ma?',
            meaning: 'Mẹ ơi, mẹ xem chiếc áo khoác này có đẹp không?',
          },
          {
            speaker: '妈妈',
            hanzi: '好看。',
            pinyin: 'Hǎokàn.',
            meaning: 'Đẹp đấy.',
          },
          {
            speaker: '林娜',
            hanzi: '您喜欢吗？',
            pinyin: 'Nín xǐhuan ma?',
            meaning: 'Mẹ có thích không?',
          },
          {
            speaker: '妈妈',
            hanzi: '喜欢。',
            pinyin: 'Xǐhuan.',
            meaning: 'Thích.',
          },
          {
            speaker: '林娜',
            hanzi: '我觉得这个颜色您穿特别合适，您试试吧。',
            pinyin:
              'Wǒ juéde zhège yánsè nín chuān tèbié héshì, nín shìshi ba.',
            meaning: 'Con thấy màu này mẹ mặc cực kỳ hợp, mẹ thử đi ạ.',
          },
          { speaker: '妈妈', hanzi: '好。', pinyin: 'Hǎo.', meaning: 'Được.' },
          {
            speaker: '营业员',
            hanzi: '那边有试衣间。',
            pinyin: 'Nàbian yǒu shìyījiān.',
            meaning: 'Đằng kia có phòng thử đồ ạ.',
          },
          {
            speaker: '林娜',
            hanzi: '这件有点儿瘦，还有点儿短，能不能换一件肥点儿的、长点儿的？',
            pinyin:
              'Zhè jiàn yǒudiǎnr shòu, hái yǒudiǎnr duǎn, néng bu néng huàn yí jiàn féi diǎnr de, cháng diǎnr de?',
            meaning:
              'Chiếc này hơi chật, lại hơi ngắn nữa, có thể đổi một chiếc rộng hơn chút, dài hơn chút không?',
          },
          {
            speaker: '营业员',
            hanzi: '您再试试这件。',
            pinyin: 'Nín zài shìshi zhè jiàn.',
            meaning: 'Chị thử lại chiếc này xem ạ.',
          },
          {
            speaker: '林娜',
            hanzi: '这件不长不短，不肥不瘦，正好。多少钱？',
            pinyin:
              'Zhè jiàn bù cháng bù duǎn, bù féi bù shòu, zhènghǎo. Duōshao qián?',
            meaning:
              'Chiếc này không dài không ngắn, không rộng không chật, vừa vặn luôn. Bao nhiêu tiền vậy?',
          },
          {
            speaker: '营业员',
            hanzi: '490块钱。',
            pinyin: 'Sìbǎi jiǔshí kuài qián.',
            meaning: '490 tệ ạ.',
          },
          {
            speaker: '林娜',
            hanzi: '太贵了。',
            pinyin: 'Tài guì le.',
            meaning: 'Đắt quá.',
          },
          {
            speaker: '营业员',
            hanzi: '这么好的衣服才490块，不贵。',
            pinyin: 'Zhème hǎo de yīfu cái sìbǎi jiǔshí kuài, bú guì.',
            meaning: 'Áo đẹp thế này mà mới có 490 tệ, không đắt đâu ạ.',
          },
          {
            speaker: '林娜',
            hanzi: '你看，我这双鞋又好看又舒服，才300。这件衣服当然不便宜了。',
            pinyin:
              'Nǐ kàn, wǒ zhè shuāng xié yòu hǎokàn yòu shūfu, cái sānbǎi. Zhè jiàn yīfu dāngrán bù piányi le.',
            meaning:
              'Chị xem, đôi giày này của tôi vừa đẹp vừa êm mà chỉ có 300 tệ. Chiếc áo này đương nhiên là không rẻ rồi.',
          },
        ],
        questions: ['那件上衣怎么样？', '林娜觉得那件上衣贵不贵？'],
      },
      {
        id: 'l22_t3',
        title: '课文三 (Bài khóa 3 — Tìm xe đạp bị mất)',
        contextNote:
          '林娜的自行车不见了，同学们帮她找车。(Xe đạp của Linna không thấy đâu, các bạn giúp cô tìm xe.)',
        vocab: [
          {
            hanzi: '会',
            pinyin: 'huì',
            pos: 'aux.',
            meaning: 'sẽ, có khả năng',
          },
          { hanzi: '记', pinyin: 'jì', pos: 'v.', meaning: 'nhớ, ghi nhớ' },
          { hanzi: '错', pinyin: 'cuò', pos: 'adj.', meaning: 'sai, nhầm' },
          {
            hanzi: '样子',
            pinyin: 'yàngzi',
            pos: 'n.',
            meaning: 'kiểu dáng, hình dạng',
          },
          { hanzi: '红色', pinyin: 'hóngsè', pos: 'n.', meaning: 'màu đỏ' },
          { hanzi: '红', pinyin: 'hóng', pos: 'adj.', meaning: 'đỏ' },
          { hanzi: '旧', pinyin: 'jiù', pos: 'adj.', meaning: 'cũ' },
          {
            hanzi: '算了',
            pinyin: 'suàn le',
            pos: 'phrase',
            meaning: 'thôi bỏ đi, thôi vậy',
          },
        ],
        lines: [
          {
            speaker: '崔浩',
            hanzi: '你把自行车放在哪儿了？',
            pinyin: 'Nǐ bǎ zìxíngchē fàng zài nǎr le?',
            meaning: 'Cậu để xe đạp ở đâu thế?',
          },
          {
            speaker: '林娜',
            hanzi: '我就放在这儿了。',
            pinyin: 'Wǒ jiù fàng zài zhèr le.',
            meaning: 'Tớ để ngay ở đây mà.',
          },
          {
            speaker: '崔浩',
            hanzi: '你不会记错吧？',
            pinyin: 'Nǐ bú huì jì cuò ba?',
            meaning: 'Cậu không nhớ nhầm đấy chứ?',
          },
          {
            speaker: '林娜',
            hanzi: '不会。',
            pinyin: 'Bú huì.',
            meaning: 'Không nhầm đâu.',
          },
          {
            speaker: '崔浩',
            hanzi: '你的自行车是什么样子的？',
            pinyin: 'Nǐ de zìxíngchē shì shénme yàngzi de?',
            meaning: 'Xe đạp của cậu trông như thế nào?',
          },
          {
            speaker: '林娜',
            hanzi: '是红色的，比较大的那种。',
            pinyin: 'Shì hóngsè de, bǐjiào dà de nà zhǒng.',
            meaning: 'Là chiếc màu đỏ, loại khá to ấy.',
          },
          {
            speaker: '马丁',
            hanzi: '这辆自行车是你的吗？',
            pinyin: 'Zhè liàng zìxíngchē shì nǐ de ma?',
            meaning: 'Chiếc xe đạp này có phải của cậu không?',
          },
          {
            speaker: '林娜',
            hanzi: '不是。我的是红的，不是黄的。',
            pinyin: 'Bú shì. Wǒ de shì hóng de, bú shì huáng de.',
            meaning: 'Không phải. Xe của tớ màu đỏ, không phải màu vàng.',
          },
          {
            speaker: '山田',
            hanzi: '这辆呢？',
            pinyin: 'Zhè liàng ne?',
            meaning: 'Thế còn chiếc này?',
          },
          {
            speaker: '林娜',
            hanzi: '也不是。这辆是旧的，我的是新的。算了，咱们别找了。',
            pinyin:
              'Yě bú shì. Zhè liàng shì jiù de, wǒ de shì xīn de. Suàn le, zánmen bié zhǎo le.',
            meaning:
              'Cũng không phải. Chiếc này là xe cũ, xe của tớ là xe mới. Thôi bỏ đi, chúng ta đừng tìm nữa.',
          },
        ],
        questions: ['林娜的自行车是什么样子的？', '林娜的自行车找到了吗？'],
      },
    ],
    supplementaryVocab: [
      { hanzi: '绿色', pinyin: 'lǜsè', pos: 'n.', meaning: 'màu xanh lá cây' },
      { hanzi: '白色', pinyin: 'báisè', pos: 'n.', meaning: 'màu trắng' },
      { hanzi: '紫色', pinyin: 'zǐsè', pos: 'n.', meaning: 'màu tím' },
      { hanzi: '粉色', pinyin: 'fěnsè', pos: 'n.', meaning: 'màu hồng' },
      {
        hanzi: 'T恤',
        pinyin: 'tīxù',
        pos: 'n.',
        meaning: 'áo phông (áo thun)',
      },
      { hanzi: '裙子', pinyin: 'qúnzi', pos: 'n.', meaning: 'váy' },
    ],
    grammar: [
      {
        title: '1. Cụm chữ “的” (的字短语) thay thế danh từ',
        pattern: 'Đại từ / Tính từ / Động từ + 的',
        explanation:
          "Khi danh từ trung tâm đã rõ trong ngữ cảnh, có thể lược bỏ danh từ phía sau '的' để tạo thành cụm danh từ.",
        examples: [
          {
            hanzi: '她给我带了很多好吃的。',
            pinyin: 'Tā gěi wǒ dài le hěn duō hǎochī de.',
            meaning: 'Mẹ mang cho tôi rất nhiều đồ ăn ngon.',
          },
          {
            hanzi: '我的是红的，不是黄的。',
            pinyin: 'Wǒ de shì hóng de, bú shì huáng de.',
            meaning: 'Cái của tôi là cái màu đỏ, không phải cái màu vàng.',
          },
          {
            hanzi: '能不能换一件肥点儿的、长点儿的？',
            pinyin: 'Néng bu néng huàn yí jiàn féi diǎnr de, cháng diǎnr de?',
            meaning: 'Có thể đổi một chiếc rộng hơn chút, dài hơn chút không?',
          },
        ],
      },
      {
        title: '2. Phân biệt “有点儿” và “一点儿”',
        pattern: '有点儿 + Adj/V  vs  Adj + 一点儿 / V + 一点儿 + N',
        explanation:
          "'有点儿' đứng trước tính từ/động từ tâm lý, thường mang sắc thái không như ý muốn; '一点儿' đứng sau tính từ để biểu thị sự so sánh (hơn một chút) hoặc đứng trước danh từ.",
        examples: [
          {
            hanzi: '这件有点儿瘦，还有点儿短。',
            pinyin: 'Zhè jiàn yǒudiǎnr shòu, hái yǒudiǎnr duǎn.',
            meaning: 'Chiếc này hơi chật, lại hơi ngắn.',
          },
          {
            hanzi: '我的自行车丢了，我有点儿生气。',
            pinyin: 'Wǒ de zìxíngchē diū le, wǒ yǒudiǎnr shēng qì.',
            meaning: 'Xe đạp của tôi mất rồi, tôi hơi tức giận.',
          },
          {
            hanzi: '你能慢一点儿说吗？',
            pinyin: 'Nǐ néng màn yìdiǎnr shuō ma?',
            meaning: 'Bạn có thể nói chậm một chút không?',
          },
        ],
      },
      {
        title:
          '3. Phó từ “才 (2)” nhấn mạnh số lượng ít, giá rẻ, thời gian sớm',
        pattern: '才 + Số lượng từ',
        explanation:
          "'才' đứng trước cụm từ chỉ số lượng biểu thị người nói cho rằng số lượng ít, thời gian sớm hoặc giá cả rẻ.",
        examples: [
          {
            hanzi: '这么好的衣服才490块。',
            pinyin: 'Zhème hǎo de yīfu cái sìbǎi jiǔshí kuài.',
            meaning: 'Áo đẹp thế này mà mới có 490 tệ.',
          },
          {
            hanzi: '我们班一共才十个人。',
            pinyin: 'Wǒmen bān yígòng cái shí ge rén.',
            meaning: 'Lớp chúng tôi tổng cộng chỉ có 10 người.',
          },
          {
            hanzi: '这双鞋才300元。',
            pinyin: 'Zhè shuāng xié cái sānbǎi yuán.',
            meaning: 'Đôi giày này mới có 300 tệ.',
          },
        ],
      },
      {
        title: '4. Cách nói “算了”',
        pattern: '算了（，……）',
        explanation:
          'Biểu thị bỏ qua, thôi không làm hoặc không tính toán nữa.',
        examples: [
          {
            hanzi: '算了，咱们别找了。',
            pinyin: 'Suàn le, zánmen bié zhǎo le.',
            meaning: 'Thôi bỏ đi, chúng ta đừng tìm nữa.',
          },
          {
            hanzi: '太冷了，算了，今天不去了。',
            pinyin: 'Tài lěng le, suàn le, jīntiān bú qù le.',
            meaning: 'Lạnh quá, thôi vậy, hôm nay không đi nữa.',
          },
        ],
      },
    ],
    hanzi: {
      radicals: [
        {
          radical: '灬',
          name: 'sìdiǎndǐ (Bộ Hỏa dưới / Bốn chấm hỏa)',
          examples: '黑、点、热、照',
        },
      ],
      combinations: [
        {
          radical: '灬',
          parts: '黑 (bộ Hắc) / 占+灬 / 执+灬 / 昭+灬',
          examples: '黑、点、热、照',
        },
      ],
      practiceChars: ['黑', '点', '热', '照'],
    },
    dailyExpressions: [
      {
        hanzi: '这件不长不短，不肥不瘦，正好。',
        pinyin: 'Zhè jiàn bù cháng bù duǎn, bù féi bù shòu, zhènghǎo.',
        meaning:
          'Chiếc này không dài không ngắn, không rộng không chật, vừa vặn.',
      },
      {
        hanzi: '算了，咱们别找了。',
        pinyin: 'Suàn le, zánmen bié zhǎo le.',
        meaning: 'Thôi bỏ đi, chúng mình đừng tìm nữa.',
      },
    ],
    exercises: [
      {
        question: 'Chọn lượng từ đúng: “一件衬衫、一件上衣和一______裤子。”',
        options: ['件', '双', '条', '辆'],
        answerIndex: 2,
        explanation: 'Lượng từ của quần (裤子) hoặc vật thon dài là 条 (tiáo).',
      },
      {
        question:
          'Điền “有点儿” hay “一点儿”: “这件衣服______贵，能不能便宜______？”',
        options: [
          '一点儿 / 有点儿',
          '有点儿 / 一点儿',
          '有点儿 / 有点儿',
          '一点儿 / 一点儿',
        ],
        answerIndex: 1,
        explanation:
          "'有点儿' đứng trước tính từ 贵 (hơi đắt); '一点儿' đứng sau tính từ 便宜 (rẻ hơn một chút).",
      },
      {
        question: 'Từ trái nghĩa của “瘦” (khi nói về quần áo chật) là gì?',
        options: ['短', '旧', '肥', '慢'],
        answerIndex: 2,
        explanation:
          'Trong ngữ cảnh quần áo, 瘦 (chật/bó) trái nghĩa với 肥 (rộng).',
      },
      {
        question:
          '“这双鞋又好看又舒服，才300块。” Từ “才” ở đây biểu thị ý gì?',
        options: [
          'Giá đắt hơn dự kiến',
          'Giá rẻ, ít tiền',
          'Hành động xảy ra muộn',
          'Sự việc vừa mới xảy ra',
        ],
        answerIndex: 1,
        explanation:
          '才 đứng trước số lượng từ (300块) nhấn mạnh giá rẻ, không đắt.',
      },
      {
        question: 'Bộ thủ 灬 (sìdiǎndǐ) xuất hiện trong chữ Hán nào?',
        options: ['黑', '蓝', '黄', '红'],
        answerIndex: 0,
        explanation: 'Chữ 黑 (hēi — màu đen) có 4 chấm hỏa (灬) ở phía dưới.',
      },
    ],
  },

  23: {
    id: 23,
    title: '今年冬天变冷了',
    pinyin: 'Jīnnián dōngtiān biàn lěng le',
    subtitle:
      'The Winter Is Getting Colder This Year — Mùa đông năm nay trở lạnh rồi',
    showPinyinDefault: true,
    bookMap: [
      {
        bookKey: 'comp',
        book: 'Tổng hợp 1 (初级综合1)',
        lessonLabel: '第23课 — 今年冬天变冷了',
        pages: 'tr. 252–261',
      },
      {
        bookKey: 'listen',
        book: 'Nghe 1 (初级听力1)',
        lessonLabel: '第23课 — 我感冒了',
        pages: 'tr. 119–123',
      },
      {
        bookKey: 'speak',
        book: 'Khẩu ngữ 1 (初级口语1)',
        lessonLabel: '第23课 — 时间过得真快 (Bài cuối cuốn)',
        pages: 'tr. 238–249',
      },
      {
        bookKey: 'rw',
        book: 'Đọc viết 1 (初级读写1)',
        lessonLabel: '第12课 — 春夏秋冬 (Bài 23–24)',
        pages: 'tr. 72–79',
      },
    ],
    texts: [
      {
        id: 'l23_t1',
        title: '课文一 (Bài khóa 1 — Thời tiết mùa đông năm nay)',
        vocab: [
          {
            hanzi: '特别',
            pinyin: 'tèbié',
            pos: 'adj.',
            meaning: 'đặc biệt, khác thường',
          },
          {
            hanzi: '北方',
            pinyin: 'běifāng',
            pos: 'n.',
            meaning: 'miền Bắc, phương Bắc',
          },
          {
            hanzi: '南方',
            pinyin: 'nánfāng',
            pos: 'n.',
            meaning: 'miền Nam, phương Nam',
          },
          {
            hanzi: '下雪',
            pinyin: 'xià xuě',
            pos: 'v.o.',
            meaning: 'tuyết rơi',
          },
          { hanzi: '雪', pinyin: 'xuě', pos: 'n.', meaning: 'tuyết' },
          {
            hanzi: '场',
            pinyin: 'cháng',
            pos: 'm.',
            meaning: 'trận, cơn (lượng từ cho mưa, tuyết)',
          },
          {
            hanzi: '气温',
            pinyin: 'qìwēn',
            pos: 'n.',
            meaning: 'nhiệt độ không khí',
          },
          { hanzi: '低', pinyin: 'dī', pos: 'adj.', meaning: 'thấp' },
          {
            hanzi: '零下',
            pinyin: 'líng xià',
            pos: 'phrase',
            meaning: 'dưới 0 độ (âm độ)',
          },
          {
            hanzi: '度',
            pinyin: 'dù',
            pos: 'n.',
            meaning: 'độ (đơn vị đo nhiệt độ)',
          },
          {
            hanzi: '左右',
            pinyin: 'zuǒyòu',
            pos: 'n.',
            meaning: 'khoảng chừng, tầm',
          },
          {
            hanzi: '差不多',
            pinyin: 'chàbuduō',
            pos: 'adv.',
            meaning: 'gần như, xấp xỉ, hầu như',
          },
          {
            hanzi: '老人',
            pinyin: 'lǎorén',
            pos: 'n.',
            meaning: 'người già, người cao tuổi',
          },
          { hanzi: '年', pinyin: 'nián', pos: 'n.', meaning: 'năm' },
          {
            hanzi: '寒冷',
            pinyin: 'hánlěng',
            pos: 'adj.',
            meaning: 'lạnh lẽo, giá rét',
          },
          {
            hanzi: '人们',
            pinyin: 'rénmen',
            pos: 'n.',
            meaning: 'mọi người, người ta',
          },
          {
            hanzi: '突然',
            pinyin: 'tūrán',
            pos: 'adj.',
            meaning: 'đột nhiên, bỗng nhiên',
          },
          {
            hanzi: '变',
            pinyin: 'biàn',
            pos: 'v.',
            meaning: 'biến đổi, trở nên',
          },
          {
            hanzi: '专家',
            pinyin: 'zhuānjiā',
            pos: 'n.',
            meaning: 'chuyên gia',
          },
          {
            hanzi: '地球',
            pinyin: 'dìqiú',
            pos: 'n.',
            meaning: 'trái đất, địa cầu',
          },
          { hanzi: '暖', pinyin: 'nuǎn', pos: 'adj.', meaning: 'ấm áp' },
        ],
        lines: [
          {
            hanzi:
              '今年冬天很特别，从北方到南方，已经下了四场大雪，气温也非常低。',
            pinyin:
              'Jīnnián dōngtiān hěn tèbié, cóng běifāng dào nánfāng, yǐjīng xià le sì cháng dà xuě, qìwēn yě fēicháng dī.',
            meaning:
              'Mùa đông năm nay rất đặc biệt, từ miền Bắc đến miền Nam đã rơi bốn trận tuyết lớn, nhiệt độ cũng rất thấp.',
          },
          {
            hanzi:
              '在北京，冬天的最低气温一般在零下十度左右。可是今年冬天才冷呢，最冷的一天差不多有零下十七度。老人都说，这是最近四十年最寒冷的冬天。',
            pinyin:
              'Zài Běijīng, dōngtiān de zuì dī qìwēn yìbān zài líng xià shí dù zuǒyòu. Kěshì jīnnián dōngtiān cái lěng ne, zuì lěng de yì tiān chàbuduō yǒu líng xià shíqī dù. Lǎorén dōu shuō, zhè shì zuìjìn sìshí nián zuì hánlěng de dōngtiān.',
            meaning:
              'Ở Bắc Kinh, nhiệt độ thấp nhất mùa đông thường vào khoảng âm 10 độ. Thế nhưng mùa đông năm nay mới gọi là lạnh, ngày lạnh nhất xấp xỉ âm 17 độ. Người cao tuổi đều nói đây là mùa đông lạnh giá nhất trong 40 năm trở lại đây.',
          },
          {
            hanzi:
              '人们觉得冬天突然变冷了，可是有的专家说地球变暖了。你们说，地球是变冷了，还是变暖了呢？',
            pinyin:
              'Rénmen juéde dōngtiān tūrán biàn lěng le, kěshì yǒude zhuānjiā shuō dìqiú biàn nuǎn le. Nǐmen shuō, dìqiú shì biàn lěng le, háishi biàn nuǎn le ne?',
            meaning:
              'Mọi người cảm thấy mùa đông đột nhiên trở lạnh, nhưng có chuyên gia lại nói trái đất nóng lên rồi. Các bạn nói xem, trái đất là lạnh đi hay nóng lên nhỉ?',
          },
        ],
        questions: [
          '今年冬天最冷的时候是多少度？',
          '这样冷的冬天经常有吗？',
          '您觉得冬天是变冷了，还是变暖了？',
        ],
      },
      {
        id: 'l23_t2',
        title: '课文二 (Bài khóa 2 — Thầy Lý nhắc giữ gìn sức khỏe)',
        contextNote:
          '下课时，李老师和学生们聊天儿。(Giờ ra chơi, thầy Lý trò chuyện cùng các sinh viên.)',
        vocab: [
          {
            hanzi: '注意',
            pinyin: 'zhùyì',
            pos: 'v.',
            meaning: 'chú ý, giữ gìn',
          },
          { hanzi: '气候', pinyin: 'qìhòu', pos: 'n.', meaning: 'khí hậu' },
          {
            hanzi: '爱',
            pinyin: 'ài',
            pos: 'v.',
            meaning: 'dễ (bị), hay (mắc bệnh); thích',
          },
          {
            hanzi: '锻炼',
            pinyin: 'duànliàn',
            pos: 'v.',
            meaning: 'rèn luyện (thân thể), tập thể dục',
          },
          {
            hanzi: '出门',
            pinyin: 'chū mén',
            pos: 'v.o.',
            meaning: 'ra ngoài, ra khỏi nhà',
          },
        ],
        lines: [
          {
            speaker: '李一民',
            hanzi: '现在天气冷了，大家要注意身体，别感冒了。',
            pinyin:
              'Xiànzài tiānqì lěng le, dàjiā yào zhùyì shēntǐ, bié gǎnmào le.',
            meaning:
              'Bây giờ trời lạnh rồi, mọi người phải chú ý giữ gìn sức khỏe, đừng để bị cảm nhé.',
          },
          {
            speaker: '林娜',
            hanzi: '老师，阿明又感冒了，我觉得他还没习惯北京的气候。',
            pinyin:
              'Lǎoshī, Āmíng yòu gǎnmào le, wǒ juéde tā hái méi xíguàn Běijīng de qìhòu.',
            meaning:
              'Thưa thầy, A Minh lại bị cảm rồi, em thấy bạn ấy vẫn chưa quen với khí hậu Bắc Kinh.',
          },
          {
            speaker: '李一民',
            hanzi: '他现在怎么样了？',
            pinyin: 'Tā xiànzài zěnmeyàng le?',
            meaning: 'Bây giờ cậu ấy thế nào rồi?',
          },
          {
            speaker: '林娜',
            hanzi: '他现在好点儿了。',
            pinyin: 'Tā xiànzài hǎo diǎnr le.',
            meaning: 'Bây giờ bạn ấy đỡ hơn chút rồi ạ.',
          },
          {
            speaker: '李一民',
            hanzi: '你们怎么样？',
            pinyin: 'Nǐmen zěnmeyàng?',
            meaning: 'Các em thì sao?',
          },
          {
            speaker: '学生们',
            hanzi: '还可以。',
            pinyin: 'Hái kěyǐ.',
            meaning: 'Cũng tạm được ạ.',
          },
          {
            speaker: '林娜',
            hanzi: '以前我爱感冒。现在常常锻炼，不爱感冒了。',
            pinyin:
              'Yǐqián wǒ ài gǎnmào. Xiànzài chángcháng duànliàn, bú ài gǎnmào le.',
            meaning:
              'Trước đây em rất hay bị cảm. Bây giờ thường xuyên tập thể dục nên không hay bị cảm nữa.',
          },
          {
            speaker: '李一民',
            hanzi: '出门的时候多穿点儿衣服，平时多吃水果，多喝水。',
            pinyin:
              'Chū mén de shíhou duō chuān diǎnr yīfu, píngshí duō chī shuǐguǒ, duō hē shuǐ.',
            meaning:
              'Khi ra ngoài mặc thêm chút quần áo, ngày thường ăn nhiều hoa quả, uống nhiều nước.',
          },
          {
            speaker: '学生们',
            hanzi: '谢谢老师！',
            pinyin: 'Xièxie lǎoshī!',
            meaning: 'Cảm ơn thầy ạ!',
          },
        ],
        questions: [
          '阿明习惯北京的气候了吗？',
          '阿明现在身体怎么样？',
          '林娜现在还爱感冒吗？',
        ],
      },
      {
        id: 'l23_t3',
        title: '课文三 (Bài khóa 3 — Thời tiết ở Thái Lan năm nay)',
        vocab: [
          { hanzi: '季节', pinyin: 'jìjié', pos: 'n.', meaning: 'mùa' },
          { hanzi: '下雨', pinyin: 'xià yǔ', pos: 'v.o.', meaning: 'trời mưa' },
          { hanzi: '雨', pinyin: 'yǔ', pos: 'n.', meaning: 'mưa' },
          {
            hanzi: '正常',
            pinyin: 'zhèngcháng',
            pos: 'adj.',
            meaning: 'bình thường',
          },
        ],
        lines: [
          {
            speaker: '山田',
            hanzi: '阿明，最近泰国天气怎么样？',
            pinyin: 'Āmíng, zuìjìn Tàiguó tiānqì zěnmeyàng?',
            meaning: 'A Minh, dạo này thời tiết Thái Lan thế nào?',
          },
          {
            speaker: '阿明',
            hanzi: '一般这个季节我们那儿不常下雨，可是最近也下了两场大雨。',
            pinyin:
              'Yìbān zhège jìjié wǒmen nàr bù cháng xià yǔ, kěshì zuìjìn yě xià le liǎng cháng dà yǔ.',
            meaning:
              'Thông thường mùa này ở chỗ bọn tớ không hay mưa, thế mà dạo này cũng mưa hai trận to.',
          },
          {
            speaker: '山田',
            hanzi: '冷吗？',
            pinyin: 'Lěng ma?',
            meaning: 'Có lạnh không?',
          },
          {
            speaker: '阿明',
            hanzi: '听妈妈说，今年很冷，很多人都穿棉衣了。',
            pinyin:
              'Tīng māma shuō, jīnnián hěn lěng, hěn duō rén dōu chuān miányī le.',
            meaning:
              'Nghe mẹ nói năm nay rất lạnh, nhiều người đều mặc áo bông rồi.',
          },
          {
            speaker: '山田',
            hanzi: '是吗？以前也是这样吗？',
            pinyin: 'Shì ma? Yǐqián yě shì zhèyàng ma?',
            meaning: 'Thế à? Trước đây cũng vậy sao?',
          },
          {
            speaker: '阿明',
            hanzi:
              '不是这样，以前这个季节不冷也不热，是最舒服的时候，今年很不正常。',
            pinyin:
              'Bú shì zhèyàng, yǐqián zhège jìjié bù lěng yě bú rè, shì zuì shūfu de shíhou, jīnnián hěn bú zhèngcháng.',
            meaning:
              'Không phải thế, trước đây mùa này không lạnh cũng không nóng, là lúc dễ chịu nhất, năm nay rất bất thường.',
          },
        ],
        questions: ['今年冬天泰国气候怎么样？', '今年泰国的气候跟以前一样吗？'],
      },
    ],
    supplementaryVocab: [
      {
        hanzi: '天气预报',
        pinyin: 'tiānqì yùbào',
        pos: 'n.',
        meaning: 'dự báo thời tiết',
      },
      { hanzi: '刮风', pinyin: 'guā fēng', pos: 'v.o.', meaning: 'gió thổi' },
      { hanzi: '风力', pinyin: 'fēnglì', pos: 'n.', meaning: 'sức gió' },
      { hanzi: '级', pinyin: 'jí', pos: 'n.', meaning: 'cấp (gió)' },
      { hanzi: '多云', pinyin: 'duōyún', pos: 'n.', meaning: 'nhiều mây' },
      { hanzi: '晴', pinyin: 'qíng', pos: 'adj.', meaning: 'nắng, quang đãng' },
      { hanzi: '阴', pinyin: 'yīn', pos: 'adj.', meaning: 'âm u, râm mát' },
      { hanzi: '转', pinyin: 'zhuǎn', pos: 'v.', meaning: 'chuyển sang' },
    ],
    grammar: [
      {
        title: '1. Số ước lượng (2): Số lượng từ + 左右',
        pattern: 'Số lượng từ + 左右',
        explanation:
          "Đặt '左右' sau cụm số lượng từ để chỉ mức xấp xỉ, nhiều hơn hoặc ít hơn con số đó một chút.",
        examples: [
          {
            hanzi: '冬天的最低气温一般在零下十度左右。',
            pinyin:
              'Dōngtiān de zuì dī qìwēn yìbān zài líng xià shí dù zuǒyòu.',
            meaning: 'Nhiệt độ thấp nhất mùa đông thường vào khoảng âm 10 độ.',
          },
          {
            hanzi: '我们十点左右到学校。',
            pinyin: 'Wǒmen shí diǎn zuǒyòu dào xuéxiào.',
            meaning: 'Chúng tôi khoảng 10 giờ đến trường.',
          },
        ],
      },
      {
        title: '2. Phó từ “才 (3)” biểu thị sự nhấn mạnh',
        pattern: 'S + 才 + Adj/V + 呢',
        explanation:
          "'才' kết hợp với '呢' ở cuối câu để nhấn mạnh mức độ cao hoặc khẳng định mạnh mẽ.",
        examples: [
          {
            hanzi: '今年冬天才冷呢。',
            pinyin: 'Jīnnián dōngtiān cái lěng ne.',
            meaning: 'Mùa đông năm nay mới gọi là lạnh chứ.',
          },
          {
            hanzi: '这本书才有意思呢。',
            pinyin: 'Zhè běn shū cái yǒu yìsi ne.',
            meaning: 'Cuốn sách này mới thú vị làm sao.',
          },
        ],
      },
      {
        title: '3. Phó từ “差不多” (gần như, xấp xỉ)',
        pattern: '差不多 + V/Adj  hoặc  A 跟 B 差不多',
        explanation: 'Biểu thị chênh lệch rất ít, gần đạt tới mức độ nào đó.',
        examples: [
          {
            hanzi: '最冷的一天差不多有零下十七度。',
            pinyin: 'Zuì lěng de yì tiān chàbuduō yǒu líng xià shíqī dù.',
            meaning: 'Ngày lạnh nhất xấp xỉ âm 17 độ.',
          },
          {
            hanzi: '我差不多等了两个小时。',
            pinyin: 'Wǒ chàbuduō děng le liǎng ge xiǎoshí.',
            meaning: 'Tôi đợi gần hai tiếng đồng hồ rồi.',
          },
        ],
      },
      {
        title: '4. Trợ từ ngữ khí “了 (3)” biểu thị sự biến đổi trạng thái',
        pattern: 'Câu trần thuật + 了',
        explanation:
          "'了' đặt ở cuối câu biểu thị tình huống, trạng thái có sự thay đổi mới.",
        examples: [
          { hanzi: '下雨了。', pinyin: 'Xià yǔ le.', meaning: 'Trời mưa rồi.' },
          {
            hanzi: '今年冬天突然变冷了。',
            pinyin: 'Jīnnián dōngtiān tūrán biàn lěng le.',
            meaning: 'Mùa đông năm nay đột nhiên trở lạnh rồi.',
          },
          {
            hanzi: '他现在好点儿了。',
            pinyin: 'Tā xiànzài hǎo diǎnr le.',
            meaning: 'Bây giờ cậu ấy đỡ hơn chút rồi.',
          },
        ],
      },
      {
        title: '5. Cách nói “还可以” (cũng được, tạm ổn)',
        pattern: 'S + 还可以',
        explanation:
          'Biểu thị mức độ trung bình khá: không phải tốt nhất nhưng cũng không tệ.',
        examples: [
          {
            hanzi: '今天天气还可以。',
            pinyin: 'Jīntiān tiānqì hái kěyǐ.',
            meaning: 'Thời tiết hôm nay cũng tạm được.',
          },
          {
            hanzi: '我身体还可以。',
            pinyin: 'Wǒ shēntǐ hái kěyǐ.',
            meaning: 'Sức khỏe của tôi cũng ổn.',
          },
        ],
      },
    ],
    hanzi: {
      radicals: [
        { radical: '雨', name: 'yǔzìtóu (Bộ Vũ trên)', examples: '需、雪、零' },
        {
          radical: '土',
          name: 'tǔzìpáng (Bộ Thổ)',
          examples: '城、地、场、坏、坐',
        },
      ],
      combinations: [
        {
          radical: '雨',
          parts: '雨+而 / 雨+彐 / 雨+令',
          examples: '需、雪、零',
        },
        {
          radical: '土',
          parts: '土+成 / 土+也 / 土+易 / 土+不 / 土+人+人',
          examples: '城、地、场、坏、坐',
        },
      ],
      practiceChars: ['雨', '需', '雪', '零', '城', '地', '场', '坏', '坐'],
    },
    dailyExpressions: [
      {
        hanzi: '让我想想。',
        pinyin: 'Ràng wǒ xiǎngxiang.',
        meaning: 'Để tôi nghĩ xem nào.',
      },
      {
        hanzi: '我该怎么办？',
        pinyin: 'Wǒ gāi zěnme bàn?',
        meaning: 'Tôi nên làm thế nào đây?',
      },
    ],
    exercises: [
      {
        question:
          'Chọn lượng từ đúng cho mưa và tuyết: “已经下了四______大雪。”',
        options: ['条', '场', '双', '遍'],
        answerIndex: 1,
        explanation:
          'Lượng từ dùng cho cơn mưa, trận tuyết là 场 (cháng/chǎng).',
      },
      {
        question:
          '“今年冬天突然变冷了。” Chữ “了” ở cuối câu biểu thị ý nghĩa gì?',
        options: [
          'Sự thay đổi về trạng thái / tình huống',
          'Hành động sẽ xảy ra ở tương lai',
          'Mệnh lệnh',
          'Sự lặp lại',
        ],
        answerIndex: 0,
        explanation:
          'Trợ từ ngữ khí 了 cuối câu diễn tả sự biến đổi trạng thái (từ không lạnh sang lạnh).',
      },
      {
        question: 'Trong câu “以前我爱感冒”, từ “爱” có nghĩa là gì?',
        options: [
          'Yêu đương',
          'Hay, dễ mắc phải (thói quen / đặc điểm)',
          'Thích ăn',
          'Trân trọng',
        ],
        answerIndex: 1,
        explanation:
          "Trong bài 23, 爱 + động từ/tính từ (như 爱感冒) nghĩa là 'dễ bị, hay bị'.",
      },
      {
        question:
          '“冬天最低气温一般在零下十度______。” Điền từ ước lượng đúng:',
        options: ['差不多', '左右', '才', '突然'],
        answerIndex: 1,
        explanation:
          'Cụm số lượng từ + 左右 đặt phía sau để chỉ mức khoảng chừng.',
      },
      {
        question: 'Chữ Hán nào dưới đây có bộ thủ 雨 (yǔzìtóu)?',
        options: ['城', '场', '零', '坐'],
        answerIndex: 2,
        explanation:
          'Chữ 零 (líng — số không / lẻ) gồm bộ 雨 ở trên và 令 ở dưới.',
      },
    ],
  },

  24: {
    id: 24,
    title: '妈妈给我寄来了礼物',
    pinyin: 'Māma gěi wǒ jì lái le lǐwù',
    subtitle: 'My Mom Has Sent Me a Gift — Mẹ gửi quà cho tôi rồi',
    showPinyinDefault: true,
    bookMap: [
      {
        bookKey: 'comp',
        book: 'Tổng hợp 1 (初级综合1)',
        lessonLabel: '第24课 — 妈妈给我寄来了礼物',
        pages: 'tr. 262–272',
      },
      {
        bookKey: 'listen',
        book: 'Nghe 1 (初级听力1)',
        lessonLabel: '第24课 — 我下去找她',
        pages: 'tr. 124–127',
      },
      {
        bookKey: 'rw',
        book: 'Đọc viết 1 (初级读写1)',
        lessonLabel: '第12课 — 春夏秋冬 (Bài 23–24)',
        pages: 'tr. 72–79',
      },
    ],
    texts: [
      {
        id: 'l24_t1',
        title: '课文一 (Bài khóa 1 — Email mời dự tiệc Lễ Tạ ơn)',
        contextNote:
          '马丁给同学们发邮件，请大家参加他们的晚会。(Martin gửi email mời các bạn cùng lớp tham gia tiệc tối.)',
        vocab: [
          {
            hanzi: '亲爱',
            pinyin: "qīn'ài",
            pos: 'adj.',
            meaning: 'thân mến, yêu quý',
          },
          {
            hanzi: '为了',
            pinyin: 'wèile',
            pos: 'prep.',
            meaning: 'để, vì (mục đích)',
          },
          {
            hanzi: '庆祝',
            pinyin: 'qìngzhù',
            pos: 'v.',
            meaning: 'chúc mừng, kỷ niệm, ăn mừng',
          },
          {
            hanzi: '大使馆',
            pinyin: 'dàshǐguǎn',
            pos: 'n.',
            meaning: 'đại sứ quán',
          },
          { hanzi: '层', pinyin: 'céng', pos: 'm.', meaning: 'tầng (tòa nhà)' },
          {
            hanzi: '举行',
            pinyin: 'jǔxíng',
            pos: 'v.',
            meaning: 'tổ chức (buổi lễ, tiệc, cuộc thi)',
          },
          {
            hanzi: '晚会',
            pinyin: 'wǎnhuì',
            pos: 'n.',
            meaning: 'tiệc tối, đêm liên hoan',
          },
          { hanzi: '地址', pinyin: 'dìzhǐ', pos: 'n.', meaning: 'địa chỉ' },
          {
            hanzi: '联系',
            pinyin: 'liánxì',
            pos: 'v.',
            meaning: 'liên hệ, liên lạc',
          },
          {
            hanzi: '如果',
            pinyin: 'rúguǒ',
            pos: 'conj.',
            meaning: 'nếu, nếu như',
          },
          { hanzi: '活动', pinyin: 'huódòng', pos: 'n.', meaning: 'hoạt động' },
          {
            hanzi: '就',
            pinyin: 'jiù',
            pos: 'adv.',
            meaning: 'thì, liền (kết quả tự nhiên)',
          },
          {
            hanzi: '短信',
            pinyin: 'duǎnxìn',
            pos: 'n.',
            meaning: 'tin nhắn (SMS)',
          },
          {
            hanzi: '平安大街',
            pinyin: "Píng'ān Dàjiē",
            pos: 'n.p.',
            meaning: 'Đại lộ Bình An (tên riêng)',
          },
          {
            hanzi: '感恩节',
            pinyin: "Gǎn'ēn Jié",
            pos: 'n.p.',
            meaning: 'Lễ Tạ ơn (Thanksgiving Day)',
          },
        ],
        lines: [
          {
            hanzi:
              '亲爱的朋友：下个星期四是美国的感恩节。为了庆祝这个重要的节日，美国大使馆在国际大厦四层举行晚会。我们很希望您能来参加我们的晚会，也非常欢迎您带朋友一起来。',
            pinyin:
              "Qīn'ài de péngyou: Xià ge xīngqīsì shì Měiguó de Gǎn'ēn Jié. Wèile qìngzhù zhège zhòngyào de jiérì, Měiguó dàshǐguǎn zài Guójì Dàshà sì céng jǔxíng wǎnhuì. Wǒmen hěn xīwàng nín néng lái cānjiā wǒmen de wǎnhuì, yě fēicháng huānyíng nín dài péngyou yìqǐ lái.",
            meaning:
              'Các bạn thân mến: Thứ Năm tuần tới là Lễ Tạ ơn của Mỹ. Để kỷ niệm ngày lễ quan trọng này, Đại sứ quán Mỹ tổ chức tiệc tối tại tầng 4 Tòa nhà Quốc Tế. Chúng tôi rất mong bạn có thể đến tham dự tiệc tối của chúng tôi, cũng rất hoan nghênh bạn đưa bạn bè cùng đi.',
          },
          {
            hanzi:
              '时间：11月25日 晚上18：00到23：00；联系人：马丁；地址：平安大街25号；电话：82645980；手机：15266778821；邮箱：mading1234@hotmail.com。',
            pinyin:
              "Shíjiān: shíyī yuè èrshíwǔ rì wǎnshang shíbā diǎn dào èrshísān diǎn; Liánxìrén: Mǎdīng; Dìzhǐ: Píng'ān Dàjiē èrshíwǔ hào; Diànhuà: bā èr liù sì wǔ jiǔ bā líng; Shǒujī: yāo wǔ èr liù liù qī qī bā bā èr yāo; Yóuxiāng: mading1234@hotmail.com.",
            meaning:
              'Thời gian: 18:00 đến 23:00 tối ngày 25/11; Người liên hệ: Martin; Địa chỉ: Số 25 Đại lộ Bình An; Điện thoại: 82645980; Di động: 15266778821; Email: mading1234@hotmail.com.',
          },
          {
            hanzi:
              '如果您愿意参加这个活动，就给我们发个短信、打个电话或者发个电子邮件。马丁 11月18日',
            pinyin:
              'Rúguǒ nín yuànyi cānjiā zhège huódòng, jiù gěi wǒmen fā ge duǎnxìn, dǎ ge diànhuà huòzhě fā ge diànzǐ yóujiàn. Mǎdīng shíyī yuè shíbā rì.',
            meaning:
              'Nếu bạn sẵn lòng tham gia hoạt động này, hãy nhắn tin, gọi điện hoặc gửi email cho chúng tôi nhé. Martin, ngày 18/11.',
          },
        ],
        questions: ['下星期四美国大使馆有什么活动？', '活动在哪儿举行？'],
      },
      {
        id: 'l24_t2',
        title: '课文二 (Bài khóa 2 — Hẹn nhau cùng đi dự tiệc)',
        vocab: [
          { hanzi: '喂', pinyin: 'wèi', pos: 'int.', meaning: 'a lô, này' },
          {
            hanzi: '全',
            pinyin: 'quán',
            pos: 'adv.',
            meaning: 'toàn bộ, tất cả',
          },
          {
            hanzi: '让',
            pinyin: 'ràng',
            pos: 'v.',
            meaning: 'bảo, cho phép, để',
          },
          { hanzi: '过', pinyin: 'guò', pos: 'v.', meaning: 'qua, đi qua' },
          {
            hanzi: '国际大厦',
            pinyin: 'Guójì Dàshà',
            pos: 'n.p.',
            meaning: 'Tòa nhà Quốc Tế',
          },
          {
            hanzi: '友谊宾馆',
            pinyin: 'Yǒuyì Bīnguǎn',
            pos: 'n.p.',
            meaning: 'Khách sạn Hữu Nghị',
          },
        ],
        lines: [
          {
            speaker: '崔浩',
            hanzi: '喂，是马丁吗？我是崔浩。',
            pinyin: 'Wèi, shì Mǎdīng ma? Wǒ shì Cuī Hào.',
            meaning: 'A lô, Martin phải không? Tớ là Thôi Hạo đây.',
          },
          {
            speaker: '马丁',
            hanzi: '是你呀，你看到我的邮件了吗？你知道我们班有几个人去吗？',
            pinyin:
              'Shì nǐ ya, nǐ kàndào wǒ de yóujiàn le ma? Nǐ zhīdào wǒmen bān yǒu jǐ ge rén qù ma?',
            meaning:
              'Là cậu à, cậu thấy email của tớ chưa? Cậu có biết lớp mình có mấy người đi không?',
          },
          {
            speaker: '崔浩',
            hanzi: '我们班所有的同学都去。',
            pinyin: 'Wǒmen bān suǒyǒu de tóngxué dōu qù.',
            meaning: 'Tất cả các bạn học lớp mình đều đi.',
          },
          {
            speaker: '马丁',
            hanzi: '大家全去？',
            pinyin: 'Dàjiā quán qù?',
            meaning: 'Mọi người đi hết luôn à?',
          },
          {
            speaker: '崔浩',
            hanzi: '对呀。',
            pinyin: 'Duì ya.',
            meaning: 'Đúng vậy.',
          },
          {
            speaker: '马丁',
            hanzi: '太好了！',
            pinyin: 'Tài hǎo le!',
            meaning: 'Tuyệt quá!',
          },
          {
            speaker: '崔浩',
            hanzi: '对了，你能告诉我国际大厦在哪儿吗？',
            pinyin: 'Duì le, nǐ néng gàosu wǒ Guójì Dàshà zài nǎr ma?',
            meaning:
              'À đúng rồi, cậu có thể cho tớ biết Tòa nhà Quốc Tế ở đâu không?',
          },
          {
            speaker: '马丁',
            hanzi: '友谊宾馆东边就是国际大厦。你知道友谊宾馆吧？',
            pinyin:
              'Yǒuyì Bīnguǎn dōngbiān jiù shì Guójì Dàshà. Nǐ zhīdào Yǒuyì Bīnguǎn ba?',
            meaning:
              'Phía đông Khách sạn Hữu Nghị chính là Tòa nhà Quốc Tế. Cậu biết Khách sạn Hữu Nghị chứ?',
          },
          {
            speaker: '崔浩',
            hanzi: '不知道。',
            pinyin: 'Bù zhīdào.',
            meaning: 'Không biết.',
          },
          {
            speaker: '马丁',
            hanzi: '这样吧，下午四点你让大家到我宿舍来，跟我一起过去，怎么样？',
            pinyin:
              'Zhèyàng ba, xiàwǔ sì diǎn nǐ ràng dàjiā dào wǒ sùshè lái, gēn wǒ yìqǐ guòqu, zěnmeyàng?',
            meaning:
              'Thế này nhé, 4 giờ chiều cậu bảo mọi người đến ký túc xá của tớ, rồi đi cùng tớ sang đó, được không?',
          },
          {
            speaker: '崔浩',
            hanzi: '好啊！',
            pinyin: 'Hǎo a!',
            meaning: 'Được đấy!',
          },
          {
            speaker: '马丁',
            hanzi: '晚上用不用我送你们回来呀？',
            pinyin: 'Wǎnshang yòng bu yòng wǒ sòng nǐmen huílai ya?',
            meaning: 'Buổi tối có cần tớ đưa các cậu về không?',
          },
          {
            speaker: '崔浩',
            hanzi: '不用。',
            pinyin: 'Bú yòng.',
            meaning: 'Không cần đâu.',
          },
        ],
        questions: ['马丁的班谁去参加晚会？', '国际大厦在哪儿？'],
      },
      {
        id: 'l24_t3',
        title: '课文三 (Bài khóa 3 — Hỏi đường đi bưu điện lấy quà)',
        vocab: [
          {
            hanzi: '寄',
            pinyin: 'jì',
            pos: 'v.',
            meaning: 'gửi (thư, bưu phẩm)',
          },
          { hanzi: '邮局', pinyin: 'yóujú', pos: 'n.', meaning: 'bưu điện' },
          {
            hanzi: '深',
            pinyin: 'shēn',
            pos: 'adj.',
            meaning: 'đậm, sẫm (màu sắc); sâu',
          },
          { hanzi: '灰色', pinyin: 'huīsè', pos: 'n.', meaning: 'màu xám' },
          { hanzi: '后边', pinyin: 'hòubian', pos: 'n.', meaning: 'phía sau' },
          { hanzi: '书店', pinyin: 'shūdiàn', pos: 'n.', meaning: 'hiệu sách' },
          {
            hanzi: '浅',
            pinyin: 'qiǎn',
            pos: 'adj.',
            meaning: 'nhạt (màu sắc); nông',
          },
          {
            hanzi: '绿色',
            pinyin: 'lǜsè',
            pos: 'n.',
            meaning: 'màu xanh lá cây',
          },
          {
            hanzi: '上边',
            pinyin: 'shàngbian',
            pos: 'n.',
            meaning: 'phía trên, bên trên',
          },
          { hanzi: '护照', pinyin: 'hùzhào', pos: 'n.', meaning: 'hộ chiếu' },
          {
            hanzi: '忘不了',
            pinyin: 'wàng bu liǎo',
            pos: 'phrase',
            meaning: 'không thể quên được',
          },
        ],
        lines: [
          {
            speaker: '马丁',
            hanzi:
              '我妈妈给我寄来了感恩节礼物，可是我还不知道邮局在哪儿。你知道吗？',
            pinyin:
              "Wǒ māma gěi wǒ jì lái le Gǎn'ēn Jié lǐwù, kěshì wǒ hái bù zhīdào yóujú zài nǎr. Nǐ zhīdào ma?",
            meaning:
              'Mẹ tớ gửi quà Lễ Tạ ơn cho tớ, nhưng tớ vẫn chưa biết bưu điện ở đâu. Cậu biết không?',
          },
          {
            speaker: '崔浩',
            hanzi: '知道。你看见前边那个深灰色的大楼了吗？',
            pinyin:
              'Zhīdào. Nǐ kànjiàn qiánbian nàge shēn huīsè de dàlóu le ma?',
            meaning:
              'Biết. Cậu thấy tòa nhà lớn màu xám đậm phía trước kia chưa?',
          },
          {
            speaker: '马丁',
            hanzi: '看见了。',
            pinyin: 'Kànjiàn le.',
            meaning: 'Thấy rồi.',
          },
          {
            speaker: '崔浩',
            hanzi:
              '大楼后边是一个书店和一个超市，邮局就在超市东边，那个楼是浅绿色的，上边还有英文，你一看就知道了。',
            pinyin:
              'Dàlóu hòubian shì yí ge shūdiàn hé yí ge chāoshì, yóujú jiù zài chāoshì dōngbiān, nàge lóu shì qiǎn lǜsè de, shàngbian hái yǒu Yīngwén, nǐ yí kàn jiù zhīdào le.',
            meaning:
              'Phía sau tòa nhà là một hiệu sách và một siêu thị, bưu điện nằm ngay phía đông siêu thị, tòa nhà đó màu xanh lá nhạt, bên trên còn có tiếng Anh, cậu nhìn là biết ngay.',
          },
          {
            speaker: '马丁',
            hanzi: '谢谢了！',
            pinyin: 'Xièxie le!',
            meaning: 'Cảm ơn nhé!',
          },
          {
            speaker: '崔浩',
            hanzi: '不客气。你快去吧，别忘了把护照带去。',
            pinyin: 'Bú kèqi. Nǐ kuài qù ba, bié wàng le bǎ hùzhào dài qù.',
            meaning:
              'Không có gì. Cậu mau đi đi, đừng quên mang theo hộ chiếu đấy.',
          },
          {
            speaker: '马丁',
            hanzi: '忘不了。',
            pinyin: 'Wàng bu liǎo.',
            meaning: 'Không quên được đâu.',
          },
        ],
        questions: ['马丁去邮局干什么？', '邮局在哪儿？'],
      },
    ],
    supplementaryVocab: [
      {
        hanzi: '买来/去',
        pinyin: 'mǎilai / qu',
        pos: 'v.',
        meaning: 'mua về / mua đi',
      },
      {
        hanzi: '走来/去',
        pinyin: 'zǒulai / qu',
        pos: 'v.',
        meaning: 'đi lại đây / đi qua đó',
      },
      {
        hanzi: '拿来/去',
        pinyin: 'nálai / qu',
        pos: 'v.',
        meaning: 'cầm lại đây / cầm đi',
      },
      {
        hanzi: '跑来/去',
        pinyin: 'pǎolai / qu',
        pos: 'v.',
        meaning: 'chạy lại đây / chạy đi',
      },
      {
        hanzi: '跳来/去',
        pinyin: 'tiàolai / qu',
        pos: 'v.',
        meaning: 'nhảy lại / nhảy đi',
      },
      {
        hanzi: '找来/去',
        pinyin: 'zhǎolai / qu',
        pos: 'v.',
        meaning: 'tìm về / đi tìm',
      },
    ],
    grammar: [
      {
        title: '1. Giới từ “为了” chỉ mục đích',
        pattern: '为了 + Mục đích + ，+ Hành động',
        explanation:
          "'为了' đặt trước động từ hoặc cụm danh từ để nêu rõ mục đích của hành động ở vế sau.",
        examples: [
          {
            hanzi: '为了庆祝这个重要的节日，美国大使馆举行晚会。',
            pinyin:
              'Wèile qìngzhù zhège zhòngyào de jiérì, Měiguó dàshǐguǎn jǔxíng wǎnhuì.',
            meaning:
              'Để kỷ niệm ngày lễ quan trọng này, Đại sứ quán Mỹ tổ chức tiệc tối.',
          },
          {
            hanzi: '为了学好汉语，我来到中国。',
            pinyin: 'Wèile xué hǎo Hànyǔ, wǒ lái dào Zhōngguó.',
            meaning: 'Để học tốt tiếng Hán, tôi đã đến Trung Quốc.',
          },
        ],
      },
      {
        title: '2. Câu giả thiết: 如果……，就……',
        pattern: '如果 + Giả thiết + ，（S）+ 就 + Kết quả',
        explanation:
          "'如果' (nếu) nêu điều kiện giả thiết, vế sau thường phối hợp với phó từ '就' (thì).",
        examples: [
          {
            hanzi: '如果您愿意参加这个活动，就给我们发个短信。',
            pinyin:
              'Rúguǒ nín yuànyi cānjiā zhège huódòng, jiù gěi wǒmen fā ge duǎnxìn.',
            meaning:
              'Nếu bạn sẵn lòng tham gia hoạt động này thì nhắn tin cho chúng tôi nhé.',
          },
          {
            hanzi: '如果天气好，我就去爬山。',
            pinyin: 'Rúguǒ tiānqì hǎo, wǒ jiù qù pá shān.',
            meaning: 'Nếu thời tiết đẹp thì tôi đi leo núi.',
          },
        ],
      },
      {
        title: '3. Câu tồn tại dùng “是” (2)',
        pattern: 'Từ chỉ phương vị / địa điểm + 是 + Người / Vật',
        explanation:
          "Dùng '是' sau từ chỉ vị trí để biểu thị sự tồn tại xác định của người hoặc vật tại nơi đó.",
        examples: [
          {
            hanzi: '友谊宾馆东边就是国际大厦。',
            pinyin: 'Yǒuyì Bīnguǎn dōngbiān jiù shì Guójì Dàshà.',
            meaning: 'Phía đông Khách sạn Hữu Nghị chính là Tòa nhà Quốc Tế.',
          },
          {
            hanzi: '大楼后边是书店和超市。',
            pinyin: 'Dàlóu hòubian shì shūdiàn hé chāoshì.',
            meaning: 'Phía sau tòa nhà lớn là hiệu sách và siêu thị.',
          },
        ],
      },
      {
        title: '4. Bổ ngữ xu hướng đơn: V + 来 / 去',
        pattern: 'V + 处所宾语 + 来/去  hoặc  V + 来/去 + 一般宾语',
        explanation:
          "'来' chỉ hướng tiến về phía người nói, '去' chỉ hướng rời xa người nói. Nếu tân ngữ là nơi chốn thì đặt trước 来/去; nếu là danh từ thông thường có thể đặt sau 来/去.",
        examples: [
          {
            hanzi: '他回宿舍去了。',
            pinyin: 'Tā huí sùshè qù le.',
            meaning: 'Cậu ấy về ký túc xá rồi.',
          },
          {
            hanzi: '我妈妈给我寄来了感恩节礼物。',
            pinyin: "Wǒ māma gěi wǒ jì lái le Gǎn'ēn Jié lǐwù.",
            meaning: 'Mẹ tôi gửi quà Lễ Tạ ơn tới cho tôi rồi.',
          },
        ],
      },
      {
        title: '5. Câu chữ “把” (2) kết hợp bổ ngữ xu hướng',
        pattern: 'S + 把 + O + V + 来 / 去',
        explanation:
          'Diễn tả hành động làm thay đổi vị trí của tân ngữ hướng về phía người nói (来) hoặc ra xa người nói (去).',
        examples: [
          {
            hanzi: '别忘了把护照带去。',
            pinyin: 'Bié wàng le bǎ hùzhào dài qù.',
            meaning: 'Đừng quên mang hộ chiếu theo nhé.',
          },
          {
            hanzi: '妈妈把药寄来了。',
            pinyin: 'Māma bǎ yào jì lái le.',
            meaning: 'Mẹ gửi thuốc tới rồi.',
          },
        ],
      },
    ],
    hanzi: {
      radicals: [
        {
          radical: '走',
          name: 'zǒuzìpáng (Bộ Tẩu)',
          examples: '超、趣、起、趟',
        },
        {
          radical: '忄',
          name: 'shùxīnpáng (Bộ Tâm đứng)',
          examples: '忙、快、慢、惯、情',
        },
      ],
      combinations: [
        {
          radical: '走',
          parts: '走+召 / 走+取 / 走+己 / 走+尚',
          examples: '超、趣、起、趟',
        },
        {
          radical: '忄',
          parts: '忄+亡 / 忄+夬 / 忄+曼 / 忄+贯 / 忄+青',
          examples: '忙、快、慢、惯、情',
        },
      ],
      practiceChars: ['超', '趣', '起', '趟', '忙', '慢', '惯'],
    },
    dailyExpressions: [
      {
        hanzi: '请稍等一下。',
        pinyin: 'Qǐng shāo děng yíxià.',
        meaning: 'Xin vui lòng đợi một lát.',
      },
      {
        hanzi: '我该走了，再见。',
        pinyin: 'Wǒ gāi zǒu le, zàijiàn.',
        meaning: 'Tôi phải đi rồi, tạm biệt.',
      },
    ],
    exercises: [
      {
        question: 'Chọn trật tự đúng với tân ngữ chỉ nơi chốn “宿舍”:',
        options: [
          '他回去了宿舍。',
          '他回宿舍去了。',
          '他宿舍回去了。',
          '他去回宿舍了。',
        ],
        answerIndex: 1,
        explanation:
          'Khi tân ngữ chỉ nơi chốn (宿舍), bắt buộc đặt giữa động từ và 来/去: 回宿舍去了.',
      },
      {
        question:
          'Điền liên từ thích hợp: “______庆祝这个重要的节日，大使馆举行了晚会。”',
        options: ['如果', '为了', '虽然', '但是'],
        answerIndex: 1,
        explanation: '为了 + mục đích (để chúc mừng ngày lễ quan trọng này).',
      },
      {
        question:
          'Người nói đang ở tầng trên, thấy Lâm Na đi lên, người nói sẽ nói thế nào?',
        options: [
          '林娜上去了。',
          '林娜上来了。',
          '林娜下来了。',
          '林娜出去了。',
        ],
        answerIndex: 1,
        explanation:
          'Hướng di chuyển tiến lại gần người nói ở tầng trên nên dùng 上来了.',
      },
      {
        question:
          '“你快去邮局吧，别忘了把护照______。” Điền bổ ngữ xu hướng đúng:',
        options: ['带来', '带去', '回来', '进来'],
        answerIndex: 1,
        explanation:
          'Mang hộ chiếu đi đến bưu điện (rời xa người nói) nên dùng 带去.',
      },
      {
        question: 'Chữ Hán nào dưới đây mang bộ 忄 (shùxīnpáng — bộ Tâm đứng)?',
        options: ['超', '趟', '惯', '起'],
        answerIndex: 2,
        explanation: 'Chữ 惯 (guàn — quen) gồm bộ 忄 bên trái và 贯 bên phải.',
      },
    ],
  },

  25: {
    id: 25,
    title: '我听不懂他们说的话',
    pinyin: 'Wǒ tīng bu dǒng tāmen shuō de huà',
    subtitle:
      "I Don't Understand What They Said — Tôi nghe không hiểu lời họ nói",
    showPinyinDefault: true,
    bookMap: [
      {
        bookKey: 'comp',
        book: 'Tổng hợp 1 (初级综合1)',
        lessonLabel: '第25课 — 我听不懂他们说的话 (+Tổng kết tr.283–284)',
        pages: 'tr. 273–284',
      },
      {
        bookKey: 'listen',
        book: 'Nghe 1 (初级听力1)',
        lessonLabel: '第25课 — 躺在地上的这个人怎么了',
        pages: 'tr. 128–132',
      },
      {
        bookKey: 'rw',
        book: 'Đọc viết 1 (初级读写1)',
        lessonLabel: '第13课 — 认识新朋友，不忘老朋友 (Bài 25–26)',
        pages: 'tr. 80–87',
      },
    ],
    texts: [
      {
        id: 'l25_t1',
        title:
          '课文一 (Bài khóa 1 — Nghe hiểu tiếng Trung ngoài đời thực & trong bệnh viện)',
        vocab: [
          { hanzi: '懂', pinyin: 'dǒng', pos: 'v.', meaning: 'hiểu' },
          {
            hanzi: '话',
            pinyin: 'huà',
            pos: 'n.',
            meaning: 'lời nói, tiếng nói',
          },
          {
            hanzi: '出租（汽）车',
            pinyin: 'chūzū (qì) chē',
            pos: 'n.',
            meaning: 'xe taxi',
          },
          {
            hanzi: '虽然',
            pinyin: 'suīrán',
            pos: 'conj.',
            meaning: 'tuy rằng, mặc dù',
          },
          {
            hanzi: '司机',
            pinyin: 'sījī',
            pos: 'n.',
            meaning: 'tài xế, lái xe',
          },
          {
            hanzi: '住院',
            pinyin: 'zhù yuàn',
            pos: 'v.o.',
            meaning: 'nằm viện, nhập viện',
          },
          { hanzi: '担心', pinyin: 'dānxīn', pos: 'v.', meaning: 'lo lắng' },
          { hanzi: '护士', pinyin: 'hùshi', pos: 'n.', meaning: 'y tá' },
          { hanzi: '机会', pinyin: 'jīhuì', pos: 'n.', meaning: 'cơ hội' },
          {
            hanzi: '感觉',
            pinyin: 'gǎnjué',
            pos: 'v./n.',
            meaning: 'cảm thấy, cảm giác',
          },
        ],
        lines: [
          {
            hanzi:
              '上课的时候，我能听懂老师说的话。可是到了大街上，很多中国人说的话我常常听不懂。坐出租车的时候，虽然我很喜欢跟司机聊天儿，但是他们说话太快，我常常听不懂。',
            pinyin:
              'Shàng kè de shíhou, wǒ néng tīng dǒng lǎoshī shuō de huà. Kěshì dào le dàjiē shang, hěn duō Zhōngguórén shuō de huà wǒ chángcháng tīng bu dǒng. Zuò chūzūchē de shíhou, suīrán wǒ hěn xǐhuan gēn sījī liáo tiānr, dànshì tāmen shuō huà tài kuài, wǒ chángcháng tīng bu dǒng.',
            meaning:
              'Khi lên lớp, tôi có thể nghe hiểu lời thầy giáo nói. Nhưng ra đến ngoài đường phố, lời của nhiều người Trung Quốc nói tôi thường nghe không hiểu. Lúc đi taxi, tuy tôi rất thích trò chuyện với tài xế nhưng họ nói nhanh quá, tôi thường nghe không hiểu.',
          },
          {
            hanzi:
              '我生病住院的时候，也担心听不懂医生和护士说的话。可是他们知道我是外国人，跟我说话很慢，我都能听懂。还有，很多中国人也喜欢跟我聊天儿。我每天能有机会跟这么多中国人练习汉语，感觉很不错。',
            pinyin:
              'Wǒ shēng bìng zhù yuàn de shíhou, yě dānxīn tīng bu dǒng yīshēng hé hùshi shuō de huà. Kěshì tāmen zhīdào wǒ shì wàiguórén, gēn wǒ shuō huà hěn màn, wǒ dōu néng tīng dǒng. Hái yǒu, hěn duō Zhōngguórén yě xǐhuan gēn wǒ liáo tiānr. Wǒ měitiān néng yǒu jīhuì gēn zhème duō Zhōngguórén liànxí Hànyǔ, gǎnjué hěn búcuò.',
            meaning:
              'Khi tôi bị ốm nằm viện, cũng lo lắng nghe không hiểu lời bác sĩ và y tá nói. Nhưng họ biết tôi là người nước ngoài nên nói chuyện với tôi rất chậm, tôi đều nghe hiểu hết. Hơn nữa, rất nhiều người Trung Quốc cũng thích trò chuyện với tôi. Mỗi ngày tôi đều có cơ hội luyện tập tiếng Hán với nhiều người Trung Quốc như vậy, cảm giác rất tuyệt.',
          },
        ],
        questions: [
          '“我”能听懂一般中国人说的话吗？为什么？',
          '“我”在医院的时候，能不能听懂医生和护士的话？',
        ],
      },
      {
        id: 'l25_t2',
        title: '课文二 (Bài khóa 2 — Thăm Thôi Hạo trong bệnh viện)',
        contextNote:
          '李老师和同学们去医院看崔浩。(Thầy Lý và các bạn cùng lớp vào bệnh viện thăm Thôi Hạo.)',
        vocab: [
          { hanzi: '早', pinyin: 'zǎo', pos: 'adj.', meaning: 'sớm' },
          {
            hanzi: '出院',
            pinyin: 'chū yuàn',
            pos: 'v.o.',
            meaning: 'xuất viện, ra viện',
          },
          {
            hanzi: '好好儿',
            pinyin: 'hǎohāor',
            pos: 'adv.',
            meaning: 'tử tế, đàng hoàng, hết mình',
          },
          { hanzi: '饿', pinyin: 'è', pos: 'adj.', meaning: 'đói' },
          {
            hanzi: '光盘',
            pinyin: 'guāngpán',
            pos: 'n.',
            meaning: 'đĩa CD / VCD / DVD',
          },
          { hanzi: '关心', pinyin: 'guānxīn', pos: 'v.', meaning: 'quan tâm' },
        ],
        lines: [
          {
            speaker: '李一民',
            hanzi: '崔浩，你现在感觉怎么样了？',
            pinyin: 'Cuī Hào, nǐ xiànzài gǎnjué zěnmeyàng le?',
            meaning: 'Thôi Hạo, bây giờ em cảm thấy thế nào rồi?',
          },
          {
            speaker: '崔浩',
            hanzi: '好点儿了。我真想早点儿出院，回学校去。',
            pinyin:
              'Hǎo diǎnr le. Wǒ zhēn xiǎng zǎo diǎnr chū yuàn, huí xuéxiào qù.',
            meaning:
              'Đỡ hơn chút rồi ạ. Em thật sự muốn xuất viện sớm một chút để về trường.',
          },
          {
            speaker: '李一民',
            hanzi: '别着急，好好儿休息休息。这是我包的饺子，你吃点儿吧。',
            pinyin:
              'Bié zháojí, hǎohāor xiūxi xiūxi. Zhè shì wǒ bāo de jiǎozi, nǐ chī diǎnr ba.',
            meaning:
              'Đừng vội, cứ nghỉ ngơi cho thật tốt đi. Đây là sủi cảo thầy gói, em ăn một chút đi.',
          },
          {
            speaker: '崔浩',
            hanzi: '我真饿了。您做的饺子真好吃！',
            pinyin: 'Wǒ zhēn è le. Nín zuò de jiǎozi zhēn hǎochī!',
            meaning: 'Em đói thật rồi. Sủi cảo thầy làm ngon quá!',
          },
          {
            speaker: '林娜',
            hanzi:
              '你看，这是你要的书和音乐光盘，有时间你可以听听音乐、看看书。',
            pinyin:
              'Nǐ kàn, zhè shì nǐ yào de shū hé yīnyuè guāngpán, yǒu shíjiān nǐ kěyǐ tīngting yīnyuè, kànkan shū.',
            meaning:
              'Cậu xem, đây là sách và đĩa nhạc cậu cần, lúc rảnh cậu có thể nghe nhạc, đọc sách.',
          },
          {
            speaker: '马丁',
            hanzi: '这是你喜欢的水果。',
            pinyin: 'Zhè shì nǐ xǐhuan de shuǐguǒ.',
            meaning: 'Đây là hoa quả cậu thích.',
          },
          {
            speaker: '崔浩',
            hanzi: '谢谢你们的关心！',
            pinyin: 'Xièxie nǐmen de guānxīn!',
            meaning: 'Cảm ơn sự quan tâm của mọi người!',
          },
        ],
        questions: [
          '崔浩现在感觉怎么样了？',
          '李老师和同学们给崔浩带了什么东西？',
        ],
      },
      {
        id: 'l25_t3',
        title: '课文三 (Bài khóa 3 — Bí quyết luyện nghe nói tiếng Hán)',
        vocab: [
          {
            hanzi: '部分',
            pinyin: 'bùfen',
            pos: 'n.',
            meaning: 'bộ phận, phần',
          },
          {
            hanzi: '谈',
            pinyin: 'tán',
            pos: 'v.',
            meaning: 'nói chuyện, bàn luận, trò chuyện',
          },
          { hanzi: '些', pinyin: 'xiē', pos: 'm.', meaning: 'một vài, một số' },
          { hanzi: '经济', pinyin: 'jīngjì', pos: 'n.', meaning: 'kinh tế' },
          {
            hanzi: '发展',
            pinyin: 'fāzhǎn',
            pos: 'n./v.',
            meaning: 'phát triển',
          },
          {
            hanzi: '变化',
            pinyin: 'biànhuà',
            pos: 'n.',
            meaning: 'thay đổi, biến hóa',
          },
          {
            hanzi: '生活',
            pinyin: 'shēnghuó',
            pos: 'n.',
            meaning: 'cuộc sống, sinh hoạt',
          },
          { hanzi: '比如', pinyin: 'bǐrú', pos: 'v.', meaning: 'ví dụ như' },
          { hanzi: '留学', pinyin: 'liú xué', pos: 'v.o.', meaning: 'du học' },
          {
            hanzi: '普通',
            pinyin: 'pǔtōng',
            pos: 'adj.',
            meaning: 'phổ thông, bình thường',
          },
          { hanzi: '像', pinyin: 'xiàng', pos: 'v.', meaning: 'giống, như' },
          {
            hanzi: '那样',
            pinyin: 'nàyàng',
            pos: 'pron.',
            meaning: 'như thế, như vậy',
          },
          {
            hanzi: '方法',
            pinyin: 'fāngfǎ',
            pos: 'n.',
            meaning: 'phương pháp, cách thức',
          },
        ],
        lines: [
          {
            speaker: '马丁',
            hanzi: '你和中国人一起聊天儿，能听懂他们说的话吗？',
            pinyin:
              'Nǐ hé Zhōngguórén yìqǐ liáo tiānr, néng tīng dǒng tāmen shuō de huà ma?',
            meaning:
              'Cậu trò chuyện với người Trung Quốc thì có nghe hiểu lời họ nói không?',
          },
          {
            speaker: '崔浩',
            hanzi: '大部分能听懂，只有一小部分听不懂。',
            pinyin:
              'Dà bùfen néng tīng dǒng, zhǐ yǒu yì xiǎo bùfen tīng bu dǒng.',
            meaning:
              'Đại bộ phận là nghe hiểu được, chỉ có một phần nhỏ nghe không hiểu.',
          },
          {
            speaker: '马丁',
            hanzi: '你们都谈些什么呢？',
            pinyin: 'Nǐmen dōu tán xiē shénme ne?',
            meaning: 'Các cậu thường nói những chuyện gì thế?',
          },
          {
            speaker: '崔浩',
            hanzi:
              '谈中国的经济发展，中国的变化，中国人的生活。当然也谈韩国的事情。',
            pinyin:
              'Tán Zhōngguó de jīngjì fāzhǎn, Zhōngguó de biànhuà, Zhōngguórén de shēnghuó. Dāngrán yě tán Hánguó de shìqing.',
            meaning:
              'Nói về sự phát triển kinh tế của Trung Quốc, sự thay đổi của Trung Quốc, cuộc sống của người Trung Quốc. Đương nhiên cũng nói cả chuyện của Hàn Quốc nữa.',
          },
          {
            speaker: '马丁',
            hanzi: '他们对什么事情感兴趣？',
            pinyin: 'Tāmen duì shénme shìqing gǎn xìngqù?',
            meaning: 'Họ hứng thú với những chuyện gì?',
          },
          {
            speaker: '崔浩',
            hanzi:
              '比如，来中国留学的韩国人为什么那么多？普通韩国人的生活真的像电视上那样吗？',
            pinyin:
              'Bǐrú, lái Zhōngguó liú xué de Hánguórén wèi shénme nàme duō? Pǔtōng Hánguórén de shēnghuó zhēn de xiàng diànshì shang nàyàng ma?',
            meaning:
              'Ví dụ như: tại sao người Hàn Quốc sang Trung Quốc du học lại nhiều như vậy? Cuộc sống của người Hàn Quốc bình thường có thật sự giống như trên ti vi không?',
          },
          {
            speaker: '马丁',
            hanzi:
              '这些问题很有意思。虽然你学汉语的时间不长，但是你学到的东西很多。',
            pinyin:
              'Zhèxiē wèntí hěn yǒu yìsi. Suīrán nǐ xué Hànyǔ de shíjiān bù cháng, dànshì nǐ xué dào de dōngxi hěn duō.',
            meaning:
              'Những vấn đề này thú vị thật đấy. Tuy thời gian cậu học tiếng Hán không dài, nhưng những thứ cậu học được lại rất nhiều.',
          },
          {
            speaker: '崔浩',
            hanzi: '是啊，多听、多说是练习汉语最好的方法。',
            pinyin:
              'Shì a, duō tīng, duō shuō shì liànxí Hànyǔ zuì hǎo de fāngfǎ.',
            meaning:
              'Đúng vậy, nghe nhiều, nói nhiều là phương pháp luyện tiếng Hán tốt nhất.',
          },
        ],
        questions: ['崔浩和中国人一起聊天儿都聊什么？', '中国人问崔浩什么？'],
      },
    ],
    supplementaryVocab: [
      {
        hanzi: '普通话',
        pinyin: 'pǔtōnghuà',
        pos: 'n.',
        meaning: 'tiếng phổ thông (Trung Quốc)',
      },
      {
        hanzi: '方言',
        pinyin: 'fāngyán',
        pos: 'n.',
        meaning: 'tiếng địa phương, phương ngữ',
      },
      {
        hanzi: '广东话',
        pinyin: 'Guǎngdōnghuà',
        pos: 'n.',
        meaning: 'tiếng Quảng Đông',
      },
      {
        hanzi: '制造',
        pinyin: 'zhìzào',
        pos: 'v.',
        meaning: 'chế tạo, sản xuất',
      },
    ],
    grammar: [
      {
        title: '1. Định ngữ (2): Động từ / Cụm chủ vị làm định ngữ',
        pattern: 'V / VP / SP + 的 + Danh từ trung tâm',
        explanation:
          "Khi động từ, cụm động từ hoặc cụm chủ vị làm định ngữ bổ nghĩa cho danh từ, bắt buộc phải có trợ từ kết cấu '的' ở giữa.",
        examples: [
          {
            hanzi: '我能听懂老师说的话。',
            pinyin: 'Wǒ néng tīng dǒng lǎoshī shuō de huà.',
            meaning: 'Tôi có thể nghe hiểu lời thầy giáo nói.',
          },
          {
            hanzi: '这是我包的饺子。',
            pinyin: 'Zhè shì wǒ bāo de jiǎozi.',
            meaning: 'Đây là sủi cảo tôi gói.',
          },
          {
            hanzi: '多听、多说是练习汉语的方法。',
            pinyin: 'Duō tīng, duō shuō shì liànxí Hànyǔ de fāngfǎ.',
            meaning: 'Nghe nhiều, nói nhiều là phương pháp luyện tiếng Hán.',
          },
        ],
      },
      {
        title: '2. Bổ ngữ khả năng sơ cấp: 听得懂 / 听不懂',
        pattern: 'V + 得 + Bổ ngữ (khẳng định)  /  V + 不 + Bổ ngữ (phủ định)',
        explanation:
          "'听得懂' nghĩa là có khả năng nghe hiểu; '听不懂' nghĩa là không thể nghe hiểu được.",
        examples: [
          {
            hanzi: '很多中国人说的话我常常听不懂。',
            pinyin:
              'Hěn duō Zhōngguórén shuō de huà wǒ chángcháng tīng bu dǒng.',
            meaning:
              'Lời nhiều người Trung Quốc nói tôi thường nghe không hiểu.',
          },
          {
            hanzi: '他们说话很慢，我都能听懂。',
            pinyin: 'Tāmen shuō huà hěn màn, wǒ dōu néng tīng dǒng.',
            meaning: 'Họ nói chuyện rất chậm nên tôi đều có thể nghe hiểu.',
          },
        ],
      },
      {
        title: '3. Câu chuyển ngoặt: 虽然……，但是 / 可是……',
        pattern: '虽然 + Sự thật 1 + ，但是 / 可是 + Sự thật 2',
        explanation:
          "'虽然' (tuy rằng) thừa nhận một sự thật ở vế trước, vế sau dùng '但是' hoặc '可是' (nhưng) để nêu ý trái ngược.",
        examples: [
          {
            hanzi: '虽然我很喜欢跟司机聊天儿，但是他们说话太快，我常常听不懂。',
            pinyin:
              'Suīrán wǒ hěn xǐhuan gēn sījī liáo tiānr, dànshì tāmen shuō huà tài kuài, wǒ chángcháng tīng bu dǒng.',
            meaning:
              'Tuy tôi rất thích trò chuyện với tài xế nhưng họ nói nhanh quá, tôi thường nghe không hiểu.',
          },
          {
            hanzi: '虽然已经冬天了，天气还是很暖和。',
            pinyin: 'Suīrán yǐjīng dōngtiān le, tiānqì hái hěn nuǎnhuo.',
            meaning: 'Tuy đã là mùa đông rồi nhưng thời tiết vẫn rất ấm áp.',
          },
        ],
      },
      {
        title: '4. Phó từ “好好儿” (tử tế, hết mình, thật tốt)',
        pattern: '好好儿 + V',
        explanation:
          "'好好儿' (hǎohāor) đứng trước động từ làm trạng ngữ, biểu thị làm việc gì đó một cách tận tâm, chu đáo, hết mức.",
        examples: [
          {
            hanzi: '别着急，好好儿休息休息。',
            pinyin: 'Bié zháojí, hǎohāor xiūxi xiūxi.',
            meaning: 'Đừng vội, hãy nghỉ ngơi cho thật tốt đi.',
          },
          {
            hanzi: '我一定要好好儿学习。',
            pinyin: 'Wǒ yídìng yào hǎohāor xuéxí.',
            meaning: 'Tôi nhất định phải học tập thật chăm chỉ.',
          },
        ],
      },
    ],
    hanzi: {
      radicals: [
        {
          radical: '攵',
          name: 'fǎnwénpáng (Bộ Phộc)',
          examples: '教、收、数、放',
        },
        {
          radical: '饣',
          name: 'shízìpáng (Bộ Thực)',
          examples: '馆、饭、饺、饼、饿',
        },
      ],
      combinations: [
        {
          radical: '攵',
          parts: '孝+攵 / 丩+攵 / 娄+攵 / 方+攵',
          examples: '教、收、数、放',
        },
        {
          radical: '饣',
          parts: '饣+官 / 饣+反 / 饣+交 / 饣+并 / 饣+我',
          examples: '馆、饭、饺、饼、饿',
        },
      ],
      practiceChars: ['教', '收', '数', '放', '馆', '饺', '饼', '饿'],
    },
    dailyExpressions: [
      {
        hanzi: '我喜欢吃烤鸭。',
        pinyin: 'Wǒ xǐhuan chī kǎoyā.',
        meaning: 'Tôi thích ăn vịt quay.',
      },
      {
        hanzi: '我不喜欢饺子。',
        pinyin: 'Wǒ bù xǐhuan jiǎozi.',
        meaning: 'Tôi không thích ăn sủi cảo.',
      },
    ],
    exercises: [
      {
        question: 'Chọn câu đúng ngữ pháp với định ngữ là cụm chủ vị:',
        options: [
          '我做饺子很好吃。',
          '我做的饺子很好吃。',
          '做的我饺子很好吃。',
          '饺子我做的很好吃。',
        ],
        answerIndex: 1,
        explanation:
          'Cụm chủ vị 我做 làm định ngữ cho danh từ 饺子 phải có trợ từ 的 ở giữa: 我做的饺子.',
      },
      {
        question: '“老师说话很慢，我都能______；司机说话太快，我常常______。”',
        options: [
          '听不懂 / 听得懂',
          '听懂 / 听不懂',
          '听见 / 听不见',
          '听完 / 听不完',
        ],
        answerIndex: 1,
        explanation:
          'Nói chậm thì nghe hiểu (能听懂), nói quá nhanh thì nghe không hiểu (听不懂).',
      },
      {
        question:
          '“______你学汉语的时间不长，______你学到的东西很多。” Điền cặp liên từ đúng:',
        options: ['因为 / 所以', '虽然 / 但是', '如果 / 就', '不但 / 而且'],
        answerIndex: 1,
        explanation:
          'Quan hệ nhượng bộ - chuyển ngoặt dùng cặp 虽然……，但是…… (Tuy…… nhưng……).',
      },
      {
        question:
          'Trong bệnh viện (课文二), thầy Lý mang gì đến thăm Thôi Hạo?',
        options: [
          'Sách và đĩa nhạc',
          'Hoa quả tươi',
          'Sủi cảo do thầy tự gói',
          'Thuốc cảm',
        ],
        answerIndex: 2,
        explanation:
          'Thầy Lý nói: “这是我包的饺子，你吃点儿吧。” (Còn sách & đĩa nhạc là của Lâm Na, hoa quả là của Martin).',
      },
      {
        question: 'Chữ Hán nào dưới đây có bộ 饣 (shízìpáng — bộ Thực)?',
        options: ['教', '放', '饿', '收'],
        answerIndex: 2,
        explanation: 'Chữ 饿 (è — đói) gồm bộ 饣 bên trái và chữ 我 bên phải.',
      },
    ],
  },
};
