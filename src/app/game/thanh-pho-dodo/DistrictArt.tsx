import { memo, useId } from 'react';
import { block, buildingScale, districts, districtSites, doors, fashionSetback, roads } from './districts';

const { width, height } = block;

// Slice each district along the pedestrian alleys in its artwork. Coordinates
// are local to a single block in both seasons. The motor road is a separate strip.
const town = {
  alleys: [[1070, 2192], [960, 2096], [1000, 2112]],
  rows: [0, 524, 1104, 1432, height],
  pavement: [120, 1096, 700, 64],
};
const shops = {
  alleys: [[980, 2086], [980, 2086], [980, 2086]],
  rows: [0, 600, 1220, 1368, height],
  pavement: [1210, 1192, 640, 36],
};

export const lots = Object.fromEntries(districtSites.flatMap((ids, zone) => ids.map((id, index) => {
  const { alleys, rows } = zone === 0 ? town : shops;
  const row = Math.floor(index / 3);
  const col = index % 3;
  const edges = [0, ...alleys[row], width];
  const band = row === 2 ? 3 : row;
  const x = edges[col], y = rows[band];
  // The star above the fountain extends a little higher than the adjacent trees.
  const top = id === 'road' ? 500 : y;
  const w = edges[col + 1] - x, h = (id === 'market' ? 500 : rows[band + 1]) - top;
  const scale = id === 'road' ? 1 : buildingScale;
  const anchorX = doors[id].x - districts[zone].x;
  const anchorY = row === 0 ? 0 : top + h;
  const label = doors[id].label;
  const setback = id === 'fashion' ? fashionSetback : 0;
  return [id, {
    x, y: top, w, h, scale,
    left: anchorX + (x - anchorX) * scale,
    top: anchorY + (top - anchorY) * scale - setback,
    label: label + (anchorY + districts[zone].y - label) * (1 - scale) - setback,
  }];
})));

// Both east tiles end halfway through the left tree. Reflect the intact
// garden about x=512 up to the first window jamb, keeping both displays.
function FashionFront({ uid, source }: { uid: string; source: string }) {
  const { w, h, y } = lots.fashion;
  const mirror = 'translate(1024 0) scale(-1 1)';
  const inset = 1024 - w;
  return (
    <>
      <defs>
        {/* Follow the canopies, lanterns and planters, fading only the paving. */}
        <path id={uid + '-garden'} d="M540 18 H322 Q200 -14 146 24 Q30 90 78 204
          L96 364 Q8 450 112 522 L114 599 Q168 615 232 596 L540 592 Z" />
        <mask id={uid + '-front'} maskUnits="userSpaceOnUse" x={inset} y={0} width={w - inset} height={h}>
          <g filter={'url(#' + uid + '-soften)'} fill="white">
            <use href={'#' + uid + '-garden'} />
            <use href={'#' + uid + '-garden'} transform={mirror} />
          </g>
        </mask>
      </defs>
      <g mask={'url(#' + uid + '-front)'}>
        <use href={source} y={-y} />
        <svg width={260} height={h} overflow="hidden">
          <use href={source} y={-y} transform={mirror} />
        </svg>
      </g>
    </>
  );
}

function Front({ uid, id, source }: { uid: string; id: string; source: string }) {
  if (id === 'fashion') return <FashionFront uid={uid} source={source} />;
  const { x, y, w, h } = lots[id];
  const art = <use href={source} x={-x} y={-y} />;
  // A few leaves touch the opposite tile edge. Extend their tips before
  // blending the shadow beside the cafe into the same pedestrian alley.
  if (id === 'cafe') return (
    <>
      <mask id={uid + '-cafe'} maskUnits="userSpaceOnUse" x={0} y={0} width={w + 24} height={h}>
        <path fill="white" filter={'url(#' + uid + '-soften)'}
          d="M65 513 L52 264 Q-18 230 82 114 H168 L170 58 L216 50 L224 26
            L366 4 H684 L695 38 Q910 -58 986 92 L972 139 Q1014 191 950 204
            L955 241 L908 269 L908 319 Q1029 346 956 453 L944 504
            Q938 524 890 524 H102 Z" />
      </mask>
      <g mask={'url(#' + uid + '-cafe)'}>
        {art}
        <g transform={`translate(${2 * w} 0) scale(-1 1)`}>{art}</g>
      </g>
    </>
  );
  return (
    <>
      <clipPath id={uid + '-' + id}>
        <rect width={w} height={h} rx={58} />
      </clipPath>
      <g clipPath={'url(#' + uid + '-' + id + ')'}>{art}</g>
    </>
  );
}

