import Image from 'next/image';
import Link from 'next/link';
import Icon from '../../components/ui/Icon';
import { StandaloneWebSession } from '../../components/dashboard/useWebSession';
import { HSK1_L1_TEXT_SLIDES } from '../../data/hsk1Lesson1Data';
import { HSK1_OFFICIAL_AUDIO_TRACKS } from '../../data/hsk1OfficialAudio';
import { publicMetadata, SITE_NAME, SITE_URL } from '../../lib/seo';
import FirstConversation from './FirstConversation';
import styles from './guide.module.css';

const illustration = '/lessons/hsk1-lesson1/office-greeting.webp';
const guide = publicMetadata('/hoc-tieng-trung');
export const metadata = {
  ...guide,
  openGraph: {
    ...guide.openGraph,
    images: [{ url: illustration, width: 1536, height: 1024, alt: 'Cô Vương và Tiểu Ngữ chào nhau' }],
  },
};

const breadcrumbs = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: 'Học tiếng Trung cho người mới bắt đầu', item: `${SITE_URL}/hoc-tieng-trung` },
  ],
};

const firstLesson = '/learn?level=1&lesson=1';
const week = [
  {
    title: 'Nghe và chào một người bạn',
    task: <>Nghe đoạn hội thoại hai lần. Lần đầu, tìm âm <i className={styles.pinyin}>hǎo</i>. Lần sau, nói <span lang="zh">你好</span> ngay khi nghe người kia chào.</>,
    href: '#hoi-thoai', action: 'Nghe hội thoại',
  },
  {
    title: 'Đọc Pinyin và nhận biết thanh điệu',
    task: <>Pinyin là cách ghi âm tiếng Trung bằng chữ cái Latinh. Đọc lần lượt <i className={styles.pinyin}>mā, má, mǎ, mà</i> theo bốn thanh ngang, lên, xuống rồi lên, xuống mạnh. Thu âm và so với giọng mẫu.</>,
    href: firstLesson, action: 'Học phát âm',
  },
  {
    title: 'Chọn lời chào phù hợp',
    task: <>Chào bạn bằng <span lang="zh">你好</span> (nǐ hǎo), chào người lớn một cách kính trọng bằng <span lang="zh">您好</span> (nín hǎo). Khi chào cả nhóm, hãy thử <span lang="zh">大家好</span> (dàjiā hǎo).</>,
    href: firstLesson, action: 'Mở HSK 1 bài 1',
  },
  {
    title: 'Nói lời cảm ơn và đáp lại',
    task: <>Đóng hai vai. Một người đưa sách và người kia nói <span lang="zh">谢谢</span> (xièxie). Đáp lại bằng <span lang="zh">不客气</span> (bú kèqi), nghĩa là “không có gì”. Đổi vai rồi thử nói khi không nhìn chữ.</>,
    href: '/vocabulary', action: 'Tra từ và nghe',
  },
  {
    title: 'Tập viết hai chữ đầu tiên',
    task: <>Viết <span lang="zh">你</span> (bạn) và <span lang="zh">好</span> (tốt) theo thứ tự nét. Gấp mẫu lại, thử viết cả lời chào rồi so sánh từng chữ với mẫu.</>,
    href: '/writing', action: 'Tập viết chữ Hán',
  },
  {
    title: 'Giới thiệu tên mình',
    task: <>Nghe câu <span lang="zh">我叫李文。</span> (Wǒ jiào Lǐ Wén), nghĩa là “Tôi tên là Lý Văn”. Thay Lý Văn bằng tên của bạn, sau đó ghép thêm lời chào ở đầu câu.</>,
    href: '/learn?level=1&lesson=2', action: 'Mở HSK 1 bài 2',
  },
  {
    title: 'Tự nói một đoạn hội thoại ngắn',
    task: <>Chào một người, nói tên bạn rồi tạm biệt bằng <span lang="zh">再见</span> (zàijiàn). Thử nói trọn đoạn trước khi xem lại Pinyin. Đánh dấu các từ bạn còn ngập ngừng để ôn vào ngày mai.</>,
    href: '/review', action: 'Ôn với flashcard',
  },
];

