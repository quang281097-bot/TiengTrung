import { hsk3Groups, type Hsk3Picture } from '../../data/hsk3Art';
import IllustrationPanel from './IllustrationPanel';
import '../../styles/hsk3Art.css';

const lessons = [
  ['中文', '外语', '数学', '中文', '历史'],
  ['中文', '数学', '历史', '外语', '外语'],
  ['数学', '', '外语', '', '中文'],
  ['', '中文', '', '数学', '数学'],
  ['体育', '音乐', '', '', ''],
  ['', '', '', '历史', ''],
];

function Timetable() {
  return (
    <table className="hsk3-timetable">
      <caption>课程表</caption>
      <thead><tr>{Array.from('一二三四五', (day) => <th key={day}>星期{day}</th>)}</tr></thead>
      <tbody>
        {lessons.map((row, i) => (
          <tr key={i}>{row.map((subject, j) => <td key={j}>{subject}</td>)}</tr>
        ))}
      </tbody>
    </table>
  );
}

function BadLuckActivity() {
  const examples = ['买的水果被我忘在超市了。', '图书馆借的书被我丢了。'];
  return (
    <table className="hsk3-bad-luck">
      <thead><tr><th /><th>倒霉（dǎoméi, have bad luck）的事</th></tr></thead>
      <tbody>
        {Array.from({ length: 6 }, (_, i) => (
          <tr key={i}><th scope="row">{i + 1}</th><td>{examples[i]}</td></tr>
        ))}
      </tbody>
    </table>
  );
}

export default function Hsk3ImageCrop({
  crop: { art, alt },
  rounded,
  className,
}: {
  crop: Hsk3Picture;
  rounded?: boolean;
  className?: string;
}) {
  if (typeof art !== 'string') {
    return <IllustrationPanel level={3} tile={art} alt={alt} rounded={rounded} className={className} />;
  }
  if (art === 'timetable' || art === 'badLuck') {
    return (
      <div className="hsk3-chart" role="group" aria-label={alt} lang="zh-CN">
        {art === 'timetable' ? <Timetable /> : <BadLuckActivity />}
      </div>
    );
  }
  return (
    <div className={`hsk3-panels hsk3-${art}`} role="img" aria-label={alt}>
      {hsk3Groups[art].map((tile) => (
        <IllustrationPanel key={tile.join('-')} level={3} tile={tile} />
      ))}
    </div>
  );
}
