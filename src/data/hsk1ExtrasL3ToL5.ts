import { diagram, picture } from './hsk1Art';
import type { Hsk1LessonTextbookExtras } from './hsk1ExtrasTypes';

/**
 * Dữ liệu bổ sung chuẩn SGK 《新HSK教程 1》 (HSK 1 – 3.0) cho Bài 3, Bài 4 và Bài 5.
 * Trích xuất 100% trung thực từ các trang sách giáo khoa:
 * - Bài 3 (pp. 010–017): Grammar Practice, Comprehensive Exercises, Classroom Activity, Learning Summary (1~3课)
 * - Bài 4 (pp. 018–026): Warm-Up, Listening Checks (Text 2 & 3), Grammar Practice (#4), Comprehensive Exercises, Classroom Activity
 * - Bài 5 (pp. 027–034): Warm-Up, Listening Checks (Text 2 & 3), Comprehensive Exercises, Classroom Activity
 */
export const HSK1_EXTRAS_L3_TO_L5: Record<number, Hsk1LessonTextbookExtras> = {
  // ===========================================================================
  // LESSON 3: 我是中国人 (pp. 010–017)
  // ===========================================================================
  3: {
    lessonNumber: 3,

    grammarPractices: [
      {
        textNumber: 1,
        grammarNumberLabel: '2',
        instructionZh: '完成对话。',
        instructionVi: 'Hoàn thành đoạn hội thoại (áp dụng trợ từ kết cấu “的” và quy tắc lược bỏ “的” trước danh từ chỉ người/thân thuộc).',
        items: [
          {
            id: 'l3-g2-p1',
            promptZh: 'A：这是我（ ）。\nB：老师，您好！',
            promptPinyin: 'A: Zhè shì wǒ ( ).\nB: Lǎoshī, nín hǎo!',
            promptVi: 'A: Đây là ( ) của tôi.\nB: Em chào thầy/cô ạ!',
            acceptedAnswers: ['老师', '中文老师', '的老师', '的中文老师'],
            sampleAnswerZh: '老师',
            sampleAnswerPinyin: 'lǎoshī',
            sampleAnswerVi: 'thầy/cô giáo (A: 这是我老师。— Trước danh từ chỉ người sau đại từ nhân xưng có thể lược bỏ “的”.)',
          },
          {
            id: 'l3-g2-p2',
            promptZh: '李文：请问，你（ ）叫什么名字？\n白家月：我（ ）叫王一飞。',
            promptPinyin: 'Lǐ Wén: Qǐngwèn, nǐ ( ) jiào shénme míngzi?\nBái Jiāyuè: Wǒ ( ) jiào Wáng Yīfēi.',
            promptVi: 'Lý Văn: Xin hỏi, ( ) của bạn tên là gì?\nBạch Gia Nguyệt: ( ) của tôi tên là Vương Nhất Phi.',
            acceptedAnswers: ['中文老师', '老师', '的中文老师', '的老师'],
            sampleAnswerZh: '中文老师',
            sampleAnswerPinyin: 'Zhōngwén lǎoshī',
            sampleAnswerVi: 'giáo viên tiếng Trung (请问，你中文老师叫什么名字？ / 我中文老师叫王一飞。)',
          },
        ],
      },
    ],

    comprehensiveExercises: {
      pageNumber: '015',
      wordBank: {
        instructionZh: '选词填空。',
        instructionVi: 'Chọn từ/cụm từ thích hợp điền vào chỗ trống.',
        bank: [
          { key: 'A', hanzi: '哪', pinyin: 'nǎ', meaningVi: 'nào' },
          { key: 'B', hanzi: '吗', pinyin: 'ma', meaningVi: 'không (trợ từ nghi vấn cuối câu)' },
          { key: 'C', hanzi: '谁', pinyin: 'shéi', meaningVi: 'ai' },
          { key: 'D', hanzi: '中国人', pinyin: 'Zhōngguó rén', meaningVi: 'người Trung Quốc' },
          { key: 'E', hanzi: '想', pinyin: 'xiǎng', meaningVi: 'nhớ (nhung)' },
        ],
        items: [
          {
            id: 'l3-wb-1',
            promptZh: '你工作忙____？',
            promptVi: 'Công việc của bạn có bận không?',
            correctKeys: ['B'],
            explanationVi: 'Cuối câu trần thuật thêm trợ từ ngữ khí “吗 (ma)” để tạo câu hỏi Có/Không.',
          },
          {
            id: 'l3-wb-2',
            promptZh: '我很____你们。',
            promptVi: 'Tôi rất nhớ các bạn / mọi người.',
            correctKeys: ['E'],
            explanationVi: '“想 (xiǎng)” trong Bài 3 mang nghĩa là “nhớ (ai đó)”: 我很想你们。',
          },
          {
            id: 'l3-wb-3',
            promptZh: '白家月：你是____国人？\n李文：我是____。',
            promptVi: 'Bạch Gia Nguyệt: Bạn là người nước nào?\nLý Văn: Tôi là người Trung Quốc.',
            correctKeys: ['A', 'D'],
            explanationVi: 'Hỏi quốc tịch dùng “哪国人 (nǎ guó rén)”; Lý Văn là người Trung Quốc nên đáp “我是中国人。”.',
          },
          {
            id: 'l3-wb-4',
            promptZh: '白家月：她是____？\n安妮：她是陈天中的女朋友。',
            promptVi: 'Bạch Gia Nguyệt: Cô ấy là ai?\nAn Ni: Cô ấy là bạn gái của Trần Thiên Trung.',
            correctKeys: ['C'],
            explanationVi: 'Hỏi danh tính người dùng đại từ nghi vấn “谁 (shéi / shuí)”.',
          },
        ],
      },
      pictureComplete: {
        instructionZh: '用本课新学的词语和语言点描述图片。',
        instructionVi: 'Dùng từ ngữ và điểm ngữ pháp mới học trong bài để mô tả các bức ảnh dưới đây.',
        items: [
          {
            id: 'l3-pic-1',
            crop: picture(15, 'words01', 20, 'Trần Thiên Trung đứng khoanh tay giữa hàng cây (SGK trang 15)'),
            templateZh: '他____陈天中，是泰国人，他____也____泰国人。',
            templateVi: 'Anh ấy (1) Trần Thiên Trung, là người Thái Lan, (2) của anh ấy cũng (3) người Thái Lan.',
            hintWords: ['叫 / 是', '女朋友', '是'],
            blankAcceptedAnswers: [
              ['叫', '是'],
              ['女朋友', '的女朋友'],
              ['是'],
            ],
            sampleFullZh: '他叫陈天中，是泰国人，他女朋友也是泰国人。',
            sampleFullPinyin: 'Tā jiào Chén Tiānzhōng, shì Tàiguó rén, tā nǚpéngyou yě shì Tàiguó rén.',
            sampleFullVi: 'Anh ấy tên là Trần Thiên Trung, là người Thái Lan, bạn gái anh ấy cũng là người Thái Lan.',
          },
          {
            id: 'l3-pic-2',
            crop: picture(15, 'words02', 1, 'Cô giáo Vương Nhất Phi làm việc tại bàn văn phòng (SGK trang 15)'),
            templateZh: '王一飞是____中文老师，她____很____。',
            templateVi: 'Vương Nhất Phi là giáo viên tiếng Trung (1), (2) của cô ấy rất (3).',
            hintWords: ['白家月的 / 我的', '工作', '忙'],
            blankAcceptedAnswers: [
              ['白家月的', '白家月', '我的', '我们的', '中国', '中国的'],
              ['工作', '工作还', '还'],
              ['忙'],
            ],
            sampleFullZh: '王一飞是白家月的中文老师，她工作很忙。',
            sampleFullPinyin: 'Wáng Yīfēi shì Bái Jiāyuè de Zhōngwén lǎoshī, tā gōngzuò hěn máng.',
            sampleFullVi: 'Vương Nhất Phi là giáo viên tiếng Trung của Bạch Gia Nguyệt, công việc của cô ấy rất bận.',
          },
        ],
      },
    },

    classroomActivity: {
      pageNumber: 16,
      modeZh: '多人活动',
      modeEn: 'Group Work',
      modeVi: 'Hoạt động nhóm',
      instructionZh: '3~4人一组，互相介绍，然后请一组同学展示。',
      instructionEn: 'Work in groups of 3–4 to introduce yourselves and your group members. Then, one group will present to the class.',
      instructionVi: 'Chia nhóm 3–4 người, giới thiệu bản thân và các thành viên trong nhóm với nhau, sau đó mời một nhóm lên trình bày trước lớp.',
      exampleLines: [
        {
          speaker: '小语的例子',
          zh: '我叫白家月，我是法国人。陈天中是我同学，他是……。……',
          pinyin: 'Wǒ jiào Bái Jiāyuè, wǒ shì Fǎguó rén. Chén Tiānzhōng shì wǒ tóngxué, tā shì ...',
          vi: 'Tôi tên là Bạch Gia Nguyệt, tôi là người Pháp. Trần Thiên Trung là bạn học của tôi, anh ấy là... ...',
        },
      ],
      prompts: [
        {
          zh: '我叫……，我是……人。',
          pinyin: 'Wǒ jiào ..., wǒ shì ... rén.',
          vi: 'Tôi tên là..., tôi là người nước...',
        },
        {
          zh: '他/她是我同学，他/她是……人。',
          pinyin: 'Tā shì wǒ tóngxué, tā shì ... rén.',
          vi: 'Anh ấy/Cô ấy là bạn học của tôi, anh ấy/cô ấy là người nước...',
        },
        {
          zh: '这是我的中文老师，他/她叫……。',
          pinyin: 'Zhè shì wǒ de Zhōngwén lǎoshī, tā jiào ...',
          vi: 'Đây là giáo viên tiếng Trung của tôi, thầy/cô ấy tên là...',
        },
      ],
    },

    learningSummary: {
      pageRange: '016 – 017',
      lessonRangeZh: '1~3课我的学习情况',
      lessonRangeVi: 'Tổng kết tình hình học tập Bài 1 – Bài 3',
      checklist: [
        {
          id: 'l3-sum-1',
          titleZh: '汉语的基本语序',
          titleEn: 'The basic word order in Chinese',
          titleVi: 'Trật tự từ cơ bản trong tiếng Trung (Chủ ngữ + Vị ngữ + Tân ngữ)',
          exampleZh: '我叫白家月。',
          examplePinyin: 'Wǒ jiào Bái Jiāyuè.',
          exampleVi: 'Tôi tên là Bạch Gia Nguyệt.',
        },
        {
          id: 'l3-sum-2',
          titleZh: '招呼语',
          titleEn: 'Greetings',
          titleVi: 'Lời chào hỏi',
          exampleZh: '你好！',
          examplePinyin: 'Nǐ hǎo!',
          exampleVi: 'Xin chào!',
        },
        {
          id: 'l3-sum-3',
          titleZh: '致谢语',
          titleEn: 'Expressions of gratitude',
          titleVi: 'Lời cảm ơn',
          exampleZh: '谢谢！',
          examplePinyin: 'Xièxie!',
          exampleVi: 'Cảm ơn!',
        },
        {
          id: 'l3-sum-4',
          titleZh: '告别语',
          titleEn: 'Expressions of farewell',
          titleVi: 'Lời tạm biệt',
          exampleZh: '再见！',
          examplePinyin: 'Zàijiàn!',
          exampleVi: 'Tạm biệt!',
        },
        {
          id: 'l3-sum-5',
          titleZh: '致歉语',
          titleEn: 'Expressions of apology',
          titleVi: 'Lời xin lỗi',
          exampleZh: '对不起。',
          examplePinyin: 'Duìbuqǐ.',
          exampleVi: 'Xin lỗi.',
        },
        {
          id: 'l3-sum-6',
          titleZh: '自我介绍、互相介绍',
          titleEn: 'Self-introduction and mutual introduction',
          titleVi: 'Tự giới thiệu bản thân và giới thiệu lẫn nhau',
          exampleZh: '我叫李文。',
          examplePinyin: 'Wǒ jiào Lǐ Wén.',
          exampleVi: 'Tôi tên là Lý Văn.',
        },
        {
          id: 'l3-sum-7',
          titleZh: '“是”字句',
          titleEn: 'The “是” sentence',
          titleVi: 'Câu chữ “是” (biểu đạt sự đồng nhất hoặc loại thuộc)',
          exampleZh: '我是学生。',
          examplePinyin: 'Wǒ shì xuéshēng.',
          exampleVi: 'Tôi là học sinh / sinh viên.',
        },
        {
          id: 'l3-sum-8',
          titleZh: '结构助词“的”',
          titleEn: 'The structural particle “的”',
          titleVi: 'Trợ từ kết cấu “的” (biểu đạt quan hệ sở hữu)',
          exampleZh: '我的中文老师',
          examplePinyin: 'wǒ de Zhōngwén lǎoshī',
          exampleVi: 'giáo viên tiếng Trung của tôi',
        },
        {
          id: 'l3-sum-9',
          titleZh: '用“吗”的是非问句',
          titleEn: 'The yes-no question with “吗”',
          titleVi: 'Câu hỏi nghi vấn (Có/Không) dùng “吗”',
          exampleZh: '你是学生吗？',
          examplePinyin: 'Nǐ shì xuéshēng ma?',
          exampleVi: 'Bạn là học sinh / sinh viên phải không?',
        },
      ],
    },
  },

  // ===========================================================================
  // LESSON 4: 我有两个孩子 (pp. 018–026)
  // ===========================================================================
  4: {
    lessonNumber: 4,

    warmUp: {
      pageNumber: 18,
      instructionZh: '给下面的词语选择对应的图片。',
      instructionEn: 'Match the words/phrases with the pictures.',
      instructionVi: 'Chọn hình ảnh tương ứng với các từ ngữ dưới đây.',
      images: [
        {
          id: 'l4-wu-img-1',
          label: 'Hình 1',
          crop: picture(18, 'words02', 16, 'Người đàn ông lớn tuổi râu bạc mỉm cười bên bờ biển'),
          correctWordId: 'l4-wu-w-d',
        },
        {
          id: 'l4-wu-img-2',
          label: 'Hình 2',
          crop: picture(18, 'words02', 17, 'Chữ số 5 màu xanh đậm nổi bật'),
          correctWordId: 'l4-wu-w-a',
        },
        {
          id: 'l4-wu-img-3',
          label: 'Hình 3',
          crop: picture(18, 'words02', 18, 'Các học sinh giơ tay phát biểu trong lớp học'),
          correctWordId: 'l4-wu-w-c',
        },
        {
          id: 'l4-wu-img-4',
          label: 'Hình 4',
          crop: picture(18, 'words02', 19, 'Cô giáo cầm thước chỉ bảng và kẹp tài liệu đứng trước bảng đen'),
          correctWordId: 'l4-wu-w-f',
        },
        {
          id: 'l4-wu-img-5',
          label: 'Hình 5',
          crop: picture(18, 'words02', 20, 'Người mẹ đang bế em bé trong nhà'),
          correctWordId: 'l4-wu-w-e',
        },
        {
          id: 'l4-wu-img-6',
          label: 'Hình 6',
          crop: picture(18, 'words03', 1, 'Anh trai đang cõng em gái vui vẻ ngoài trời'),
          correctWordId: 'l4-wu-w-b',
        },
      ],
      words: [
        { id: 'l4-wu-w-a', keyLabel: 'A', hanzi: '五', pinyin: 'wǔ', meaningVi: 'số 5' },
        { id: 'l4-wu-w-b', keyLabel: 'B', hanzi: '哥哥', pinyin: 'gēge', meaningVi: 'anh trai' },
        { id: 'l4-wu-w-c', keyLabel: 'C', hanzi: '学生', pinyin: 'xuéshēng', meaningVi: 'học sinh, sinh viên' },
        { id: 'l4-wu-w-d', keyLabel: 'D', hanzi: '六十岁', pinyin: 'liùshí suì', meaningVi: 'sáu mươi tuổi' },
        { id: 'l4-wu-w-e', keyLabel: 'E', hanzi: '妈妈', pinyin: 'māma', meaningVi: 'mẹ' },
        { id: 'l4-wu-w-f', keyLabel: 'F', hanzi: '老师', pinyin: 'lǎoshī', meaningVi: 'giáo viên' },
      ],
    },

    listeningChecks: [
      {
        textNumber: 2,
        instructionZh: '听两遍对话，选择正确答案。',
        instructionVi: 'Nghe hội thoại hai lần và chọn đáp án đúng.',
        audioTrackLabel: '4-3',
        questions: [
          {
            id: 'l4-t2-lc-1',
            promptZh: '杨同乐有一个（ ）。',
            promptPinyin: 'Yáng Tónglè yǒu yí gè ( ).',
            promptVi: 'Dương Đồng Lạc có một người ( ).',
            options: [
              { key: 'A', textZh: '妹妹', textPinyin: 'mèimei', textVi: 'em gái' },
              { key: 'B', textZh: '姐姐', textPinyin: 'jiějie', textVi: 'chị gái' },
              { key: 'C', textZh: '哥哥', textPinyin: 'gēge', textVi: 'anh trai' },
            ],
            correctKey: 'A',
            explanationVi: 'Trong bài khóa 2, Dương Đồng Lạc nói “我没有哥哥。” và “我家有四口人，爸爸、妈妈、妹妹和我。” nên anh ấy có một em gái (妹妹).',
          },
          {
            id: 'l4-t2-lc-2',
            promptZh: '杨同乐家有（ ）。',
            promptPinyin: 'Yáng Tónglè jiā yǒu ( ).',
            promptVi: 'Nhà Dương Đồng Lạc có ( ).',
            options: [
              { key: 'A', textZh: '两口人', textPinyin: 'liǎng kǒu rén', textVi: 'hai người' },
              { key: 'B', textZh: '四口人', textPinyin: 'sì kǒu rén', textVi: 'bốn người' },
              { key: 'C', textZh: '五口人', textPinyin: 'wǔ kǒu rén', textVi: 'năm người' },
            ],
            correctKey: 'B',
            explanationVi: 'Dương Đồng Lạc trả lời trực tiếp: “我家有四口人，爸爸、妈妈、妹妹和我。” (Nhà tôi có 4 người).',
          },
        ],
      },
      {
        textNumber: 3,
        instructionZh: '听两遍对话，选择正确答案。',
        instructionVi: 'Nghe hội thoại hai lần và chọn đáp án đúng.',
        audioTrackLabel: '4-5',
        questions: [
          {
            id: 'l4-t3-lc-1',
            promptZh: '王一雪有（ ）孩子。',
            promptPinyin: 'Wáng Yīxuě yǒu ( ) háizi.',
            promptVi: 'Vương Nhất Tuyết có ( ) người con.',
            options: [
              { key: 'A', textZh: '一个', textPinyin: 'yí gè', textVi: 'một' },
              { key: 'B', textZh: '两个', textPinyin: 'liǎng gè', textVi: 'hai' },
              { key: 'C', textZh: '三个', textPinyin: 'sān gè', textVi: 'ba' },
            ],
            correctKey: 'B',
            explanationVi: 'Trong bài khóa 3, Vương Nhất Tuyết nói: “我有两个孩子，一个儿子，一个女儿。” (Tôi có hai người con, một con trai, một con gái).',
          },
          {
            id: 'l4-t3-lc-2',
            promptZh: '王一雪女儿今年（ ）岁。',
            promptPinyin: "Wáng Yīxuě nǚ'ér jīnnián ( ) suì.",
            promptVi: 'Con gái Vương Nhất Tuyết năm nay ( ) tuổi.',
            options: [
              { key: 'A', textZh: '五', textPinyin: 'wǔ', textVi: '5' },
              { key: 'B', textZh: '十二', textPinyin: "shí'èr", textVi: '12' },
              { key: 'C', textZh: '二十', textPinyin: 'èrshí', textVi: '20' },
            ],
            correctKey: 'B',
            explanationVi: 'Khi Dương Đồng Lạc hỏi “您女儿多大？”, Vương Nhất Tuyết đáp “她今年十二。” (Con trai 5 tuổi, còn con gái 12 tuổi).',
          },
        ],
      },
    ],

    grammarPractices: [
      {
        textNumber: 2,
        grammarNumberLabel: '4',
        instructionZh: '完成对话。',
        instructionVi: 'Hoàn thành đoạn hội thoại (sử dụng danh lượng từ “口”, “个” và kết cấu Số từ + Lượng từ + Danh từ).',
        items: [
          {
            id: 'l4-g4-p1',
            promptZh: 'A：你家有（ ）？\nB：我家有三口人，你家呢？\nA：我家有（ ）。',
            promptPinyin: 'A: Nǐ jiā yǒu ( )?\nB: Wǒ jiā yǒu sān kǒu rén, nǐ jiā ne?\nA: Wǒ jiā yǒu ( ).',
            promptVi: 'A: Nhà bạn có ( )?\nB: Nhà tôi có ba người, còn nhà bạn?\nA: Nhà tôi có ( ).',
            acceptedAnswers: ['几口人', '多少口人', '四口人', '五口人', '三口人', '两口人'],
            sampleAnswerZh: '几口人 / 四口人',
            sampleAnswerPinyin: 'jǐ kǒu rén / sì kǒu rén',
            sampleAnswerVi: 'mấy người / bốn người (A: 你家有几口人？ → A: 我家有四口人。— Dùng lượng từ “口” khi nói về số người trong gia đình.)',
          },
          {
            id: 'l4-g4-p2',
            promptZh: 'A：你有姐姐吗？\nB：我有（ ）姐姐，你呢？\nA：我有两个姐姐。',
            promptPinyin: 'A: Nǐ yǒu jiějie ma?\nB: Wǒ yǒu ( ) jiějie, nǐ ne?\nA: Wǒ yǒu liǎng gè jiějie.',
            promptVi: 'A: Bạn có chị gái không?\nB: Tôi có ( ) chị gái, còn bạn?\nA: Tôi có hai chị gái.',
            acceptedAnswers: ['一个', '两个', '三个', '四个'],
            sampleAnswerZh: '一个',
            sampleAnswerPinyin: 'yí gè',
            sampleAnswerVi: 'một người (B: 我有一个姐姐，你呢？ — Lưu ý dùng lượng từ “个” và dùng “两” thay vì “二” trước lượng từ.)',
          },
        ],
      },
    ],

    comprehensiveExercises: {
      pageNumber: '025 – 026',
      wordBank: {
        instructionZh: '选词填空。',
        instructionVi: 'Chọn từ thích hợp điền vào chỗ trống.',
        bank: [
          { key: 'A', hanzi: '呢', pinyin: 'ne', meaningVi: 'còn... thì sao? (trợ từ ngữ khí)' },
          { key: 'B', hanzi: '二十', pinyin: 'èrshí', meaningVi: 'hai mươi (20)' },
          { key: 'C', hanzi: '没', pinyin: 'méi', meaningVi: 'không (phủ định cho “有”)' },
          { key: 'D', hanzi: '口', pinyin: 'kǒu', meaningVi: 'người (lượng từ cho thành viên gia đình)' },
          { key: 'E', hanzi: '大', pinyin: 'dà', meaningVi: 'lớn / tuổi (trong “多大”)' },
        ],
        items: [
          {
            id: 'l4-wb-1',
            promptZh: '王一飞老师有____个学生。',
            promptVi: 'Cô giáo Vương Nhất Phi có ____ học sinh.',
            correctKeys: ['B'],
            explanationVi: 'Theo Bài khóa 1, cô Vương Nhất Phi có 20 học sinh: “她有二十个学生。”',
          },
          {
            id: 'l4-wb-2',
            promptZh: '杨同乐家有四____人。',
            promptVi: 'Nhà Dương Đồng Lạc có bốn ____ người.',
            correctKeys: ['D'],
            explanationVi: 'Khi đếm số thành viên trong gia đình dùng lượng từ “口 (kǒu)”: 四口人.',
          },
          {
            id: 'l4-wb-3',
            promptZh: '王一雪：我有两个孩子，你____？\n杨同乐：我____孩子。',
            promptVi: 'Vương Nhất Tuyết: Tôi có hai người con, còn bạn ____?\nDương Đồng Lạc: Tôi ____ có con.',
            correctKeys: ['A', 'C'],
            explanationVi: 'Chỗ trống 1 dùng “呢 (ne)” theo mẫu “A……，B呢？”; chỗ trống 2 dùng “没 (méi)” để phủ định sở hữu (“我没孩子。”).',
          },
          {
            id: 'l4-wb-4',
            promptZh: '杨同乐：您女儿今年多____？\n王一雪：我女儿今年十二。',
            promptVi: 'Dương Đồng Lạc: Con gái chị năm nay bao nhiêu tuổi (多____)?\nVương Nhất Tuyết: Con gái tôi năm nay mười hai tuổi.',
            correctKeys: ['E'],
            explanationVi: 'Hỏi tuổi người trên 10 tuổi dùng “多大 (duō dà)”.',
          },
        ],
      },
      pictureComplete: {
        instructionZh: '用本课新学的词语和语言点描述图片。',
        instructionVi: 'Dùng từ ngữ và điểm ngữ pháp mới học trong bài để mô tả các bức ảnh (trang 25–26).',
        items: [
          {
            id: 'l4-pic-1',
            crop: picture(25, 'words03', 2, 'Gia đình sáu người ngồi chụp ảnh trên bậc thềm gỗ (SGK trang 25)'),
            templateZh: '他家有____。',
            templateVi: 'Nhà anh ấy có ____.',
            hintWords: ['六口人'],
            blankAcceptedAnswers: [['六口人', '六个人', '6口人', '6个人']],
            sampleFullZh: '他家有六口人。',
            sampleFullPinyin: 'Tā jiā yǒu liù kǒu rén.',
            sampleFullVi: 'Nhà anh ấy có sáu người.',
          },
          {
            id: 'l4-pic-2',
            crop: picture(25, 'words03', 3, 'Bố và mẹ của Lý Văn ngồi mỉm cười trên ghế sofa (SGK trang 25)'),
            templateZh: '这是李文的____和____。',
            templateVi: 'Đây là ____ và ____ của Lý Văn.',
            hintWords: ['爸爸', '妈妈'],
            blankAcceptedAnswers: [
              ['爸爸', '妈妈'],
              ['妈妈', '爸爸'],
            ],
            sampleFullZh: '这是李文的爸爸和妈妈。',
            sampleFullPinyin: 'Zhè shì Lǐ Wén de bàba hé māma.',
            sampleFullVi: 'Đây là bố và mẹ của Lý Văn.',
          },
          {
            id: 'l4-pic-3',
            crop: picture(26, 'words03', 4, 'Bé trai mặc áo sơ mi trắng đứng mỉm cười (SGK trang 26)'),
            templateZh: '我儿子今年____岁。',
            templateVi: 'Con trai tôi năm nay ____ tuổi.',
            hintWords: ['五 / 六 / 七'],
            blankAcceptedAnswers: [['五', '六', '七', '八', '四', '5', '6', '7', '8', '4']],
            sampleFullZh: '我儿子今年五岁。',
            sampleFullPinyin: 'Wǒ érzi jīnnián wǔ suì.',
            sampleFullVi: 'Con trai tôi năm nay năm tuổi.',
          },
          {
            id: 'l4-pic-4',
            crop: picture(26, 'words03', 5, 'Hai anh em ôm nhau cười rạng rỡ (SGK trang 26)'),
            templateZh: '我有一个____。',
            templateVi: 'Tôi có một người ____.',
            hintWords: ['哥哥 / 妹妹'],
            blankAcceptedAnswers: [['哥哥', '妹妹', '弟弟', '儿子', '孩子']],
            sampleFullZh: '我有一个哥哥。',
            sampleFullPinyin: 'Wǒ yǒu yí gè gēge.',
            sampleFullVi: 'Tôi có một người anh trai.',
          },
        ],
      },
    },

    classroomActivity: {
      pageNumber: 26,
      modeZh: '双人活动',
      modeEn: 'Pair Work',
      modeVi: 'Hoạt động theo cặp',
      instructionZh: '两人一组，互相询问个人和家庭情况（年龄、家庭人口等），可虚拟。',
      instructionEn: 'Work in pairs and ask each other about personal and family information (age, number of family members, etc.). Feel free to invent details.',
      instructionVi: 'Làm việc theo cặp 2 người, hỏi thăm nhau về thông tin cá nhân và gia đình (quốc tịch, tuổi tác, số người trong gia đình...), có thể tự giả định thông tin.',
      exampleLines: [
        {
          speaker: 'A',
          zh: '你是哪国人？',
          pinyin: 'Nǐ shì nǎ guó rén?',
          vi: 'Bạn là người nước nào?',
        },
        {
          speaker: 'B',
          zh: '我是中国人。',
          pinyin: 'Wǒ shì Zhōngguó rén.',
          vi: 'Tôi là người Trung Quốc.',
        },
        {
          speaker: 'A',
          zh: '你家有几口人？',
          pinyin: 'Nǐ jiā yǒu jǐ kǒu rén?',
          vi: 'Nhà bạn có mấy người?',
        },
      ],
      prompts: [
        {
          zh: '你有哥哥/姐姐/妹妹吗？',
          pinyin: 'Nǐ yǒu gēge / jiějie / mèimei ma?',
          vi: 'Bạn có anh trai / chị gái / em gái không?',
        },
        {
          zh: '你今年多大？你儿子/女儿几岁？',
          pinyin: "Nǐ jīnnián duō dà? Nǐ érzi / nǚ'ér jǐ suì?",
          vi: 'Năm nay bạn bao nhiêu tuổi? Con trai / con gái bạn mấy tuổi?',
        },
      ],
    },
  },

  // ===========================================================================
  // LESSON 5: 今天我休息 (pp. 027–034)
  // ===========================================================================
  5: {
    lessonNumber: 5,

    warmUp: {
      pageNumber: 27,
      instructionZh: '给下面的词语选择对应的图片。',
      instructionEn: 'Match the words/phrases with the pictures.',
      instructionVi: 'Chọn hình ảnh tương ứng với các từ ngữ dưới đây.',
      images: [
        {
          id: 'l5-wu-img-1',
          label: 'Hình 1',
          crop: diagram(27, { kind: 'calendar', month: 5 }, 'Trang lịch tháng 5 năm 2025 (2025/05)'),
          correctWordId: 'l5-wu-w-a',
        },
        {
          id: 'l5-wu-img-2',
          label: 'Hình 2',
          crop: picture(27, 'words04', 11, 'Người phụ nữ ngả lưng thư giãn nghỉ ngơi trên ghế'),
          correctWordId: 'l5-wu-w-e',
        },
        {
          id: 'l5-wu-img-3',
          label: 'Hình 3',
          crop: picture(27, 'health', 5, 'Đĩa sủi cảo (bánh chẻo) nóng hổi kèm bát nước chấm'),
          correctWordId: 'l5-wu-w-f',
        },
        {
          id: 'l5-wu-img-4',
          label: 'Hình 4',
          crop: picture(27, 'words04', 12, 'Máy tính để bàn đặt trên bàn gỗ'),
          correctWordId: 'l5-wu-w-c',
        },
        {
          id: 'l5-wu-img-5',
          label: 'Hình 5',
          crop: picture(27, 'words04', 13, 'Hai vợ chồng cùng nhau nấu ăn trong bếp'),
          correctWordId: 'l5-wu-w-d',
        },
        {
          id: 'l5-wu-img-6',
          label: 'Hình 6',
          crop: diagram(27, { kind: 'monday' }, 'Các khối gỗ khắc chữ 星期一 (Thứ Hai)'),
          correctWordId: 'l5-wu-w-b',
        },
      ],
      words: [
        {
          id: 'l5-wu-w-a',
          keyLabel: 'A',
          hanzi: '2025年5月',
          pinyin: 'èr líng èr wǔ nián wǔ yuè',
          meaningVi: 'tháng 5 năm 2025',
        },
        { id: 'l5-wu-w-b', keyLabel: 'B', hanzi: '星期一', pinyin: 'Xīngqīyī', meaningVi: 'Thứ Hai' },
        { id: 'l5-wu-w-c', keyLabel: 'C', hanzi: '电脑', pinyin: 'diànnǎo', meaningVi: 'máy tính' },
        { id: 'l5-wu-w-d', keyLabel: 'D', hanzi: '做饭', pinyin: 'zuò fàn', meaningVi: 'nấu cơm' },
        { id: 'l5-wu-w-e', keyLabel: 'E', hanzi: '休息', pinyin: 'xiūxi', meaningVi: 'nghỉ ngơi' },
        { id: 'l5-wu-w-f', keyLabel: 'F', hanzi: '饺子', pinyin: 'jiǎozi', meaningVi: 'sủi cảo (bánh chẻo)' },
      ],
    },

    listeningChecks: [
      {
        textNumber: 2,
        instructionZh: '听两遍对话，选择正确答案。',
        instructionVi: 'Nghe hội thoại hai lần và chọn đáp án đúng.',
        audioTrackLabel: '5-3',
        questions: [
          {
            id: 'l5-t2-lc-1',
            promptZh: '杨同乐（ ）做饭。',
            promptPinyin: 'Yáng Tónglè ( ) zuò fàn.',
            promptVi: 'Dương Đồng Lạc ( ) nấu cơm.',
            options: [
              { key: 'A', textZh: '会', textPinyin: 'huì', textVi: 'biết' },
              { key: 'B', textZh: '不', textPinyin: 'bú', textVi: 'không' },
              { key: 'C', textZh: '不会', textPinyin: 'bú huì', textVi: 'không biết' },
            ],
            correctKey: 'A',
            explanationVi: 'Khi Vương Nhất Tuyết hỏi “你会做饭吗？”, Dương Đồng Lạc trả lời “我会做。” (Tôi biết nấu).',
          },
          {
            id: 'l5-t2-lc-2',
            promptZh: '杨同乐（ ）也做饭。',
            promptPinyin: 'Yáng Tónglè ( ) yě zuò fàn.',
            promptVi: 'Dương Đồng Lạc ( ) cũng nấu cơm.',
            options: [
              { key: 'A', textZh: '星期三', textPinyin: 'Xīngqīsān', textVi: 'Thứ Tư' },
              { key: 'B', textZh: '星期六', textPinyin: 'Xīngqīliù', textVi: 'Thứ Bảy' },
              { key: 'C', textZh: '星期日', textPinyin: 'Xīngqīrì', textVi: 'Chủ Nhật' },
            ],
            correctKey: 'C',
            explanationVi: 'Dương Đồng Lạc nói “星期天我也做饭。” — “星期天” đồng nghĩa với “星期日” (Chủ Nhật).',
          },
        ],
      },
      {
        textNumber: 3,
        instructionZh: '听两遍对话，选择正确答案。',
        instructionVi: 'Nghe hội thoại hai lần và chọn đáp án đúng.',
        audioTrackLabel: '5-5',
        questions: [
          {
            id: 'l5-t3-lc-1',
            promptZh: '杨同乐也（ ）。',
            promptPinyin: 'Yáng Tónglè yě ( ).',
            promptVi: 'Dương Đồng Lạc cũng ( ).',
            options: [
              { key: 'A', textZh: '上班', textPinyin: 'shàngbān', textVi: 'đi làm' },
              { key: 'B', textZh: '下班', textPinyin: 'xiàbān', textVi: 'tan làm' },
              { key: 'C', textZh: '休息', textPinyin: 'xiūxi', textVi: 'nghỉ ngơi' },
            ],
            correctKey: 'B',
            explanationVi: 'Khi Vương Nhất Tuyết hỏi “同乐，下班吗？”, Dương Đồng Lạc đáp “下班。” (tan làm).',
          },
          {
            id: 'l5-t3-lc-2',
            promptZh: '杨同乐有一个新（ ）。',
            promptPinyin: 'Yáng Tónglè yǒu yí gè xīn ( ).',
            promptVi: 'Dương Đồng Lạc có một ( ) mới.',
            options: [
              { key: 'A', textZh: '名字', textPinyin: 'míngzi', textVi: 'tên' },
              { key: 'B', textZh: '工作', textPinyin: 'gōngzuò', textVi: 'công việc' },
              { key: 'C', textZh: '电脑', textPinyin: 'diànnǎo', textVi: 'máy tính' },
            ],
            correctKey: 'C',
            explanationVi: 'Khi Vương Nhất Tuyết hỏi “这是你的新电脑吗？”, Dương Đồng Lạc xác nhận “是的，是我的新电脑。”',
          },
        ],
      },
    ],

    comprehensiveExercises: {
      pageNumber: '033',
      wordBank: {
        instructionZh: '选词填空。',
        instructionVi: 'Chọn từ/cụm từ thích hợp điền vào chỗ trống.',
        bank: [
          { key: 'A', hanzi: '菜', pinyin: 'cài', meaningVi: 'món ăn' },
          { key: 'B', hanzi: '喜欢', pinyin: 'xǐhuan', meaningVi: 'thích' },
          { key: 'C', hanzi: '6月22号', pinyin: "liù yuè èrshí'èr hào", meaningVi: 'ngày 22 tháng 6' },
          { key: 'D', hanzi: '新', pinyin: 'xīn', meaningVi: 'mới' },
          { key: 'E', hanzi: '真', pinyin: 'zhēn', meaningVi: 'thật, thật sự' },
        ],
        items: [
          {
            id: 'l5-wb-1',
            promptZh: '今天____。',
            promptVi: 'Hôm nay là ____.',
            correctKeys: ['C'],
            explanationVi: 'Câu vị ngữ danh từ biểu đạt ngày tháng trực tiếp không cần “是”: “今天6月22号。”',
          },
          {
            id: 'l5-wb-2',
            promptZh: '杨同乐有一个____电脑。',
            promptVi: 'Dương Đồng Lạc có một chiếc máy tính ____.',
            correctKeys: ['D'],
            explanationVi: 'Tính từ “新 (xīn)” đứng trước danh từ “电脑” làm định ngữ: “新电脑” (máy tính mới).',
          },
          {
            id: 'l5-wb-3',
            promptZh: '王一雪：你会做这两个____吗？\n杨同乐：我会做。',
            promptVi: 'Vương Nhất Tuyết: Anh có biết làm hai ____ này không?\nDương Đồng Lạc: Tôi biết làm.',
            correctKeys: ['A'],
            explanationVi: '“做菜” là nấu ăn/làm món ăn; “这两个菜” nghĩa là “hai món ăn này”.',
          },
          {
            id: 'l5-wb-4',
            promptZh: '王一雪：你的电脑____好看！\n杨同乐：我也很____。',
            promptVi: 'Vương Nhất Tuyết: Máy tính của anh ____ đẹp!\nDương Đồng Lạc: Tôi cũng rất ____.',
            correctKeys: ['E', 'B'],
            explanationVi: 'Phó từ chỉ mức độ “真 (zhēn)” dùng trong câu cảm thán (“真好看！”); động từ “喜欢 (xǐhuan)” đi với “很” (“我也很喜欢。”).',
          },
        ],
      },
      pictureComplete: {
        instructionZh: '用本课新学的词语和语言点描述图片。',
        instructionVi: 'Dùng từ ngữ và điểm ngữ pháp mới học trong bài để mô tả các bức ảnh (trang 33).',
        items: [
          {
            id: 'l5-pic-1',
            crop: diagram(33, { kind: 'calendar', month: 9, day: 7 }, 'Lịch tháng 9 năm 2025 khoanh tròn ngày 7 (Chủ Nhật) (SGK trang 33)'),
            templateZh: '今天____。',
            templateVi: 'Hôm nay là ____.',
            hintWords: ['9月7号，星期日', '星期天'],
            blankAcceptedAnswers: [
              [
                '9月7号，星期日',
                '9月7号，星期天',
                '9月7日，星期日',
                '9月7日，星期天',
                '9月7号星期日',
                '9月7号星期天',
                '9月7号',
                '9月7日',
                '九月七号',
                '九月七日',
                '星期日',
                '星期天',
                '2025年9月7号',
                '2025年9月7日',
                '2025年9月7号，星期日',
                '2025年9月7号，星期天',
              ],
            ],
            sampleFullZh: '今天9月7号，星期日。',
            sampleFullPinyin: 'Jīntiān jiǔ yuè qī hào, Xīngqīrì.',
            sampleFullVi: 'Hôm nay là Chủ Nhật, ngày 7 tháng 9.',
          },
          {
            id: 'l5-pic-2',
            crop: picture(33, 'words04', 14, 'Dương Đồng Lạc đang thái cà chua nấu ăn trong bếp (SGK trang 33)'),
            templateZh: '杨同乐会____。',
            templateVi: 'Dương Đồng Lạc biết ____.',
            hintWords: ['做饭', '做菜'],
            blankAcceptedAnswers: [['做饭', '做菜']],
            sampleFullZh: '杨同乐会做饭。',
            sampleFullPinyin: 'Yáng Tónglè huì zuò fàn.',
            sampleFullVi: 'Dương Đồng Lạc biết nấu cơm.',
          },
          {
            id: 'l5-pic-3',
            crop: picture(33, 'words04', 15, 'Hai đĩa món ăn Trung Hoa vừa nấu xong (SGK trang 33)'),
            templateZh: '我____两个菜。',
            templateVi: 'Tôi ____ hai món ăn.',
            hintWords: ['会做'],
            blankAcceptedAnswers: [['会做', '不会做', '做', '喜欢']],
            sampleFullZh: '我会做两个菜。',
            sampleFullPinyin: 'Wǒ huì zuò liǎng gè cài.',
            sampleFullVi: 'Tôi biết nấu hai món ăn.',
          },
          {
            id: 'l5-pic-4',
            crop: diagram(33, { kind: 'calendar', month: 5, day: 1 }, 'Lịch tháng 5 năm 2025 khoanh tròn ngày 1 (Thứ Năm) (SGK trang 33)'),
            templateZh: '今天是____年____月1号，____。',
            templateVi: 'Hôm nay là ngày 1 tháng ____ năm ____, ____.',
            hintWords: ['2025', '5', '星期四'],
            blankAcceptedAnswers: [
              ['2025', '二零二五', '二〇二五'],
              ['5', '五'],
              ['星期四'],
            ],
            sampleFullZh: '今天是2025年5月1号，星期四。',
            sampleFullPinyin: 'Jīntiān shì èr líng èr wǔ nián wǔ yuè yī hào, Xīngqīsì.',
            sampleFullVi: 'Hôm nay là Thứ Năm, ngày 1 tháng 5 năm 2025.',
          },
        ],
      },
    },

    classroomActivity: {
      pageNumber: 34,
      modeZh: '小组游戏',
      modeEn: 'Group Game',
      modeVi: 'Trò chơi theo nhóm',
      instructionZh: '一个人拿着词语卡片，询问其他人会不会做这件事，其他人抢答。抢答最少者成为下一轮的提问者。',
      instructionEn: 'A student holds word cards and asks others whether they can do the actions on the cards. The others race to answer, and the one who gives the fewest answers becomes the next questioner.',
      instructionVi: 'Một bạn cầm thẻ từ vựng và hỏi các bạn khác xem có biết làm việc trên thẻ không, những người khác giành quyền trả lời nhanh. Người trả lời được ít nhất sẽ trở thành người đặt câu hỏi ở lượt tiếp theo.',
      exampleLines: [
        {
          speaker: 'A',
          zh: '你们会做饭吗？',
          pinyin: 'Nǐmen huì zuò fàn ma?',
          vi: 'Các bạn có biết nấu cơm không?',
        },
        {
          speaker: 'B',
          zh: '我会。',
          pinyin: 'Wǒ huì.',
          vi: 'Tôi biết.',
        },
        {
          speaker: 'A',
          zh: '你们会做这个菜吗？',
          pinyin: 'Nǐmen huì zuò zhège cài ma?',
          vi: 'Các bạn có biết làm món này không?',
        },
        {
          speaker: 'C',
          zh: '我不会做。',
          pinyin: 'Wǒ bú huì zuò.',
          vi: 'Tôi không biết làm.',
        },
      ],
      prompts: [
        {
          zh: '你会做饺子 / 面条儿吗？',
          pinyin: 'Nǐ huì zuò jiǎozi / miàntiáor ma?',
          vi: 'Bạn có biết làm sủi cảo / mì sợi không?',
        },
        {
          zh: '我会做……，不会做……。',
          pinyin: 'Wǒ huì zuò ..., bú huì zuò ...',
          vi: 'Tôi biết làm..., không biết làm...',
        },
      ],
    },
  },
};