const features = [
  {
    icon: 'book' as const,
    title: 'Giáo trình HSK 3.0 (HSK 1–4)',
    desc: 'Học HSK bài bản với 68 bài giảng tương tác theo giáo trình HSK 3.0 (HSK3.0), kèm audio phòng thu và sách bài tập.',
    href: firstLesson,
    action: 'Học giáo trình',
  },
  {
    icon: 'headphones' as const,
    title: 'Luyện nghe tiếng Trung',
    desc: 'Luyện nghe tiếng Trung qua video thực tế có phụ đề chữ Hán, Pinyin và dịch nghĩa từng câu.',
    href: '/listening',
    action: 'Mở phòng nghe',
  },
  {
    icon: 'read' as const,
    title: 'Luyện đọc tiếng Trung',
    desc: 'Luyện đọc tiếng Trung theo từng cấp độ HSK với đoạn văn, hội thoại, phiên âm Pinyin và âm thanh đọc mẫu.',
    href: '/practice',
    action: 'Luyện đọc ngay',
  },
  {
    icon: 'mic' as const,
    title: 'Luyện nói & Chấm phát âm',
    desc: 'Thu âm câu mẫu, phân tích độ chuẩn thanh điệu và nhận phản hồi trực tiếp trên trình duyệt.',
    href: '/speaking',
    action: 'Luyện nói ngay',
  },
  {
    icon: 'pen' as const,
    title: 'Tập viết & Phiếu A4',
    desc: 'Luyện viết chữ Hán theo đúng thứ tự nét trên màn hình hoặc tạo phiếu tập viết A4 để in.',
    href: '/writing',
    action: 'Tập viết chữ Hán',
  },
  {
    icon: 'exam' as const,
    title: 'Luyện thi HSK Online',
    desc: 'Luyện thi HSK và làm đề thi thử mô phỏng đầy đủ kỹ năng Nghe – Đọc – Viết có đồng hồ đếm ngược.',
    href: '/hsk',
    action: 'Vào phòng thi',
  },
];

