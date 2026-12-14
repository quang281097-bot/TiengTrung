import Icon from '../ui/Icon';
import Hsk4Scene from './Hsk4Scene';
import IllustrationPanel from './IllustrationPanel';
import styles from './Hsk4Lesson.module.css';

type Speaker = { pinyin: string; vi: string; portrait?: number };
const speakers: Record<string, Speaker> = {
  陈天中: { pinyin: 'Chén Tiānzhōng', vi: 'Trần Thiên Trung', portrait: 1 },
  白家月: { pinyin: 'Bái Jiāyuè', vi: 'Bạch Gia Nguyệt', portrait: 2 },
  李文: { pinyin: 'Lǐ Wén', vi: 'Lý Văn', portrait: 3 },
  安妮: { pinyin: 'Ānnī', vi: 'An Nhi', portrait: 4 },
  王一雪: { pinyin: 'Wáng Yīxuě', vi: 'Vương Nhất Tuyết', portrait: 5 },
  刘明: { pinyin: 'Liú Míng', vi: 'Lưu Minh', portrait: 6 },
  杨同乐: { pinyin: 'Yáng Tónglè', vi: 'Dương Đồng Lạc', portrait: 7 },
  刘小雪: { pinyin: 'Liú Xiǎoxuě', vi: 'Lưu Tiểu Tuyết', portrait: 8 },
  刘小明: { pinyin: 'Liú Xiǎomíng', vi: 'Lưu Tiểu Minh', portrait: 9 },
  王一飞: { pinyin: 'Wáng Yīfēi', vi: 'Vương Nhất Phi', portrait: 15 },
  老师: { pinyin: 'Lǎoshī', vi: 'Cô giáo' },
  房东: { pinyin: 'Fángdōng', vi: 'Chủ nhà' },
  同学: { pinyin: 'Tóngxué', vi: 'Bạn học' },
  路人: { pinyin: 'Lùrén', vi: 'Người đi đường' },
  邻居: { pinyin: 'Línjū', vi: 'Hàng xóm' },
  护士: { pinyin: 'Hùshi', vi: 'Y tá' },
  同事: { pinyin: 'Tóngshì', vi: 'Đồng nghiệp' },
  售货员: { pinyin: 'Shòuhuòyuán', vi: 'Nhân viên bán hàng', portrait: 11 },
  广播员: { pinyin: 'Guǎngbōyuán', vi: 'Phát thanh viên' },
  值机员: { pinyin: 'Zhíjīyuán', vi: 'Nhân viên sân bay' },
};

// Tâm khuôn mặt trong tranh bài khóa, tính theo phần trăm chiều rộng và chiều cao.
const faces: Record<string, [number, number]> = {
  '老师': [82, 38], '房东': [52, 24], '同学': [56, 39], '路人': [68, 32],
  '邻居': [71, 22], '护士': [28, 25], '同事-1': [84, 23], '同事-2': [71, 36],
};

export default function Hsk4Speaker({ speaker, lesson, section, pinyin, meaning }: {
  speaker: string; lesson: number; section: number; pinyin: boolean; meaning: boolean;
}) {
  const names = speaker.split('、');
  const center = faces[speaker === '同事' ? `同事-${section + 1}` : speaker];
  return <div className="tb-speaker-badge">
    <div className={styles.portraits} aria-hidden="true">
      {names.map(name => {
        const portrait = speakers[name]?.portrait;
        return <div key={name} className="tb-speaker-avatar-wrap">
          {portrait ? <IllustrationPanel level={4} rounded tile={['cast', portrait]} />
            : center ? <div className={styles.face}>
              <div style={{ left: `${50 - center[0] * 3.3}%`, top: `${50 - center[1] * 2.2}%` }}>
                <Hsk4Scene lesson={lesson} section={section} title="" className="" />
              </div>
            </div> : <span className={styles.announce}><Icon name="volume" size={24} /></span>}
        </div>;
      })}
    </div>
    {pinyin && <span className="tb-speaker-pinyin">{names.map(name => speakers[name]?.pinyin).join(' · ')}</span>}
    <strong className="tb-speaker-zh" lang="zh-CN">{speaker}</strong>
    {meaning && <span className="tb-speaker-vi">{names.map(name => speakers[name]?.vi).join(' và ')}</span>}
  </div>;
}
