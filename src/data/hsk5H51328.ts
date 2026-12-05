import type { Hsk5Exam } from './hsk5Types';

const NO_TRANSCRIPT_PROMPT = '听录音，选出正确答案（Đề gốc không kèm lời thoại văn bản）';

export const HSK5_H51328: Hsk5Exam = {
  id: 'h51328',
  code: 'H51328',
  title: 'Đề thi HSK 5 Chuẩn Hanban · Đề 9 (H51328)',
  subtitle: 'Bộ đề chuẩn Hanban chính thức gồm 100 câu đầy đủ Nghe · Đọc · Viết + Audio phòng thu gốc',
  sourceLabel: 'Nguồn: Nguyễn Khôi Edu — Full bộ đề luyện thi HSK 5 chuẩn Hanban',
  sourceUrl: 'http://nguyenkhoi.edu.vn/full-bo-de-luyen-thi-hsk-5-chuan-hanban',
  audioUrl: '/audio/hsk5/H51328.mp3',
  pdfDriveUrl: 'https://drive.google.com/file/d/1OP_rK1fXHluPH2F8ZOuMy9NteIKs2huX/view?usp=sharing',
  mp3DriveUrl: 'https://drive.google.com/file/d/1vbT1ofoIjkNYRUmJaulA7tRzkoLveXPO/view?usp=sharing',
  sectionDurationsSec: {
    listening: 30 * 60,
    reading: 45 * 60,
    writing: 40 * 60,
  },
  listening: {
    totalQuestions: 45,
    groups: [
      {
        id: 'h51328-l-p1',
        part: 1,
        rangeLabel: 'Phần 1 · Câu 1–20 (Hội thoại ngắn)',
        questions: [
          {
            number: 1,
            part: 1,
            options: { A: '海鲜优惠', B: '服务周到', C: '规模很大', D: '烤鸭不错' },
            answer: 'A',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 2,
            part: 1,
            options: { A: '餐车', B: '车库', C: '厕所', D: '售票处' },
            answer: 'A',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 3,
            part: 1,
            options: { A: '还钱', B: '退卡', C: '换零钱', D: '买吃的' },
            answer: 'D',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 4,
            part: 1,
            options: { A: '很幽默', B: '为人热情', C: '工作勤奋', D: '比较粗心' },
            answer: 'C',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 5,
            part: 1,
            options: { A: '太乱', B: '面积大', C: '有点儿暗', D: '缺少装饰' },
            answer: 'B',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 6,
            part: 1,
            options: { A: '过敏了', B: '感冒了', C: '失眠了', D: '喝醉了' },
            answer: 'A',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 7,
            part: 1,
            options: { A: '很伤心', B: '嗓子疼', C: '当爸爸了', D: '刚做完手术' },
            answer: 'C',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 8,
            part: 1,
            options: { A: '马主任', B: '马教练', C: '刘秘书', D: '刘校长' },
            answer: 'A',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 9,
            part: 1,
            options: { A: '送朋友', B: '喜欢养宠物', C: '怕爸爸寂寞', D: '退休了没事做' },
            answer: 'C',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 10,
            part: 1,
            options: { A: '酒吧', B: '广场', C: '银行', D: '俱乐部' },
            answer: 'C',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 11,
            part: 1,
            options: { A: '会计', B: '工程师', C: '主持人', D: '电台记者' },
            answer: 'B',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 12,
            part: 1,
            options: { A: '没订上票', B: '公司有事', C: '要看望病人', D: '对展览不感兴趣' },
            answer: 'B',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 13,
            part: 1,
            options: { A: '用温水洗', B: '再使点儿劲儿', C: '擦点儿护肤品', D: '在手上涂肥皂水' },
            answer: 'D',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 14,
            part: 1,
            options: { A: '在读博士', B: '是个律师', C: '目前在经商', D: '读过法律专业' },
            answer: 'D',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 15,
            part: 1,
            options: { A: '签完合同了', B: '一直很顺利', C: '还不知道结果', D: '双方已谈好条件' },
            answer: 'D',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 16,
            part: 1,
            options: { A: '很有趣', B: '很无聊', C: '很真实', D: '缺乏新鲜感' },
            answer: 'A',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 17,
            part: 1,
            options: { A: '想换频道', B: '新配了眼镜', C: '看不清字幕', D: '找不到眼药水' },
            answer: 'C',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 18,
            part: 1,
            options: { A: '会迷路', B: '没时间看书', C: '不能按时交论文', D: '买不到参考资料' },
            answer: 'C',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 19,
            part: 1,
            options: { A: '男的很吃惊', B: '男的得了冠军', C: '小王爱拍风景照', D: '小王摄影技术很好' },
            answer: 'D',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 20,
            part: 1,
            options: { A: '很自信', B: '效率很高', C: '令人佩服', D: '不适合做生意' },
            answer: 'C',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
        ],
      },
      {
        id: 'h51328-l-p2a',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 21–30 (Hội thoại dài)',
        questions: [
          {
            number: 21,
            part: 2,
            options: { A: '表扬她', B: '陪她玩儿', C: '给她买玩具', D: '别把秘密说出去' },
            answer: 'D',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 22,
            part: 2,
            options: { A: '输密码', B: '换登机牌', C: '挑选窗帘', D: '补办身份证' },
            answer: 'B',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 23,
            part: 2,
            options: { A: '买新车了', B: '在驾校上班', C: '通过了考试', D: '开车时很紧张' },
            answer: 'D',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 24,
            part: 2,
            options: { A: '价格昂贵', B: '正在搞活动', C: '只剩一套了', D: '是整套售出的' },
            answer: 'D',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 25,
            part: 2,
            options: { A: '工作计划', B: '面试结果', C: '公司待遇', D: '兼职要求' },
            answer: 'B',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 26,
            part: 2,
            options: { A: '酒店', B: '健身房', C: '大使馆', D: '宴会厅' },
            answer: 'A',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 27,
            part: 2,
            options: { A: '女的没带钱', B: '刷卡机坏了', C: '男的在付款', D: '现在不能开发票' },
            answer: 'C',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 28,
            part: 2,
            options: { A: '心情很差', B: '烫头发了', C: '剪短发了', D: '钱包丢了' },
            answer: 'C',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 29,
            part: 2,
            options: { A: '安装软件', B: '填登记表', C: '交报名费', D: '修改照片大小' },
            answer: 'D',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 30,
            part: 2,
            options: { A: '男的关机了', B: '充电器坏了', C: '电池型号不对', D: '手机还没充满电' },
            answer: 'D',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
        ],
      },
      {
        id: 'h51328-l-31-32',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 31–32 (Đoạn văn ngắn)',
        questions: [
          {
            number: 31,
            part: 2,
            options: { A: '手受伤了', B: '手拿不出来', C: '糖果弄脏了', D: '被爸爸批评了' },
            answer: 'B',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 32,
            part: 2,
            options: { A: '要学会放弃', B: '遇事不要慌张', C: '不要害怕犯错', D: '坚持自己的选择' },
            answer: 'A',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
        ],
      },
      {
        id: 'h51328-l-33-35',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 33–35 (Đoạn văn ngắn)',
        questions: [
          {
            number: 33,
            part: 2,
            options: { A: '语气生硬', B: '很有礼貌', C: '易被拒绝', D: '考虑全面' },
            answer: 'C',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 34,
            part: 2,
            options: { A: '利润少了', B: '客人少了', C: '销售额大增', D: '商品供不应求' },
            answer: 'C',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 35,
            part: 2,
            options: { A: '怎样做好管理', B: '如何挑选饮料', C: '服务态度对销售的影响', D: '语言技巧在营销中的作用' },
            answer: 'D',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
        ],
      },
      {
        id: 'h51328-l-36-38',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 36–38 (Đoạn văn ngắn)',
        questions: [
          {
            number: 36,
            part: 2,
            options: { A: '立即逃跑', B: '躲在石头后', C: '用翅膀挡住自己', D: '把头埋进沙子里' },
            answer: 'D',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 37,
            part: 2,
            options: { A: '逃避', B: '犹豫', C: '冷静', D: '谨慎' },
            answer: 'A',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 38,
            part: 2,
            options: { A: '要虚心好学', B: '动物也会害羞', C: '困境是暂时的', D: '要勇敢面对困难' },
            answer: 'D',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
        ],
      },
      {
        id: 'h51328-l-39-41',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 39–41 (Đoạn văn ngắn)',
        questions: [
          {
            number: 39,
            part: 2,
            options: { A: '放慢语速', B: '录下来回放', C: '让别人模仿', D: '用话筒讲话' },
            answer: 'B',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 40,
            part: 2,
            options: { A: '语速更快', B: '略微低沉', C: '比较响亮', D: '格外好听' },
            answer: 'C',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 41,
            part: 2,
            options: { A: '距离远近不同', B: '传播方式不同', C: '录音机质量不同', D: '人的听力水平不同' },
            answer: 'B',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
        ],
      },
      {
        id: 'h51328-l-42-43',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 42–43 (Đoạn văn ngắn)',
        questions: [
          {
            number: 42,
            part: 2,
            options: { A: '西装', B: '领带', C: '50块钱', D: '朋友的来信' },
            answer: 'B',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 43,
            part: 2,
            options: { A: '作家没付钱', B: '作家觉得很荣幸', C: '服装公司破产了', D: '作家的书销量不高' },
            answer: 'A',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
        ],
      },
      {
        id: 'h51328-l-44-45',
        part: 2,
        rangeLabel: 'Phần 2 · Câu 44–45 (Đoạn văn ngắn)',
        questions: [
          {
            number: 44,
            part: 2,
            options: { A: '怕他摔倒', B: '时间来得及', C: '有助于消化', D: '等父亲送他' },
            answer: 'A',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
          {
            number: 45,
            part: 2,
            options: { A: '孩子经常会说错话', B: '孩子要懂得心疼父母', C: '母亲总是不理解孩子', D: '母亲觉得孩子永远需要关心' },
            answer: 'D',
            questionPrompt: NO_TRANSCRIPT_PROMPT,
          },
        ],
      },
    ],
  },
  reading: {
    totalQuestions: 45,
    part1Cloze: [
      {
        id: 'h51328-r-46-48',
        rangeLabel: 'Câu 46–48',
        paragraphs: [
          '纸币是由国家发行并强制使用的货币符号，它的发行量以流通中所需要的货币量为限度。纸币的 __46__ 成本低，流通损耗小，易于保管、携带和运输，因此成为当今世界各国 __47__ 使用的货币形式。世界上最早的纸币， __48__ 于中国北宋时期的成都，名为“交子”。“交子”的产生，弥补了现钱的不足，便利了商业往来，是中国货币史上的一个里程碑。',
        ],
        questions: [
          { number: 46, options: { A: '制定', B: '制作', C: '建立', D: '形成' }, answer: 'B' },
          { number: 47, options: { A: '广大', B: '普通', C: '普遍', D: '经典' }, answer: 'C' },
          { number: 48, options: { A: '出现', B: '成立', C: '构成', D: '实现' }, answer: 'A' },
        ],
      },
      {
        id: 'h51328-r-49-52',
        rangeLabel: 'Câu 49–52',
        paragraphs: [
          '某知名企业举办电视招聘，三位求职者为经理一职展开 __49__ 的角逐。有一位年轻的求职者始终表现得很出色， __50__ ，他会很自然地为之鼓掌，引得台下观众和评委也跟着鼓起掌来。最后，评委和代表 __51__ 决定把聘书发给这位年轻人。',
          '把掌声送给别人，不是刻意抬高别人、贬低自己，更不是溜须拍马、阿谀奉承，而是恰到好处地对别人进行肯定。为别人鼓掌，也是给自己加油。无论何时何地，不要忘了为他人鼓掌，这样你才会 __52__ 别人的喝彩与祝福。',
        ],
        questions: [
          { number: 49, options: { A: '深刻', B: '激烈', C: '强烈', D: '彻底' }, answer: 'B' },
          {
            number: 50,
            options: { A: '主持人连连称赞', B: '赢得这一职位时', C: '当竞争对手说到精彩处', D: '远远超过了其他求职者' },
            answer: 'C',
          },
          { number: 51, options: { A: '唯一', B: '一致', C: '特意', D: '照常' }, answer: 'B' },
          { number: 52, options: { A: '获得', B: '达到', C: '积累', D: '保持' }, answer: 'A' },
        ],
      },
      {
        id: 'h51328-r-53-56',
        rangeLabel: 'Câu 53–56',
        paragraphs: [
          '人们的衣食住行与气候息息相关。拿“住”来说，由于中国南北方气候差异极大，两地的房屋 __53__ 也大不相同。北方冬季 __54__ ，白天时间较短，阳光也较少，故房屋多为低矮的平房，更强调向阳， __55__ 。南方则不同，南方夏季炎热，房屋较高，更强调通风和散热。另外，南方降水量较大，所以建筑物的屋顶多高而尖，这样更有利于排水。相比之下，北方降水较少，故屋顶多建成平顶，这样既可以 __56__ 建筑材料，又可作为晾晒粮食作物的场所，一举两得。',
        ],
        questions: [
          { number: 53, options: { A: '结构', B: '成分', C: '比例', D: '规模' }, answer: 'A' },
          { number: 54, options: { A: '光滑', B: '寒冷', C: '清淡', D: '模糊' }, answer: 'B' },
          {
            number: 55,
            options: { A: '更能美化环境', B: '从而减少污染', C: '使得成本大大降低', D: '这样有利于室内保温保暖' },
            answer: 'D',
          },
          { number: 56, options: { A: '控制', B: '克服', C: '节省', D: '争取' }, answer: 'C' },
        ],
      },
      {
        id: 'h51328-r-57-60',
        rangeLabel: 'Câu 57–60',
        paragraphs: [
          '学生问老师：“怎样才能过上美好的生活呢？”',
          '老师回答道：“首先你要有强壮的身体，其次要辛勤劳动，最后，还要拥有聪明和智慧。”',
          '学生问：“为何要将强壮的身体 __57__ 在第一位呢？”',
          '老师说：“如果没有强壮的身体， __58__ ，所以强壮的身体是美好生活的基石。”',
          '学生问：“为何要将辛勤劳动放在聪明和智慧之前呢？”',
          '老师说：“因为只有辛勤劳动，才能创造美好的生活。”',
          '学生问：“如果只要身体强壮、辛勤劳动，就能过上美好的生活，那么聪明和智慧不就是 __59__ 的吗？”',
          '老师回答道：“强壮的身体和辛勤劳动只能创造美好的生活，而聪明和智慧才能让你懂得如何去 __60__ 美好的生活啊！”',
        ],
        questions: [
          { number: 57, options: { A: '提', B: '摆', C: '举', D: '插' }, answer: 'B' },
          {
            number: 58,
            options: { A: '我们要愉快地生活', B: '每个人对幸福的理解不同', C: '一切美好的愿望都是空想', D: '努力付出也不一定有回报' },
            answer: 'C',
          },
          { number: 59, options: { A: '多余', B: '诚实', C: '均匀', D: '超级' }, answer: 'A' },
          { number: 60, options: { A: '掌握', B: '享受', C: '承受', D: '承担' }, answer: 'B' },
        ],
      },
    ],
    part2Single: [
      {
        number: 61,
        passage:
          '“疑人不用，用人不疑”是一种比较合理的人才管理观念。领导者在用人之前，必须十分谨慎，应全面考察候选人各方面的素质和能力，一旦任用后，就应对其充分信任，不要随便怀疑。',
        options: { A: '选人要谨慎', B: '必须严格管理员工', C: '要提高员工的素质', D: '不要轻易辞退已聘用员工' },
        answer: 'A',
      },
      {
        number: 62,
        passage:
          '什么是财商？简单地说，财商就是理财的智慧，也就是人们认识金钱和控制金钱的能力。财商不高的人容易乱投资、无节制地消费，最后不仅理不好财，甚至还可能欠下一大笔钱。',
        options: { A: '财商高的人智商也高', B: '财商低的人不善理财', C: '财商高的人容易乱消费', D: '财商低的人更懂得节约' },
        answer: 'B',
      },
      {
        number: 63,
        passage:
          '被誉为“中华第一街”的王府井大街南起东长安街，北至中国美术馆，全长约1.6公里，是北京一条著名的商业街。从前这条街的北段有很多王府，南段有一口水井，所以人们就称这条街为“王府井大街”。',
        options: { A: '那口井现在还保留着', B: '王府井大街在中国很有名', C: '王府井大街在长安街的南侧', D: '王府井大街距离中国美术馆很远' },
        answer: 'B',
      },
      {
        number: 64,
        passage:
          '在正常情况下，对于不太熟悉的人，人们往往会根据对方的反应和外界条件来选择相应的言语或行为。特别是对还不十分了解，但又希望继续交往的人，人们会尽量把自己好的一面表现出来，把缺点隐藏起来。',
        options: { A: '第一印象很难改变', B: '真诚是交友的基础', C: '言语行为多受环境影响', D: '人们会对熟悉的人有所保留' },
        answer: 'C',
      },
      {
        number: 65,
        passage:
          '可再生能源是指在自然界中可以不断再生、永续利用的能源，具有取之不尽、用之不竭的特点，主要包括太阳能、风能、水能、地热能和海洋能等。可再生能源对环境无害或危害极小，而且分布广泛，适宜就地开发利用，有很大的发展潜力。',
        options: { A: '可再生能源分布不均', B: '可再生能源开发难度大', C: '可再生能源利用率不高', D: '可再生能源不易污染环境' },
        answer: 'D',
      },
      {
        number: 66,
        passage:
          '“湖广熟，天下足”首见于明代李釜源编写的《地图综要》一书，意思是说湖南、湖北两省盛产稻米，两湖丰收则全国的老百姓都能吃饱。明清时期，原先被称为“鱼米之乡”的江浙两省改种棉花，这使得湖广地区作为全国最重要粮食产地的地位得以巩固。',
        options: { A: '湖广地区不适合种棉花', B: '明清时湖广粮食产量很高', C: '《地图综要》是一部农学书', D: '江浙地区是中国的粮食生产中心' },
        answer: 'B',
      },
      {
        number: 67,
        passage:
          '父子俩驾着一艘小船准备回家，突然海上风浪大作，小船摇摇晃晃眼看就要翻了。儿子惊慌失措，这时父亲大喊：“快往船舱里灌水！”当船舱的水位到达一定高度时，奇迹出现了，小船不再摇晃了。行船如此，生命也如此，负重的生命也许更有韧性、更有意义。',
        options: { A: '要学会释放压力', B: '小船被风浪打翻了', C: '适当负重的生命更有意义', D: '父亲是位很有经验的水手' },
        answer: 'C',
      },
      {
        number: 68,
        passage:
          '相传赵匡胤当初流落长安时，有一次身上只剩下两块干馍，他便恳求一家羊肉铺的店主给他一碗羊肉汤，然后把馍掰碎泡在汤里，馍软、汤香，吃起来非常可口。后来他当了宋朝的开国皇帝，仍念念不忘那一顿美餐，于是又去那家羊肉铺，让人如法炮制，他吃后大加赞赏。皇帝爱吃羊肉泡馍的消息不胫而走，自此，羊肉泡馍成了风靡长安的美食。',
        options: { A: '赵匡胤赏赐了店主', B: '宋代人喜欢吃羊肉', C: '羊肉泡馍的口味很多', D: '羊肉泡馍在长安很流行' },
        answer: 'D',
      },
      {
        number: 69,
        passage:
          '失败时，身旁的人可能会告诉你：要坚强，要快乐。坚强是绝对需要的，但在这种情形下，要快乐恐怕是太为难你了。毕竟没有人能在跌得头破血流的时候，还高兴得起来。但是至少我们应该做到平静，平静地看待这件事，平静地把其他该处理的事处理好，这也算是另一种意义上的成功。',
        options: { A: '要平静地对待失败', B: '乐观的人更易成功', C: '要懂得吸取经验教训', D: '坚强的人更值得尊重' },
        answer: 'A',
      },
      {
        number: 70,
        passage:
          '著名书画家郑板桥有句名言叫“难得糊涂”，这句话的内涵其实就是“贵在理解”。人与人相处时，因为年龄、文化水平、个人修养、家庭与生活环境等不同，对一些事物的认识肯定会存在差异，这些都是正常现象，无需过分计较，应给予彼此更多的理解和包容。',
        options: { A: '相处之道重在理解', B: '做事情要细致认真', C: '文化水平高的人往往更糊涂', D: '个人修养决定了人们的处事方式' },
        answer: 'A',
      },
    ],
    part3Passages: [
      {
        id: 'h51328-r-71-74',
        rangeLabel: 'Câu 71–74',
        paragraphs: [
          '一所大学的学生要做这样一个实验：用牛奶糖刺破椰子壳。牛奶糖比较软，而椰子壳比较硬，想用牛奶糖刺破椰子壳，这几乎是不可能完成的任务。但应用物理学的知识，学生们竟然办到了。',
          '他们将牛奶糖做成针的形状，针尖朝上，放在地上，然后将椰子对准针尖，垂直扔下，牛奶糖真的把椰子壳刺破了。',
          '当我看到这个实验时，内心产生了很大的震动。我们往往受限于日常的生活经验，认为有些事情是不可能发生的。若是当初学生们也抱定“牛奶糖无法刺穿硬物”的想法，便不可能完成这个实验。',
          '同样，一个人如果妄自菲薄，以为自己没什么才能，也是成不了大事的。再柔软的事物，只要塑造成合适的形状，或是放对位置，都有可能发挥出惊人的力量，令人刮目相看。所以，不要看轻别人，表面上弱小的人，很可能拥有你想象不到的巨大力量。',
        ],
        questions: [
          {
            number: 71,
            prompt: '为什么说那个实验“几乎是不可能完成的”？',
            options: { A: '实验条件简陋', B: '奶糖软而椰壳硬', C: '学生采用的方法不对', D: '扔椰子时很难对准牛奶糖' },
            answer: 'B',
          },
          {
            number: 72,
            prompt: '根据第3段，可以知道：',
            options: { A: '欣赏别人并不难', B: '内在比外表更重要', C: '不要受经验的限制', D: '不要被表面现象欺骗' },
            answer: 'C',
          },
          {
            number: 73,
            prompt: '“妄自菲薄”最可能是什么意思？',
            options: { A: '十分骄傲', B: '过分看轻自己', C: '过于依赖他人', D: '不肯面对现实' },
            answer: 'B',
          },
          {
            number: 74,
            prompt: '最适合做上文标题的是：',
            options: { A: '柔软的力量', B: '一颗牛奶糖', C: '神奇的物理学', D: '最适合的位置' },
            answer: 'A',
          },
        ],
      },
      {
        id: 'h51328-r-75-78',
        rangeLabel: 'Câu 75–78',
        paragraphs: [
          '从前，有个地主请了一位老师来教他的儿子读书认字。第一天上课，老师用毛笔在纸上写了一笔，说：“这是‘一’字。”地主的儿子学得很认真，牢牢地记住了。第二天，老师在纸上写了两笔，说：“这是‘二’字。”这回，儿子不觉得有什么新鲜了。到了第三天，老师又在纸上写了三笔，说：“这是‘三’字。”儿子眼珠一转，仿佛悟到了什么，课也不上了，跑到父亲房间，说：“认字很简单，我已经学会了，您把老师辞退了吧。”见儿子这么聪明，地主十分高兴，便辞退了老师。',
          '一天早上，地主想请一位姓“万”的朋友来喝酒，于是让儿子写个请帖。儿子满口答应：“行，没问题。”可是，眼看太阳都下山了，还不见儿子写好，地主不禁有些着急，便去儿子房里找他。',
          '一进门，地主便看见儿子愁眉苦脸地坐在桌边，拿着笔在纸上一道儿一道儿地画着。儿子见父亲来了，便埋怨道：“天下的姓氏那么多，他为什么偏偏姓‘万’呢？我从早上写到现在，手都酸了，才写了不到3000划，这个字太难写了！”',
          '知识是无穷无尽的，如果我们学习也只满足于一知半解，那和地主的笨儿子又有什么区别呢？',
        ],
        questions: [
          {
            number: 75,
            prompt: '根据第1段，下列哪项正确？',
            options: { A: '老师本领很大', B: '老师夸奖了儿子', C: '儿子觉得写字简单', D: '地主舍不得花钱请人' },
            answer: 'C',
          },
          {
            number: 76,
            prompt: '地主为什么很着急？',
            options: { A: '菜没做好', B: '客人还没到', C: '儿子不肯去送请帖', D: '儿子一直没把请帖给他' },
            answer: 'D',
          },
          {
            number: 77,
            prompt: '关于儿子，可以知道：',
            options: { A: '非常刻苦', B: '很感谢老师', C: '字写得很漂亮', D: '没有真正学会写字' },
            answer: 'D',
          },
          {
            number: 78,
            prompt: '最适合做上文标题的是：',
            options: { A: '地主的请帖', B: '汉字的起源', C: '笨儿子学写字', D: '中国的姓氏文化' },
            answer: 'C',
          },
        ],
      },
      {
        id: 'h51328-r-79-82',
        rangeLabel: 'Câu 79–82',
        paragraphs: [
          '一锅米饭，放到第二天，水分就会少一些；放到第三天，恐怕就有异味了；第四天，我们会发现，它已经发霉了。是什么使那锅米饭变坏的呢？是时间。',
          '在古时，女儿出生后，父母便在自家地里埋下几坛米酿的酒。十七八年后，女儿长大结婚了，这些酒就成了女儿婚礼上的佳酿。它有一个美丽的名字，叫“女儿红”。是什么使那些平凡的米，变成芬芳甘醇的酒呢？答案也是时间。',
          '时间到底是善良的，还是邪恶的？都不是。时间只是一种简单的乘法，使原来的数值倍增而已。开始变坏的米饭，每一天都会变得更腐臭；而开始变醇的美酒，每一分钟都在增加它的芬芳。',
          '我们也曾看到天真的少年一旦开始堕落，便不免愈陷愈深，最终变得面目可憎。但相反，时间却把温和的笑容、成熟的风采添加在那些追寻善良的人身上。同样是父母所生，但后来有人堕落成罪犯，有人成为品德高尚的人，关键就在于内心深处是否有对真善美的渴望。时间将如何对待你我？这就要看我们是以什么态度来要求自己了。',
        ],
        questions: [
          {
            number: 79,
            prompt: '作者举米饭的例子，是为了说明：',
            options: { A: '时间的作用', B: '要爱惜粮食', C: '不要浪费时间', D: '要懂得抓住时机' },
            answer: 'A',
          },
          {
            number: 80,
            prompt: '关于“女儿红”，下列哪项正确？',
            options: { A: '是一种美酒', B: '由玫瑰花酿造', C: '存放在女孩子的卧室内', D: '是女儿送给父母的寿礼' },
            answer: 'A',
          },
          {
            number: 81,
            prompt: '根据第4段，对人的成长最重要的是：',
            options: { A: '人生态度', B: '家庭教育', C: '不懈的努力', D: '周围人的看法' },
            answer: 'A',
          },
          {
            number: 82,
            prompt: '根据上文，下列哪项正确？',
            options: { A: '成熟的人更有魅力', B: '善良的人比较严肃', C: '品德高尚的人追求真善美', D: '有渴望才能成就一番事业' },
            answer: 'C',
          },
        ],
      },
      {
        id: 'h51328-r-83-86',
        rangeLabel: 'Câu 83–86',
        paragraphs: [
          '有位摄影家，他的作品经常被刊登在国际知名的报刊杂志上，他举办过十几次个人影展，作品也屡次获得国际大奖，当有人问他是如何取得这样的成就时，那位摄影家讲了这样一件事情：',
          '小时候，他的兴趣非常广泛，也很要强。画画儿、游泳、打篮球，必须样样第一才行，但这当然是不可能的。于是，他心灰意冷，学习成绩一落千丈。父亲知道后，找来一个漏斗和一些玉米种子，让他把手放在漏斗下面接着，然后拿起一粒种子投进漏斗，种子顺着漏斗滑到了他的手里。父亲投了十几次，他的手中也就有了十几粒种子。',
          '接着，父亲又抓起满满的一把玉米粒放到漏斗里面，玉米粒相互挤着，竟一粒也没有掉下来。父亲对他说：“做事情就像往漏斗中投玉米粒一样。假如你每天都能做好一件事，那你每天都会有一粒种子的收获和快乐。可是，当你把所有的事情都挤到一块儿来做，那你连一粒种子也收获不到。”',
          '每个人都渴望成功，不过，“一口吃不成胖子”，成功需要一步一步来。如果你想同时完成很多事情，同时实现很多愿望，事事都想做，事事都去做，那成功很可能将离你而去，成功对你而言，将可能只是美梦一场。',
        ],
        questions: [
          {
            number: 83,
            prompt: '关于那位摄影家，可以知道：',
            options: { A: '爱吃玉米', B: '事业很成功', C: '学习成绩一直很优秀', D: '小时候就举办过影展' },
            answer: 'B',
          },
          {
            number: 84,
            prompt: '第2段的“心灰意冷”，最可能是什么意思？',
            options: { A: '失望难过', B: '情绪激动', C: '沉默不语', D: '感到惭愧' },
            answer: 'A',
          },
          {
            number: 85,
            prompt: '父亲把满满一把玉米粒放到漏斗里时：',
            options: { A: '漏斗掉在了地上', B: '玉米粒被挤碎了', C: '玉米粒排列很有规律', D: '没有一粒玉米掉下来' },
            answer: 'D',
          },
          {
            number: 86,
            prompt: '上文主要想告诉我们什么？',
            options: { A: '兴趣要从小培养', B: '要善于听取他人意见', C: '成功需要远大的目标', D: '应先集中精力做好一件事' },
            answer: 'D',
          },
        ],
      },
      {
        id: 'h51328-r-87-90',
        rangeLabel: 'Câu 87–90',
        paragraphs: [
          '南北朝时期有位著名的画家叫张僧繇，他笔下的飞禽走兽栩栩如生，令人拍手叫绝。据说，他曾在墙壁上画过两只鹰，吓得一些小鸟从此不敢在屋檐下做窝。他画的龙更是活灵活现。成语“画龙点睛”便出自关于他的传说。',
          '有一年，张僧繇在安乐寺的墙壁上画龙，人们听说了，便奔走相告，争着前去看个究竟。在安乐寺里，张僧繇不到半天功夫就画好了四条龙。可这些龙都没有眼睛，众人好奇地问他：“为什么不给龙画上眼睛呢？”张僧繇解释说：“眼睛是整条龙的关键，画上眼睛，龙有了精神，就会飞走了。”大家听了都不相信，认为这话过于荒诞，一定要他给龙画上眼睛试试。张僧繇没有办法，只好拿起笔来给其中两条龙画上了眼睛。刹那间，电光闪闪，雷声轰鸣，画上眼睛的两条龙破壁飞去。人们都被这突如其来的情景吓呆了，等到定下神来，那两只龙早已飞得无影无踪，墙壁上只剩下两条没画上眼睛的龙。',
          '后来人们就用“画龙点睛”这个成语比喻写作或说话时在关键地方加上精辟的语句，使内容更加生动传神。',
        ],
        questions: [
          {
            number: 87,
            prompt: '小鸟为什么不敢在屋檐下做窝？',
            options: { A: '害怕龙', B: '屋檐漏水', C: '总有人打扰', D: '以为见到了真的鹰' },
            answer: 'D',
          },
          {
            number: 88,
            prompt: '根据第2段，下列哪项正确？',
            options: { A: '龙被人们吓跑了', B: '人们被张僧繇骗了', C: '画上眼睛的龙飞走了', D: '墙上一条龙也没有了' },
            answer: 'C',
          },
          {
            number: 89,
            prompt: '关于张僧繇，可以知道什么？',
            options: { A: '擅长写作', B: '绘画技术很高', C: '能与动物交流', D: '不喜欢画人物' },
            answer: 'B',
          },
          {
            number: 90,
            prompt: '上文主要讲的是：',
            options: { A: '绘画技巧', B: '关于龙的传说', C: '张僧繇勤学苦练的故事', D: '成语“画龙点睛”的由来' },
            answer: 'D',
          },
        ],
      },
    ],
  },
  writing: {
    totalQuestions: 10,
    part1Order: [
      {
        number: 91,
        words: ['出示', '证件', '请您', '主动'],
        acceptedAnswers: ['请您主动出示证件。'],
      },
      {
        number: 92,
        words: ['牛仔裤', '这条', '一点儿', '不结实', '都'],
        acceptedAnswers: ['这条牛仔裤一点儿都不结实。'],
      },
      {
        number: 93,
        words: ['本月', '开幕式将于', '举行', '中旬'],
        acceptedAnswers: ['开幕式将于本月中旬举行。'],
      },
      {
        number: 94,
        words: ['这家企业在', '行业', '很有名', '建筑'],
        acceptedAnswers: ['这家企业在建筑行业很有名。'],
      },
      {
        number: 95,
        words: ['稳定', '下来', '了', '情绪已经', '他的'],
        acceptedAnswers: ['他的情绪已经稳定下来了。'],
      },
      {
        number: 96,
        words: ['联系', '有我的', '名片', '上', '方式'],
        acceptedAnswers: ['名片上有我的联系方式。'],
      },
      {
        number: 97,
        words: ['参考', '他提的', '值得我们', '方案'],
        acceptedAnswers: ['他提的方案值得我们参考。'],
      },
      {
        number: 98,
        words: ['受到了', '志愿者们', '热烈的', '欢迎'],
        acceptedAnswers: ['志愿者们受到了热烈的欢迎。'],
      },
    ],
    part2Keyword: {
      number: 99,
      instruction: '请结合下列词语（要全部使用，顺序不分先后），写一篇 80 字左右的短文。',
      keywords: ['语言', '困难', '灰心', '鼓励', '进步'],
      sampleEssay:
        '刚来中国留学时，因为语言不通，我在学习和生活上遇到了很多困难，甚至一度有些灰心，想过放弃。多亏老师和同学们一直耐心鼓励我，还帮我练习口语。现在我的汉语水平有了很大进步，生活也越来越开心了。',
      sampleTranslationVi:
        'Khi mới sang Trung Quốc du học, vì bất đồng ngôn ngữ nên tôi gặp rất nhiều khó khăn trong học tập và cuộc sống, thậm chí có lúc nản lòng muốn bỏ cuộc. May nhờ thầy cô và bạn bè luôn kiên nhẫn động viên, lại giúp tôi luyện nói. Giờ đây trình độ tiếng Hán của tôi đã có tiến bộ lớn, cuộc sống cũng ngày càng vui vẻ hơn.',
    },
    part2Picture: {
      number: 100,
      instruction: '请结合这张图片写一篇 80 字左右的短文。',
      imageUrl: '/images/hsk5/h51328-q100.jpg',
      imageAlt: 'Nhân viên giao hàng mặc đồng phục cầm bưu kiện màu nâu và người phụ nữ ký nhận lên phiếu giao hàng',
      sceneHintVi:
        'Gợi ý bối cảnh: Một nhân viên chuyển phát nhanh mặc đồng phục tối màu đội mũ lưỡi trai đưa bưu kiện đến tận nơi, còn một người phụ nữ cầm bút ký xác nhận nhận hàng lên phiếu gửi đặt trên hộp bưu kiện.',
      sampleEssay:
        '前几天，小李在网上给妈妈买了一份生日礼物。今天上午，快递员准时把包裹送到了她家门口。小李核对好信息，确认包裹完好无损后，接过笔认真地在快递单上签了字。现在的网购和快递服务真是又方便又快捷。',
      sampleTranslationVi:
        'Mấy hôm trước, Tiểu Lý mua trên mạng một món quà sinh nhật tặng mẹ. Sáng nay, nhân viên giao hàng đúng hẹn mang bưu kiện đến tận cửa nhà cô. Sau khi đối chiếu kỹ thông tin và xác nhận bưu kiện còn nguyên vẹn, Tiểu Lý cầm bút cẩn thận ký tên lên phiếu giao hàng. Dịch vụ mua sắm trực tuyến và chuyển phát nhanh hiện nay thật sự vừa tiện lợi vừa nhanh chóng.',
    },
  },
};
