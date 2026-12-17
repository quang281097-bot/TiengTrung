import { memo, useId } from 'react';
import { block, buildingScale, districts, districtSites, doors, fashionSetback, roads } from './districts';
import { shopFront, summerFountain, townFronts } from './fronts';
import { StreetTrees, TreeSprites } from './StreetTrees';

const { width, height } = block;

// Slice each district along the pedestrian alleys in its artwork. Coordinates
// are local to a single block in both seasons. The motor road is a separate strip.
const town = {
  alleys: [[1070, 2192], [960, 2096], [1000, 2112]],
  rows: [0, 524, 1104, 1432, height],
};
const shops = {
  alleys: [[980, 2086], [980, 2086], [980, 2086]],
  rows: [0, 600, 1220, 1368, height],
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
    x, y: top, w, h, scale, row, col,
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

function Front({ uid, id, source, winter }: { uid: string; id: string; source: string; winter: boolean }) {
  if (id === 'fashion') return <FashionFront uid={uid} source={source} />;
  const { x, y, w, h, row, col } = lots[id];
  // Map the silhouette and pixels together before applying the lot's door pivot.
  const mask = uid + '-' + id;
  const outline = id === 'road' && !winter ? summerFountain : townFronts[id];
  return (
    <g transform={`translate(${-x} ${-y})`}>
      <mask id={mask} maskUnits="userSpaceOnUse" x={x - 96} y={y - 56} width={w + 192} height={h + 100}>
        <path d={outline ?? shopFront(id, row, col, winter)}
          transform={outline ? `scale(${width / 1448} ${height / 1086})` : 'scale(2)'}
          filter={`url(#${uid}-soften)`} fill="white" />
      </mask>
      <use href={source} mask={`url(#${mask})`} />
    </g>
  );
}

function Storefronts({ uid, zone, winter }: { uid: string; zone: number; winter: boolean }) {
  const source = '#' + uid + '-art-' + zone;
  return (
    <g transform={`translate(${districts[zone].x} 0)`}>
      {districtSites[zone].map(id => {
        const { left, top, scale } = lots[id];
        return (
          <g key={id} transform={`translate(${left} ${top}) scale(${scale})`}>
            <Front uid={uid} id={id} source={source} winter={winter} />
          </g>
        );
      })}
    </g>
  );
}

// Reflect each run of stone or asphalt so adjoining ends share the same pixels.
function Strip({ id, source, x, y, w, h, displayHeight = h }: {
  id: string; source: string; x: number; y: number; w: number; h: number; displayHeight?: number;
}) {
  return (
    <pattern id={id} width={2 * w} height={displayHeight} patternUnits="userSpaceOnUse">
      <svg id={id + '-tile'} width={w + 2} height={displayHeight} viewBox={`${x} ${y} ${w + 2} ${h}`}
        preserveAspectRatio="none" overflow="hidden">
        <use href={source} />
      </svg>
      <use href={`#${id}-tile`} transform={`translate(${w * 2} 0) scale(-1 1)`} />
    </pattern>
  );
}

// One uninterrupted course of stones under both districts and their garden
// entrances. The town painting also supplies the asphalt in both seasons.
function Pavement({ uid, zones, winter }: { uid: string; zones: number[]; winter: boolean }) {
  const apron = zones.length === 2 ? 160 : 0;
  const bounds = {
    x: districts[zones[0]].x, y: zones[0] === 2 ? -apron : 0,
    width: width * zones.length, height: height + apron,
  };
  return (
    <>
      <defs>
        <Strip id={uid + '-paving'} source={'#' + uid + '-art-0'} x={580} y={1052} w={1680} h={100} />
      </defs>
      <rect {...bounds} fill={'url(#' + uid + '-paving)'} />
      {/* Match the warm paving at the shop thresholds without changing tile size. */}
      {!winter && <rect {...bounds} fill="#ffdb76" opacity=".32" />}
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
        <Strip id={uid + '-asphalt'} source={source} x={40} y={1174} w={640} h={220} displayHeight={roadHeight} />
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
      overflow={paired ? 'visible' : 'hidden'}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', borderRadius: 'inherit' }}>
      <defs>
        <filter id={uid + '-soften'}><feGaussianBlur stdDeviation={3.5} /></filter>
        {sources.map(i => (
          <image key={i} id={uid + '-art-' + i} href={winter ? districts[i].winter : districts[i].image}
            width={width} height={height} preserveAspectRatio="none" />
        ))}
      </defs>
      <TreeSprites uid={uid} winter={winter} />
      <Pavement uid={uid} zones={zones} winter={winter} />
      <StreetTrees uid={uid} zones={zones} winter={winter} />
      {zones.map(i => <Storefronts key={i} uid={uid} zone={i} winter={winter} />)}
      <StreetTrees uid={uid} zones={zones} winter={winter} front />
      <Street uid={uid} row={Math.floor(zone / 2)} />
    </svg>
  );
});
