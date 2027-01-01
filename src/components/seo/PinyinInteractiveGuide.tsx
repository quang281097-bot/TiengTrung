'use client';

import { useChineseSpeech } from '../../lib/useChineseSpeech';

type PinyinTile = {
  symbol: string;
  speakPinyin: string;
  hanzi: string;
  hintVi: string;
};

const INITIALS: PinyinTile[] = [
  { symbol: 'b', speakPinyin: 'bō', hanzi: '波', hintVi: 'Như p không bật hơi (pơ)' },
  { symbol: 'p', speakPinyin: 'pō', hanzi: '坡', hintVi: 'Bật hơi mạnh từ hai môi' },
  { symbol: 'm', speakPinyin: 'mō', hanzi: '摸', hintVi: 'Như m tiếng Việt (mô)' },
  { symbol: 'f', speakPinyin: 'fō', hanzi: '佛', hintVi: 'Như ph tiếng Việt (phô)' },
  { symbol: 'd', speakPinyin: 'dē', hanzi: '得', hintVi: 'Như t không bật hơi (tơ)' },
  { symbol: 't', speakPinyin: 'tē', hanzi: '特', hintVi: 'Bật hơi mạnh (thơ)' },
  { symbol: 'n', speakPinyin: 'nē', hanzi: '呢', hintVi: 'Như n tiếng Việt (nơ)' },
  { symbol: 'l', speakPinyin: 'lē', hanzi: '乐', hintVi: 'Như l tiếng Việt (lơ)' },
  { symbol: 'g', speakPinyin: 'gē', hanzi: '哥', hintVi: 'Như c/k không bật hơi (cơ)' },
  { symbol: 'k', speakPinyin: 'kē', hanzi: '科', hintVi: 'Bật hơi từ cuống họng (khơ)' },
  { symbol: 'h', speakPinyin: 'hē', hanzi: '喝', hintVi: 'Giữa h và kh nhẹ (hơ)' },
  { symbol: 'j', speakPinyin: 'jī', hanzi: '鸡', hintVi: 'Đầu lưỡi phẳng (chi nhẹ)' },
  { symbol: 'q', speakPinyin: 'qī', hanzi: '七', hintVi: 'Đầu lưỡi phẳng, bật hơi mạnh' },
  { symbol: 'x', speakPinyin: 'xī', hanzi: '西', hintVi: 'Như x nhẹ, môi dẹt (xi)' },
  { symbol: 'z', speakPinyin: 'zī', hanzi: '资', hintVi: 'Đầu lưỡi chạm răng, không bật hơi' },
  { symbol: 'c', speakPinyin: 'cī', hanzi: '次', hintVi: 'Đầu lưỡi chạm răng, bật hơi mạnh' },
  { symbol: 's', speakPinyin: 'sī', hanzi: '思', hintVi: 'Như x tiếng Việt, răng khép' },
  { symbol: 'zh', speakPinyin: 'zhī', hanzi: '知', hintVi: 'Uốn lưỡi, không bật hơi (trư)' },
  { symbol: 'ch', speakPinyin: 'chī', hanzi: '吃', hintVi: 'Uốn lưỡi, bật hơi mạnh' },
  { symbol: 'sh', speakPinyin: 'shī', hanzi: '师', hintVi: 'Uốn lưỡi như s nặng (sư)' },
  { symbol: 'r', speakPinyin: 'rī', hanzi: '日', hintVi: 'Uốn lưỡi rung nhẹ (rư)' },
];

const FINALS_SIMPLE: PinyinTile[] = [
  { symbol: 'a', speakPinyin: 'ā', hanzi: '啊', hintVi: 'Mở miệng rộng (a)' },
  { symbol: 'o', speakPinyin: 'ō', hanzi: '哦', hintVi: 'Tròn môi (ô)' },
  { symbol: 'e', speakPinyin: 'ē', hanzi: '鹅', hintVi: 'Môi dẹt, giữa ơ và ưa' },
  { symbol: 'i', speakPinyin: 'yī', hanzi: '一', hintVi: 'Kéo khóe miệng (i)' },
  { symbol: 'u', speakPinyin: 'wū', hanzi: '五', hintVi: 'Tròn môi nhỏ (u)' },
  { symbol: 'ü', speakPinyin: 'yū', hanzi: '鱼', hintVi: 'Tròn môi phát âm i (uy)' },
];