function Storefronts({ uid, zone }: { uid: string; zone: number }) {
  const source = '#' + uid + '-art-' + zone;
  return (
    <g transform={`translate(${districts[zone].x} 0)`}>
      {districtSites[zone].map(id => {
        const { left, top, scale } = lots[id];
        return (
          <g key={id} transform={`translate(${left} ${top}) scale(${scale})`}>
            <Front uid={uid} id={id} source={source} />
          </g>
        );
      })}
    </g>
  );
}

// Overlap the two stone textures only within the shared pedestrian alley.
// Each texture continues in its own coordinate space through the blend.
function Pavement({ uid, zones }: { uid: string; zones: number[] }) {
  const blend = 240;
  const [west, east] = zones;
  return (
    <>
      <defs>
        {zones.map(zone => {
          const [px, py, pw, ph] = (zone === 0 ? town : shops).pavement;
          return (
            <pattern key={zone} id={uid + '-paving-' + zone} width={pw} height={ph} patternUnits="userSpaceOnUse">
              <use href={'#' + uid + '-art-' + zone} x={-px} y={-py} />
            </pattern>
          );
        })}
        <linearGradient id={uid + '-fade'}>
          <stop stopColor="white" stopOpacity={0} />
          <stop offset="1" stopColor="white" />
        </linearGradient>
        <mask id={uid + '-edge'} maskUnits="userSpaceOnUse" x={width - blend} y={0} width={2 * blend} height={height}>
          <rect x={width - blend} width={2 * blend} height={height} fill={'url(#' + uid + '-fade)'} />
        </mask>
      </defs>
      <rect width={width * 2} height={height} fill={'url(#' + uid + '-paving-' + west + ')'} />
      {east !== undefined && (
        <g fill={'url(#' + uid + '-paving-' + east + ')'}>
          <rect x={width - blend} width={2 * blend} height={height} mask={'url(#' + uid + '-edge)'} />
          <rect x={width + blend - 1} width={width - blend + 1} height={height} />
        </g>
      )}
    </>
  );
}

// The town artwork contains a clean run of eight yellow dashes and one
// pedestrian crossing. Tile the first across the entire road, then paint
// the second at each real crossing using the very same asphalt and curbs.
function Street({ uid, row }: { uid: string; row: number }) {
  const { top, bottom, crossings } = roads[row];
  const roadHeight = bottom - top;
  const source = '#' + uid + '-art-0';
  return (
    <g transform={`translate(0 ${top - row * height * 2})`}>
      <defs>
        <pattern id={uid + '-asphalt'} width={640} height={roadHeight} patternUnits="userSpaceOnUse"
          viewBox="10 1174 640 220" preserveAspectRatio="none">
          <use href={source} />
        </pattern>
      </defs>
      <rect width={width * 2} height={roadHeight} fill={'url(#' + uid + '-asphalt)'} />
      {crossings.map(([left, right]) => (
        <svg key={left} x={left - 6} width={right - left + 12} height={roadHeight}
          viewBox="844 1174 168 220" preserveAspectRatio="none" overflow="hidden">
          <use href={source} />
        </svg>
      ))}
    </g>
  );
}

export const DistrictArt = memo(function DistrictArt({ zone, winter, paired = false }: {
  zone: number; winter: boolean; paired?: boolean;
}) {
  const uid = useId();
  const zones = paired ? [zone, zone + 1] : [zone];
  const sources = zones.includes(0) ? zones : [0, ...zones];
  return (
    <svg viewBox={[districts[zone].x, 0, width * zones.length, height].join(' ')} preserveAspectRatio="none" aria-hidden
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', borderRadius: 'inherit' }}>
      <defs>
        <filter id={uid + '-soften'}><feGaussianBlur stdDeviation={6} /></filter>
        {sources.map(i => (
          <image key={i} id={uid + '-art-' + i} href={winter ? districts[i].winter : districts[i].image}
            width={width} height={height} preserveAspectRatio="none" />
        ))}
      </defs>
      <Pavement uid={uid} zones={zones} />
      {zones.map(i => <Storefronts key={i} uid={uid} zone={i} />)}
      <Street uid={uid} row={Math.floor(zone / 2)} />
    </svg>
  );
});
