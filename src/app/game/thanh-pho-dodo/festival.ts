// One puzzle for each festival week. Derive both UI and validation from the game day.
const colors=['粉色','蓝色','黄色','紫色'];
const bouquets=['021','132','310','203'];
const verses=[
  ['今晚','我们','一起','赏月'],
  ['小猫','在','树下','睡觉'],
  ['月亮','照亮','了','小路'],
  ['奶奶','给我','做了','月饼'],
];
// The time word may also follow the subject, so both orders are correct Chinese.
const alsoRight=['我们今晚一起赏月。'];
const translations=['Tối nay chúng mình cùng ngắm trăng.','Mèo con ngủ dưới gốc cây.',
  'Ánh trăng soi sáng con đường.','Bà làm bánh trung thu cho mình.'];
const numbers=['零','一','二','三','四','五','六','七','八'];
const orders=[[2,0,3,1],[3,1,0,2],[1,3,2,0],[2,1,3,0]];

export function festivalPuzzle(day:number) {
  const season=Math.floor((day-1)%112/28);
  const week=Math.floor((day-1)%28/7);
  if(season===0){
    const recipe=bouquets[week];
    return {kind:'flowers' as const,recipe,zh:'请按顺序插花。'+Array.from(recipe,n=>colors[+n]).join('、')+'。',
      vi:'Cắm ba bông theo đúng thứ tự màu.'};
  }
  if(season===1){
    const weight=week+4;
    return {kind:'fish' as const,weight,zh:'我要三条鱼，一共'+numbers[weight]+'公斤。',vi:'Cân đúng ba con cá, tổng cộng '+weight+' kg.'};
  }
  if(season===2){
    const line=verses[week];
    return {kind:'moon' as const,tiles:orders[week].map(i=>line[i]),zh:line.join('')+'。',vi:translations[week]};
  }
  return {kind:'fire' as const,start:[0b0100,0b1010,0b1000,0b0101][week],
    zh:'请点亮所有的灯。',vi:'Thắp sáng cả bốn đèn. Chạm một đèn để đổi trạng thái của nó và các đèn sát bên.'};
}
export type FestivalPuzzle=ReturnType<typeof festivalPuzzle>;
export function lights(start:number,presses:string){
  let mask=start;
  for(const key of presses)mask^=[3,7,14,12][+key];
  return mask;
}
export function festivalSolved(p:FestivalPuzzle,input:string){
  if(!/^[0-3]{1,12}$/.test(input))return false;
  switch(p.kind){
    case 'flowers':return input===p.recipe;
    case 'fish':return /^[0-2]{3}$/.test(input) && Array.from(input,n=>+n+1).reduce((a,b)=>a+b)===p.weight;
    case 'moon':{
      const line=Array.from(input,n=>p.tiles[+n]).join('')+'。';
      return input.length===4 && (line===p.zh || alsoRight.includes(line));
    }
    case 'fire':return lights(p.start,input)===15;
  }
}