const FINALS_COMPOUND: PinyinTile[] = [
  { symbol: 'ai', speakPinyin: 'āi', hanzi: '爱', hintVi: 'Đọc gần như ai' },
  { symbol: 'ei', speakPinyin: 'ēi', hanzi: '北', hintVi: 'Đọc gần như ây' },
  { symbol: 'ao', speakPinyin: 'āo', hanzi: '好', hintVi: 'Đọc gần như ao' },
  { symbol: 'ou', speakPinyin: 'ōu', hanzi: '口', hintVi: 'Đọc gần như âu' },
  { symbol: 'an', speakPinyin: 'ān', hanzi: '安', hintVi: 'Đọc gần như an' },
  { symbol: 'en', speakPinyin: 'ēn', hanzi: '门', hintVi: 'Đọc gần như ân' },
  { symbol: 'ang', speakPinyin: 'āng', hanzi: '忙', hintVi: 'Âm mũi mở (ang)' },
  { symbol: 'eng', speakPinyin: 'ēng', hanzi: '冷', hintVi: 'Âm mũi (âng)' },
  { symbol: 'ong', speakPinyin: 'dōng', hanzi: '东', hintVi: 'Tròn môi (ung)' },
  { symbol: 'er', speakPinyin: 'ēr', hanzi: '二', hintVi: 'Vừa đọc ơ vừa uốn lưỡi' },
  { symbol: 'ia', speakPinyin: 'yā', hanzi: '家', hintVi: 'Nối nhanh i + a (ia)' },
  { symbol: 'ie', speakPinyin: 'yē', hanzi: '姐', hintVi: 'Nối nhanh i + ê (iê)' },
  { symbol: 'iao', speakPinyin: 'yāo', hanzi: '小', hintVi: 'Nối nhanh i + ao (ieo)' },
  { symbol: 'iu', speakPinyin: 'yōu', hanzi: '六', hintVi: 'Viết tắt của iou (iêu)' },
  { symbol: 'ian', speakPinyin: 'yān', hanzi: '天', hintVi: 'Đọc gần như ien' },
  { symbol: 'in', speakPinyin: 'yīn', hanzi: '新', hintVi: 'Đọc gần như in' },
  { symbol: 'iang', speakPinyin: 'yāng', hanzi: '想', hintVi: 'Nối nhanh i + ang' },
  { symbol: 'ing', speakPinyin: 'yīng', hanzi: '明', hintVi: 'Âm mũi (inh)' },
  { symbol: 'iong', speakPinyin: 'yōng', hanzi: '用', hintVi: 'Nối nhanh i + ung' },
  { symbol: 'ua', speakPinyin: 'wā', hanzi: '花', hintVi: 'Nối nhanh u + a (oa)' },
  { symbol: 'uo', speakPinyin: 'wō', hanzi: '我', hintVi: 'Nối nhanh u + ô (uô)' },
  { symbol: 'uai', speakPinyin: 'wāi', hanzi: '快', hintVi: 'Nối nhanh u + ai (oai)' },
  { symbol: 'ui', speakPinyin: 'wēi', hanzi: '水', hintVi: 'Viết tắt của uei (uây)' },
  { symbol: 'uan', speakPinyin: 'wān', hanzi: '欢', hintVi: 'Nối nhanh u + an (oan)' },
  { symbol: 'un', speakPinyin: 'wēn', hanzi: '春', hintVi: 'Viết tắt của uen (uân)' },
  { symbol: 'uang', speakPinyin: 'wāng', hanzi: '黄', hintVi: 'Nối nhanh u + ang (oang)' },
  { symbol: 'üe', speakPinyin: 'yuē', hanzi: '月', hintVi: 'Nối nhanh ü + ê (uyê)' },
  { symbol: 'üan', speakPinyin: 'yuān', hanzi: '远', hintVi: 'Nối nhanh ü + an (uyên)' },
  { symbol: 'ün', speakPinyin: 'yūn', hanzi: '云', hintVi: 'Nối nhanh ü + n (uyn)' },
];

