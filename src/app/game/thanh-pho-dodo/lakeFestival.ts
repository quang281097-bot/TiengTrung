import type { Game } from '../life/model';
import { produce } from './farmProduce';

export const feastMeals = ['玉米鸡蛋饼','奶酪鸡蛋吐司'] as const;
export type FeastMeal = typeof feastMeals[number];
export const feastGoods = [['carrot',2],['corn',2],['apple',1],['orange',1]] as const;
export const deliverySite = (meal?:FeastMeal) => meal===feastMeals[1] ? 'clinic' : 'school';
export const festivalStops = {
  41: {spot:'pond', label:'Nhặt chuông', detail:'Bên mép ao có chiếc chuông xe. Sợi dây màu xanh vẫn còn nguyên ba nút thắt.', receipt:'Đã cất chiếc chuông vào sổ manh mối.'},
  45: {spot:'orchard', label:'Tìm lại xe hàng', detail:'Dưới mái che có chiếc xe với một sợi dây xanh bị đứt. Thùng số 8 vẫn còn niêm phong hình lá.', receipt:'Đã tìm thấy xe và thùng hạt giống nguyên vẹn.'},
  46: {spot:'barn', label:'Đóng giỏ tặng bà', detail:'Lấy đúng sáu món từ kho trại. Giỏ quà này dành riêng cho bữa tiệc.', receipt:'Đã đóng giỏ quà và chuyển sáu món ra khỏi kho.'},
} as const;
export function festivalJob(g:Game) {
  const run=g.dodoMissions50?.active;
  if (!run || run.step!==1 || run.collected || (run.id!==41 && run.id!==45 && run.id!==46)) return;
  const job=festivalStops[run.id];
  const goods=run.id===46 ? feastGoods.map(([item,count])=>({
    item, count, have:g.dodoWorld?.farm?.barn[item] ?? 0, name:produce[item].name.split('|')[1],
  })) : [];
  return {...job, id:run.id, goods, ready:goods.every(line=>line.have>=line.count)};
}
