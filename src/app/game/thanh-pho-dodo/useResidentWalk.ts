import { useEffect, useRef, useState } from 'react';
import type { Game } from '../life/model';
import type { Point } from '../life/walkMap';
import type { useCityLayout } from './CityMapProvider';
import { locals, localSite } from './seasons';

type Layout=ReturnType<typeof useCityLayout>;
type Walker={point:Point; path:Point[]; wait:number; side:number; site:string};

// Rotate the fixed spots across both sides of town. Keep clear of the
// walkers' scheduled doors without changing the crowd on every animation tick.
export function streetResidents(g: Game, layout: Layout) {
  const visible = new Set(locals.map(person => person.id));
  const doors = locals.map((_, i) => layout.sites[localSite(g, i)]);
  const fixed = Object.entries(layout.residents)
    .filter(([key]) => !visible.has(key))
    .sort(([, a], [, b]) => a.x - b.x);
  fixed.forEach(([key, pt], index) => {
    if (index % 3 !== (g.day - 1) % 3) return;
    if (doors.some(door => door && Math.hypot(pt.x - door.doorX, pt.y - door.doorY) < 96)) return;
    visible.add(key);
  });
  return visible;
}

// Move along the same pavement graph as the player, including custom city maps.
// The hit box and the sprite always use the same coordinate. Freeze a pinned
// resident during an approach so they cannot walk out of a conversation.
export function useResidentWalk(g:Game,layout:Layout,pinned:Set<string>,paused:boolean){
  const cache=useRef<Record<string,Walker>>({});
  const [positions,setPositions]=useState<Record<string,Point>>({});
  useEffect(()=>{
    cache.current={};
    setPositions({});
  },[layout]);
  useEffect(()=>{
    if(paused)return;
    function step(){
      const moved:Record<string,Point>={};
      locals.forEach(({id},index)=>{
        const site=localSite(g,index);
        const door=layout.sites[site];
        if(!door)return;
        const stop=(side:number)=>layout.pavement({x:door.doorX+side*32,y:door.doorY+6});
        const walker=cache.current[id]??={point:stop(-1),path:[],wait:12+index*7,side:-1,site};
        if(pinned.has(id))return;
        if(walker.site!==site || (!walker.path.length && walker.wait--<=0)){
          walker.site=site;
          walker.side*=-1;
          walker.path=layout.routeTo(walker.point,stop(walker.side));
          walker.wait=30+index*6;
        }
        const next=walker.path[0];
        if(!next)return;
        const {x,y}=walker.point;
        const d=Math.hypot(next.x-x,next.y-y);
        if(d<=5){walker.point=next;walker.path.shift()}
        else walker.point={x:x+5*(next.x-x)/d,y:y+5*(next.y-y)/d};
        moved[id]=walker.point;
      });
      if(Object.keys(moved).length)setPositions(old=>({...old,...moved}));
    }
    setPositions(Object.fromEntries(locals.flatMap(({id},i)=>{
      const site=layout.sites[localSite(g,i)];
      return site?[[id,cache.current[id]?.point??layout.pavement({x:site.doorX-32,y:site.doorY+6})]]:[];
    })));
    const timer=window.setInterval(step,100);
    return ()=>window.clearInterval(timer);
  },[g,layout,pinned,paused]);
  return positions;
}