const TONES = [
  { key: 'tone-1', label: 'Thanh 1 (55)', pinyin: 'mā', hanzi: '妈', meaning: 'Mẹ · Cao, ngang và kéo đều' },
  { key: 'tone-2', label: 'Thanh 2 (35)', pinyin: 'má', hanzi: '麻', meaning: 'Cây gai · Đọc vút lên như dấu sắc' },
  { key: 'tone-3', label: 'Thanh 3 (214)', pinyin: 'mǎ', hanzi: '马', meaning: 'Con ngựa · Hạ trầm rồi đi lên' },
  { key: 'tone-4', label: 'Thanh 4 (51)', pinyin: 'mà', hanzi: '骂', meaning: 'Mắng · Rơi nhanh, dứt khoát từ trên xuống' },
  { key: 'tone-5', label: 'Thanh nhẹ', pinyin: 'ma', hanzi: '吗', meaning: 'Trợ từ hỏi · Đọc ngắn, nhẹ, không dấu' },
];

const SANDHI_EXAMPLES = [
  { key: 's-1', rule: 'Thanh 3 + Thanh 3 → Thanh 2 + Thanh 3', hanzi: '你好', written: 'nǐ hǎo', spoken: 'ní hǎo', meaning: 'Xin chào' },
  { key: 's-2', rule: '不 (bù) + Thanh 4 → bú + Thanh 4', hanzi: '不是', written: 'bù shì', spoken: 'bú shì', meaning: 'Không phải' },
  { key: 's-3', rule: '一 (yī) + Thanh 4 → yí + Thanh 4', hanzi: '一个', written: 'yī gè', spoken: 'yí gè', meaning: 'Một cái' },
  { key: 's-4', rule: '一 (yī) + Thanh 1/2/3 → yì + Thanh 1/2/3', hanzi: '一起', written: 'yī qǐ', spoken: 'yì qǐ', meaning: 'Cùng nhau' },
];

