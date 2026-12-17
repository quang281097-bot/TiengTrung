import { memo, useId } from 'react';
import { lots } from './DistrictArt';
import { block, districts, districtSites, garden } from './districts';

// Artwork coordinates are half the walking coordinates. Keep the gates at
// x=460, 1536 and 2612 and the landmark at the exact centre of the square.
const width = block.width;
const height = block.height / 2;
const half = width / 2;
const join = half / 2;
const gardenEdge = join - 12;
const hedgeStart = 514;

// Both original halves cut through a pavilion and the trunk of a tree.
// Use the hedge side of each bed, joining the stone rims at y=356, 695 and
// 1004. Only foliage overlaps the square, never the roofs or footpaths.
function GardenEdge({ uid, east }: { uid: string; east: boolean }) {
  const plants = '#' + uid + '-garden';
  return (
    <g transform={east ? `translate(${width} 0) scale(-1 1)` : undefined}>
      <svg width={gardenEdge} height={height} overflow="hidden">
        <use href={plants} transform={east ? 'translate(1536 0) scale(-1 1)' : undefined} />
      </svg>
      <rect x={hedgeStart} width={gardenEdge - hedgeStart} height={height} fill={`url(#${uid}-tiles)`} />
      <svg x={0} y={445} width={gardenEdge} height={124} overflow="hidden"
        viewBox="0 445 690 125" preserveAspectRatio="none">
        <use href={plants} />
      </svg>
      {/* Continue the plaza's curved paving and tree crowns past the join.
          The overlap ends in the clear lane beside the hedge. */}
      <g mask={`url(#${uid}-overlap)`}>
        <use href={'#' + uid + '-plaza'} transform={east ? 'translate(-764 0)' : 'translate(772 0) scale(-1 1)'} />
      </g>
      <g clipPath={`url(#${uid}-north)`}>
        <use href={plants} transform="translate(60 0) scale(.88 .875)" />
      </g>
      <g clipPath={`url(#${uid}-south)`}>
        <use href={plants} transform="translate(1536 250) scale(-1 .744)" />
      </g>
    </g>
  );
}

// The open lanes carry the colour of the street farther into the park than
// the stone borders. Keep the square opaque when shown alone in the atlas.
const gates = [[408, 514], [1446, 1626], [2558, 2664]];

function Entrances({ uid }: { uid: string }) {
  return (
    <>
      <linearGradient id={uid + '-rim'} x2="0" y2="1">
        <stop stopColor="white" stopOpacity={0} />
        <stop offset=".012" stopColor="white" />
        <stop offset=".98" stopColor="white" />
        <stop offset="1" stopColor="white" stopOpacity={0} />
      </linearGradient>
      <radialGradient id={uid + '-gate'}>
        <stop />
        <stop offset=".28" />
        <stop offset="1" stopOpacity={0} />
      </radialGradient>
      <mask id={uid + '-entrances'} maskUnits="userSpaceOnUse" x={0} y={0} width={width} height={height}>
        <rect width={width} height={height} fill={`url(#${uid}-rim)`} />
        {gates.map(([left, right]) => [0, height].map(y => (
          <ellipse key={left + '-' + y} cx={(left + right) / 2} cy={y}
            rx={(right - left) * (y === 0 ? .6 : 1)} ry={74} fill={`url(#${uid}-gate)`} />
        )))}
      </mask>
    </>
  );
}

// Fit the south treeline to the actual shop lots, keeping the alleys clear.
const southernLots = [2, 3].flatMap(zone => districtSites[zone].slice(0, 3).map(id => {
  const { left, w, scale } = lots[id];
  const x = (districts[zone].x + left) / 2;
  return [x, x + w * scale / 2];
}));

