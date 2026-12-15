import { picture, type Hsk1Graphic, type Hsk1Picture } from '../../data/hsk1Art';
import { getHsk1LessonExtras } from '../../data/hsk1TextbookExtras';
import '../../styles/hsk1Art.css';

export default function Hsk1ImageCrop({
  crop,
  className = '',
  rounded = false,
}: {
  crop: Hsk1Picture;
  className?: string;
  rounded?: boolean;
}) {
  if ('graphic' in crop) {
    return (
      <div className={`hsk1-graphic ${className}`} role="img" aria-label={crop.alt} lang="zh-CN">
        <LearningGraphic graphic={crop.graphic} />
      </div>
    );
  }

  const aspect = (crop.w / crop.h) * crop.image.aspectRatio;
  const src = crop.image.src;

  return (
    <div
      className={`tb-crop${rounded ? ' is-rounded' : ''}${className ? ` ${className}` : ''}`}
      style={{ aspectRatio: `${aspect}` }}
    >
      <img
        src={src}
        alt={crop.alt}
        loading="lazy"
        style={{
          width: `${(100 / crop.w) * 100}%`,
          height: `${(100 / crop.h) * 100}%`,
          left: `${(-crop.x / crop.w) * 100}%`,
          top: `${(-crop.y / crop.h) * 100}%`,
        }}
      />
    </div>
  );
}

const hours = Array.from({ length: 12 }, (_, i) => i + 1);

function Clock({ hour, minute, style }: Extract<Hsk1Graphic, { kind: 'clock' }>) {
  const alarm = style && style !== 'blue';
  const color = style === 'blue' ? '#367db0' : alarm ? '#c05336' : '#32756c';
  return (
    <div className={`hsk1-clock ${style ?? ''}`}>
      <svg viewBox="0 0 124 124" aria-hidden="true">
        {alarm && (
          <g fill={color}>
            <ellipse cx="25" cy="20" rx="18" ry="11" transform="rotate(-39 25 20)" />
            <ellipse cx="99" cy="20" rx="18" ry="11" transform="rotate(39 99 20)" />
            <path d="M31 97 L20 119 H31 L40 103 M93 97 L104 119 H93 L84 103" />
          </g>
        )}
        <circle cx="62" cy="63" r="51" fill="#fffaf0" stroke={color} strokeWidth="6" />
        {hours.map((h) => {
          const angle = h * Math.PI / 6;
          return (
            <text key={h} x={62 + 39 * Math.sin(angle)} y={63 - 39 * Math.cos(angle)}
              textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="700" fill="#3f352c">
              {h}
            </text>
          );
        })}
        <g strokeLinecap="round">
          <path d="M62 63 V40" stroke="#382d27" strokeWidth="5" transform={`rotate(${30 * (hour % 12) + minute / 2} 62 63)`} />
          <path d="M62 63 V31" stroke="#c24528" strokeWidth="3" transform={`rotate(${minute * 6} 62 63)`} />
        </g>
        <circle cx="62" cy="63" r="4" fill="#382d27" />
      </svg>
    </div>
  );
}

function Calendar({ month, day }: { month: number; day?: number }) {
  const first = new Date(Date.UTC(2025, month - 1, 1)).getUTCDay();
  const days = new Date(Date.UTC(2025, month, 0)).getUTCDate();
  return (
    <div className="hsk1-calendar">
      <strong>{month !== 6 && '2025 / '}{String(month).padStart(2, '0')}月</strong>
      <div>
        {Array.from('日一二三四五六', (d) => <b key={d}>{d}</b>)}
        {Array.from({ length: days }, (_, i) => (
          <span key={i} className={day === i + 1 ? 'marked' : undefined} style={i === 0 ? { gridColumn: first + 1 } : undefined}>
            {i + 1}
          </span>
        ))}
      </div>
    </div>
  );
}