export default function PinyinInteractiveGuide() {
  const { speak, activeKey } = useChineseSpeech();

  return (
    <>
      <section className="seo-card" aria-labelledby="pinyin-tones-title">
        <div className="seo-card-head">
          <h2 id="pinyin-tones-title">1. Bốn thanh điệu và thanh nhẹ trong tiếng Trung</h2>
        </div>
        <p className="seo-card-lead">
          Tiếng Trung là ngôn ngữ có thanh điệu: cùng một âm tiết <strong>ma</strong> nhưng đổi thanh điệu sẽ tạo ra
          từ mang nghĩa hoàn toàn khác. Bấm vào từng thẻ bên dưới để nghe phát âm trực tiếp.
        </p>
        <div className="tone-grid">
          {TONES.map((tone) => (
            <button
              key={tone.key}
              type="button"
              className={`pinyin-tile${activeKey === tone.key ? ' is-playing' : ''}`}
              onClick={() => speak(tone.hanzi, { key: tone.key, pinyin: tone.pinyin, mode: 'pinyin' })}
            >
              <span className="pinyin-tile-hint">{tone.label}</span>
              <span className="pinyin-tile-head">
                <span className="pinyin-tile-symbol">{tone.pinyin}</span>
                <span className="pinyin-tile-ex" lang="zh-CN">{tone.hanzi}</span>
              </span>
              <span className="pinyin-tile-hint">{tone.meaning}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="seo-card" aria-labelledby="pinyin-initials-title">
        <div className="seo-card-head">
          <h2 id="pinyin-initials-title">2. Bảng 21 âm đầu (Shengmu · 声母)</h2>
        </div>
        <p className="seo-card-lead">
          Bấm vào từng âm đầu để nghe phát âm chuẩn Bắc Kinh. Lưu ý phân biệt cặp âm không bật hơi và bật hơi mạnh
          như <strong>b/p</strong>, <strong>d/t</strong>, <strong>g/k</strong>, <strong>z/c</strong>, <strong>zh/ch</strong>, <strong>j/q</strong>.
        </p>
        <div className="pinyin-grid">
          {INITIALS.map((item) => {
            const key = `init-${item.symbol}`;
            return (
              <button
                key={key}
                type="button"
                className={`pinyin-tile${activeKey === key ? ' is-playing' : ''}`}
                onClick={() => speak(item.hanzi, { key, pinyin: item.speakPinyin, mode: 'pinyin' })}
              >
                <span className="pinyin-tile-head">
                  <span className="pinyin-tile-symbol">{item.symbol}</span>
                  <span className="pinyin-tile-ex" lang="zh-CN">{item.hanzi}</span>
                </span>
                <span className="pinyin-tile-hint">{item.hintVi}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="seo-card" aria-labelledby="pinyin-finals-title">
        <div className="seo-card-head">
          <h2 id="pinyin-finals-title">3. Bảng 36 vần (Yunmu · 韵母) gồm 6 vần đơn &amp; vần ghép</h2>
        </div>
        <p className="seo-card-lead">
          Bắt đầu với 6 nguyên âm đơn <strong>a, o, e, i, u, ü</strong>, sau đó ghép sang các vần đôi và vần mũi
          (<strong>-n, -ng</strong>). Chú ý âm <strong>ü</strong> khi đi sau <strong>j, q, x, y</strong> sẽ bỏ hai dấu chấm nhưng vẫn đọc tròn môi.
        </p>

        <h3>6 vần đơn cơ bản</h3>
        <div className="pinyin-grid">
          {FINALS_SIMPLE.map((item) => {
            const key = `fin-s-${item.symbol}`;
            return (
              <button
                key={key}
                type="button"
                className={`pinyin-tile${activeKey === key ? ' is-playing' : ''}`}
                onClick={() => speak(item.hanzi, { key, pinyin: item.speakPinyin, mode: 'pinyin' })}
              >
                <span className="pinyin-tile-head">
                  <span className="pinyin-tile-symbol">{item.symbol}</span>
                  <span className="pinyin-tile-ex" lang="zh-CN">{item.hanzi}</span>
                </span>
                <span className="pinyin-tile-hint">{item.hintVi}</span>
              </button>
            );
          })}
        </div>

        <h3>Các vần ghép &amp; vần mũi thường gặp</h3>
        <div className="pinyin-grid">
          {FINALS_COMPOUND.map((item) => {
            const key = `fin-c-${item.symbol}`;
            return (
              <button
                key={key}
                type="button"
                className={`pinyin-tile${activeKey === key ? ' is-playing' : ''}`}
                onClick={() => speak(item.hanzi, { key, pinyin: item.speakPinyin, mode: 'pinyin' })}
              >
                <span className="pinyin-tile-head">
                  <span className="pinyin-tile-symbol">{item.symbol}</span>
                  <span className="pinyin-tile-ex" lang="zh-CN">{item.hanzi}</span>
                </span>
                <span className="pinyin-tile-hint">{item.hintVi}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="seo-card" aria-labelledby="pinyin-sandhi-title">
        <div className="seo-card-head">
          <h2 id="pinyin-sandhi-title">4. Ba quy tắc biến điệu quan trọng nhất khi nói</h2>
        </div>
        <p className="seo-card-lead">
          Trong giao tiếp thực tế, một số thanh điệu tự động biến đổi để câu nói mượt mà hơn dù Pinyin gốc vẫn viết theo thanh ban đầu.
        </p>
        <div className="seo-table-wrap">
          <table className="seo-table">
            <thead>
              <tr>
                <th>Quy tắc</th>
                <th>Chữ Hán</th>
                <th>Viết gốc</th>
                <th>Đọc thực tế</th>
                <th>Nghĩa</th>
                <th>Nghe</th>
              </tr>
            </thead>
            <tbody>
              {SANDHI_EXAMPLES.map((row) => (
                <tr key={row.key}>
                  <td>{row.rule}</td>
                  <td lang="zh-CN" style={{ fontSize: 19 }}>{row.hanzi}</td>
                  <td className="pinyin-cell">{row.written}</td>
                  <td className="pinyin-cell"><strong>{row.spoken}</strong></td>
                  <td>{row.meaning}</td>
                  <td>
                    <button
                      type="button"
                      className="seo-link-pill"
                      onClick={() => speak(row.hanzi, { key: row.key, pinyin: row.spoken })}
                    >
                      {activeKey === row.key ? 'Đang phát...' : 'Nghe'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