function Canopy({ uid, atlas }: { uid: string; atlas: boolean }) {
  const north = [[0, 398], [524, 1436], [1636, 2548], [2674, width]];
  function crowns([from, to]: number[], south: boolean) {
    const n = Math.ceil((to - from) / (south ? 65 : 78));
    const inset = south ? 59 : 51;
    const step = (to - from - inset * 2) / (n - 1);
    return Array.from({ length: n }, (_, i) => {
      const x = from + inset + i * step;
      const centre = Math.abs(i - (n - 1) / 2) < 1;
      const y = south ? height + (centre ? -6 : i % 3) : (i % 3 === 0 ? 0 : 6);
      const rise = south ? (centre ? .48 : .65) : .8;
      const scale = (i % 2 ? -.93 : 1) * (south ? .82 : 1);
      return (
        <use key={i} href={'#' + uid + '-crown'}
          transform={`translate(${x} ${y}) scale(${scale} ${rise}) translate(-768 -603)`} />
      );
    });
  }
  return (
    <>
      <defs>
        <clipPath id={uid + '-leaves'}>
          <path d="M711 612 Q710 599 726 598 Q729 590 741 593 Q738 583 755 582
            Q764 567 783 580 Q794 580 799 595 Q820 590 825 607 L814 612
            814 620 799 617 798 624 777 618 763 624 751 616 739 621 727 613 Z" />
        </clipPath>
        <g id={uid + '-crown'} clipPath={`url(#${uid}-leaves)`}>
          <use href={'#' + uid + '-garden'} />
        </g>
      </defs>
      {north.map(span => crowns(span, false))}
      {!atlas && southernLots.map(span => crowns(span, true))}
    </>
  );
}

export const PlazaArt = memo(function PlazaArt({ winter, atlas = false }: { winter: boolean; atlas?: boolean }) {
  const uid = useId();
  const season = winter ? 'winter' : 'image';
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%" aria-hidden
      preserveAspectRatio="none" style={{ display: 'block', overflow: 'visible' }}>
      <defs>
        <Entrances uid={uid} />
        <image id={uid + '-garden'} width={half} height={height} href={garden[season]} />
        <image id={uid + '-plaza'} width={half} height={height} href={districts[4][season]} />
        <clipPath id={uid + '-north'}>
          <path d="M513 0 H778 L782 38 768 56 757 70 764 101 744 129 752 144
            730 174 746 211 735 228 759 237 768 248 757 253 778 273 767 290
            750 307 747 346 768 352 V360 L771 369 756 374 734 378 705 374 694 360 H513 Z" />
        </clipPath>
        <clipPath id={uid + '-south'}>
          <path d="M513 691 H659 L678 710 699 704 722 717 735 729 773 735 780 755
            766 768 796 801 763 817 766 855 778 895 760 911 734 918
            726 946 702 950 706 973 688 980 691 992 682 1007 H513 Z" />
        </clipPath>
        <pattern id={uid + '-tiles'} patternUnits="userSpaceOnUse" width={88} height={74}
          viewBox="416 156 88 74" preserveAspectRatio="none">
          <use href={'#' + uid + '-garden'} />
        </pattern>
        <linearGradient id={uid + '-blend'}>
          <stop stopColor="white" stopOpacity={0} />
          <stop offset="1" stopColor="white" />
        </linearGradient>
        <mask id={uid + '-overlap'} maskUnits="userSpaceOnUse" x={515} y={0} width={260} height={height}>
          <rect x={515} width={162} height={height} fill={`url(#${uid}-blend)`} />
          <rect x={676} width={100} height={height} fill="white" />
          <path d="M515 641 L581 624 677 632 654 648 621 655 610 676 622 694
            665 699 670 722 H515 Z" fill="black" />
          <path d="M690 637 L669 639 651 650 640 650 628 656 623 668 612 672
            613 680 624 682 620 693 682 711 Z" fill="white" />
        </mask>
      </defs>

      <g mask={atlas ? undefined : `url(#${uid}-entrances)`}>
        <use href={'#' + uid + '-plaza'} x={join} />
        <GardenEdge uid={uid} east={false} />
        <GardenEdge uid={uid} east />
      </g>
      <Canopy uid={uid} atlas={atlas} />
    </svg>
  );
});
