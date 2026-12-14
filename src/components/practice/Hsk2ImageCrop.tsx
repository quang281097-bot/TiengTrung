import { getHsk2Frame, pictureGroups, type Hsk2Picture } from '../../data/hsk2Art';
import '../../styles/hsk2Art.css';

function Panel({
  tile,
  alt = '',
  rounded = false,
  className = '',
}: {
  tile: Parameters<typeof getHsk2Frame>[0];
  alt?: string;
  rounded?: boolean;
  className?: string;
}) {
  const frame = getHsk2Frame(tile, rounded);
  return (
    <div
      className={`tb-crop${rounded ? ' is-rounded' : ''} ${className}`}
      style={{ aspectRatio: frame.aspect }}
    >
      <img src={frame.src} alt={alt} loading="lazy" style={frame.style} />
    </div>
  );
}

function Forecast() {
  return (
    <div className="hsk2-forecast">
      <span><b aria-hidden="true">🌦️</b>19°C<br />今天</span>
      <span><b aria-hidden="true">☀️</b>26°C<br />明天</span>
    </div>
  );
}

export default function Hsk2ImageCrop({
  crop: { art, alt },
  rounded,
  className,
}: {
  crop: Hsk2Picture;
  rounded?: boolean;
  className?: string;
}) {
  if (typeof art !== 'string') {
    return <Panel tile={art} alt={alt} rounded={rounded} className={className} />;
  }
  if (art === 'classmates') {
    return (
      <div className="hsk2-classmates" role="img" aria-label={alt}>
        <Panel tile={['cast', 2]} rounded />
        <Panel tile={['cast', 4]} rounded />
      </div>
    );
  }
  return (
    <div className="hsk2-picture-group" role="group" aria-label={alt} lang="zh-CN">
      {pictureGroups[art].map((panel, index) => (
        <figure key={index}>
          {panel.tile === 'forecast' ? <Forecast /> : <Panel tile={panel.tile} />}
          {'caption' in panel && <figcaption>{panel.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}