function ActivityTable({ breakfast }: { breakfast: boolean }) {
  const headings = breakfast ? ['星期一', '星期二', '星期六'] : ['午饭', '休息', '下课'];
  const values = breakfast ? ['C', 'A', 'B'] : ['12:00–13:00', '13:00–14:00', '16:00'];
  return (
    <div className="hsk1-art-table">
      {breakfast && <p>A 包子　 B 面条儿　 C 饺子　 D 米饭</p>}
      <table>
        <thead><tr><th>{breakfast ? '早饭' : '时间'}</th>{headings.map((v) => <th key={v}>{v}</th>)}</tr></thead>
        <tbody>
          <tr><th>小语</th>{values.map((v) => <td key={v}>{v}</td>)}</tr>
          <tr><th>你</th>{headings.map((v) => <td key={v} />)}</tr>
        </tbody>
      </table>
    </div>
  );
}

const bonusCards = {
  2: ['世界各国的中文名称', 'Tên các nước bằng tiếng Trung', picture(9, 'words15', 20, '')],
  3: ['四 · 十', 'sì · shí', picture(16, 'cast', 16, '')],
  4: ['年龄的问法', 'Cách hỏi tuổi', picture(26, 'words03', 2, '')],
  5: ['中国美食——饺子', 'Ẩm thực Trung Quốc – Sủi cảo', picture(34, 'words15', 19, '')],
  7: ['学汉字', 'Học chữ Hán', picture(53, 'words15', 18, '')],
  9: ['学习小结', '7~9课我的学习情况', picture(68, 'cast', 16, '')],
  10: ['认识人民币', 'Tìm hiểu đồng Nhân dân tệ', null],
  13: ['中国茶', 'Trà Trung Quốc', picture(102, 'words15', 17, '')],
  15: ['北京欢迎你', 'Bắc Kinh chào đón bạn', picture(119, 'travel', 6, '')],
} as const;

function ActivityExample({ lesson }: { lesson: number }) {
  const activity = getHsk1LessonExtras(lesson)?.classroomActivity;
  return (
    <div className="hsk1-art-example">
      <div><Hsk1ImageCrop crop={picture(0, 'cast', 16, '')} rounded />小语的例子</div>
      <section>
        <strong>{lesson === 12 ? '学习小结（10~12课）' : activity?.modeZh}</strong>
        {lesson === 8 && <p>{activity?.prompts?.map((p) => p.zh).join('　')}</p>}
        {activity?.exampleLines.map((line, i) => <p key={i}>{line.speaker && <b>{line.speaker}　</b>}{line.zh}</p>)}
      </section>
    </div>
  );
}

function LearningGraphic({ graphic }: { graphic: Hsk1Graphic }) {
  switch (graphic.kind) {
    case 'clock': return <Clock {...graphic} />;
    case 'calendar': return <Calendar month={graphic.month} day={graphic.day} />;
    case 'september':
      return <div className="hsk1-desk-calendar"><span>九月</span><strong>08</strong><span>星期日</span></div>;
    case 'monday':
      return <div className="hsk1-weekday">{Array.from('星期一', (c) => <b key={c}>{c}</b>)}</div>;
    case 'tuesday':
      return <div className="hsk1-weekday"><strong>星期二</strong></div>;
    case 'breakfast': return <ActivityTable breakfast />;
    case 'timetable': return <ActivityTable breakfast={false} />;
    case 'location': return <ActivityExample lesson={8} />;
    case 'bonus': {
      const card = bonusCards[graphic.lesson as keyof typeof bonusCards];
      if (!card) return <ActivityExample lesson={graphic.lesson} />;
      const [zh, subtitle, crop] = card;
      return (
        <div className="hsk1-art-poster">
          <div><strong>{zh}</strong><span lang={graphic.lesson === 9 ? 'zh-CN' : graphic.lesson === 3 ? 'zh-Latn' : 'vi'}>{subtitle}</span></div>
          {crop ? <Hsk1ImageCrop crop={crop} /> : <b>¥</b>}
        </div>
      );
    }
  }
}