export default function BeginnerGuide() {
  const dialogue = HSK1_L1_TEXT_SLIDES[0];
  return (
    <div className={styles.guide}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <header className={styles.header}>
        <Link href="/" className={styles.brand}>
          <Image priority src="/logo.png" width={38} height={40} alt="" />
          {SITE_NAME}
        </Link>
        <nav aria-label="Học tiếng Trung">
          <a href="#lo-trinh">Lộ trình 7 ngày</a>
          <a href="#tinh-nang">Tính năng</a>
          <Link href="/game/thanh-pho-dodo">Game học tiếng Trung</Link>
          <Link href="/vocabulary">Từ điển</Link>
          <Link href="/" className={styles.homePill}><Icon name="home" size={15} /> Trang chủ</Link>
        </nav>
      </header>
      <main>
        <StandaloneWebSession />
        <section className={styles.hero}>
          <div>
            <p className={styles.kicker}>Tự học tại nhà</p>
            <h1>Học tiếng Trung <span>cho người mới bắt đầu</span></h1>
            <p className={styles.lead}>Bắt đầu bằng một lời chào. Nghe cô Vương và Tiểu Ngữ nói chuyện, đọc theo phiên âm rồi thử đáp lại bằng tiếng Trung.</p>
            <div className={styles.actions}>
              <a href="#hoi-thoai" className={styles.primary}><Icon name="headphones" size={20} /> Học thử ngay</a>
              <Link href="/" className={styles.secondary}><Icon name="home" size={17} /> Vào Trang chủ</Link>
              <a href="#lo-trinh" className={styles.link}>Lộ trình 7 ngày <Icon name="chevron-down" size={16} /></a>
            </div>
          </div>
          <figure className={styles.picture}>
            <Image priority unoptimized src={illustration} width={1536} height={1024} alt="Cô Vương và Tiểu Ngữ vẫy tay chào nhau trong văn phòng" />
            <figcaption><span lang="zh">你好！</span><span><b className={styles.pinyin}>Nǐ hǎo!</b>Xin chào!</span></figcaption>
          </figure>
        </section>

        <section id="hoi-thoai" className={styles.sample} aria-labelledby="sample-title">
          <div className={styles.lesson}>
            <p className={styles.kicker}>HSK 1 · Bài 1</p>
            <h2 id="sample-title">Chào cô giáo bằng tiếng Trung</h2>
            <FirstConversation
              src={HSK1_OFFICIAL_AUDIO_TRACKS[dialogue.audioTrackLabel].localSrc}
              turns={dialogue.turns.map(({ hanzi, pinyin, meaningVi }) => ({ hanzi, pinyin, meaningVi }))}
            />
          </div>
          <aside className={styles.tip}>
            <h3>Vì sao nghe giống “ní hǎo”?</h3>
            <p>Cả <span lang="zh">你</span> (nǐ) và <span lang="zh">好</span> (hǎo) đều mang thanh 3. Khi đọc liền hai tiếng này, thanh 3 đầu chuyển thành thanh 2. Vì vậy, bạn thấy <b>nǐ hǎo</b> trên trang nhưng nghe <b>ní hǎo</b> trong hội thoại.</p>
            <p>Thử nghe lại và nhấn giọng đi lên ở tiếng đầu. Sau đó, thay tên cô Vương bằng tên một người bạn để chào họ.</p>
            <Link href={firstLesson} className={styles.link}>Học trọn bài 1 <Icon name="arrow-right" size={17} /></Link>
          </aside>
        </section>

        <section id="lo-trinh" className={styles.plan} aria-labelledby="week-title">
          <div>
            <p className={styles.kicker}>15 phút mỗi ngày</p>
            <h2 id="week-title">Lộ trình tự học tiếng Trung trong 7 ngày đầu</h2>
            <p>Hãy dành 5 phút nghe, 5 phút nhắc lại và 5 phút tự kiểm tra. Sau một tuần, thử tự chào hỏi, giới thiệu tên và tạm biệt mà không nhìn phiên âm.</p>
          </div>
          <ol>
            {week.map(({ title, task, href, action }, index) => (
              <li key={title}>
                <span className={styles.day}>Ngày {index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{task}</p>
                  <Link href={href} className={styles.link}>{action} <Icon name="arrow-right" size={16} /></Link>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section id="tinh-nang" className={styles.features} aria-labelledby="features-title">
          <div className={styles.featuresHead}>
            <div>
              <p className={styles.kicker}>Hệ sinh thái {SITE_NAME}</p>
              <h2 id="features-title">Khám phá đầy đủ tính năng học tiếng Trung</h2>
              <p>Không chỉ có bài nhập môn này — vào Trang chủ để mở khóa lộ trình HSK 1–4, luyện 4 kỹ năng Nghe – Nói – Đọc – Viết, từ điển và phòng thi thử.</p>
            </div>
            <Link href="/" className={styles.primary}>
              Vào Trang chủ ngay <Icon name="arrow-right" size={17} />
            </Link>
          </div>
          <div className={styles.featureGrid}>
            {features.map(({ icon, title, desc, href, action }) => (
              <Link key={title} href={href} className={styles.featureCard}>
                <span className={styles.featureIcon} aria-hidden="true">
                  <Icon name={icon} size={20} />
                </span>
                <h3>{title}</h3>
                <p>{desc}</p>
                <span className={styles.link}>{action} <Icon name="arrow-right" size={15} /></span>
              </Link>
            ))}
          </div>
        </section>

        <footer className={styles.footer}>
          <div>
            <h2>Học gì sau tuần đầu tiên?</h2>
            <p>Tiếp tục HSK 1 với chủ đề gia đình, giờ giấc và mua sắm. Hoặc về Trang chủ để xem toàn bộ khóa học và công cụ luyện tập.</p>
          </div>
          <nav aria-label="Chọn cấp độ HSK">
            <Link href="/" className={styles.footerHome}><Icon name="home" size={15} /> Trang chủ</Link>
            {[1, 2, 3, 4].map((level) => <Link key={level} href={`/learn?level=${level}&lesson=1`}>HSK {level}</Link>)}
          </nav>
        </footer>
      </main>
    </div>
  );
}
