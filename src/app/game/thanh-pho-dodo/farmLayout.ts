import { distance, walkableArea, type Point } from '../life/walkMap';

// Coordinates in the 1088 × 608 Blender export. The point is the best
// approach to the gate. The box covers the actual building or garden bed.
function stop(title: string, x: number, y: number, l: number, t: number, w: number, h: number) {
  return {title, point:{x,y}, left:l,top:t,width:w,height:h};
}
export const farmSize = { width:1088, height:608 };
export const plots = ['a','b','c','d','e','f','g','h'] as const;
function bed(i:number) {
  const x=104+(i%4)*134, y=i<4 ? 246 : 396;
  return stop('Luống '+(i+1),x,y+55,x-55,y-37,110,73);
}
export const stops = {
  orchard:stop('Vườn quả',252,158,44,44,428,100),
  barn:stop('Quầy giống & nông sản',608,156,521,16,176,126),
  coop:stop('Chuồng gà',903,158,742,40,300,105),
  a:bed(0), b:bed(1), c:bed(2), d:bed(3),
  e:bed(4), f:bed(5), g:bed(6), h:bed(7),
  dairy:stop('Chuồng bò',762,353,669,185,185,155),
  sty:stop('Chuồng heo',948,353,856,185,185,155),
  pond:stop('Ao cá',700,450,666,384,366,133),
  exit:stop('Cầu về phố',608,562,578,517,60,91),
};
export type FarmStop = keyof typeof stops;
const names: Partial<Record<FarmStop,string>> = {
  orchard:'果园', barn:'农场商店', coop:'鸡舍', dairy:'牛棚', sty:'猪圈', pond:'鱼塘', exit:'回城桥',
};
export function farmName(id: FarmStop) {
  return names[id] ?? (plots.findIndex(plot=>plot===id)+1)+'号田';
}
export type WorkSpot = Exclude<FarmStop,'exit'>;
export const farmStops = Object.keys(stops) as FarmStop[];
export const spawn = { x:608,y:462 };
export const lanes = walkableArea(farmSize,[
  [40,149,1042,184], [236,132,267,166], [881,131,926,167],
  [39,184,580,206], [39,285,585,356], [39,436,606,476],
  [34,164,48,464], [161,166,181,464], [295,166,315,464], [429,166,449,464],
  [564,186,656,457], [583,143,635,586],
  [637,344,1039,375], [745,324,779,360], [929,324,966,360],
  [633,437,714,466],
],4,()=>0);

function gap(p:Point,id:FarmStop) {
  const t=stops[id];
  return Math.hypot(Math.max(t.left-p.x,0,p.x-t.left-t.width),
    Math.max(t.top-p.y,0,p.y-t.top-t.height));
}
export function nearStop(p: Point, id: FarmStop) {
  // The northern lane is behind these barns. Reach them at their front gates.
  if ((id==='dairy' || id==='sty') && p.y<324) return false;
  return lanes.onPath(p) && gap(p,id) <= (id==='exit' ? 6 : 44);
}
export function nearestStop(p: Point) {
  return farmStops.filter(k=>nearStop(p,k))
    .sort((a,b)=>gap(p,a)-gap(p,b) || distance(p,stops[a].point)-distance(p,stops[b].point))[0] as FarmStop | undefined;
}
