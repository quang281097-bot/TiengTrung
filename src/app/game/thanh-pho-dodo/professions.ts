import type { Game } from '../life/model';

export const careers = ['cafe','market','farm','fashion'] as const;
export type Career = typeof careers[number];
export type Trade = Exclude<Career,'cafe'>;
export const professions = {
  cafe:{name:'Quán cà phê',zh:'咖啡店',site:'cafe',mentor:'1388',intro:'Học thực đơn, phục vụ khách theo ca rồi mở quán cùng bà Lâm.'},
  market:{name:'Siêu thị',zh:'超市',site:'market',mentor:'633',intro:'Cùng Tiểu Châu soạn hàng, kiểm kho, thu ngân và nhận đơn cho cả phố.'},
  farm:{name:'Nông trại',zh:'农场',site:'park',mentor:'606',intro:'Theo Tiểu Mẫn trồng rau, thả cá, chăn nuôi và bán nông sản theo mùa.'},
  fashion:{name:'Tiệm quần áo',zh:'服装店',site:'fashion',mentor:'1917',intro:'Cùng dì Hứa chọn màu, tìm đúng cỡ, đổi đồ và chuẩn bị bộ sưu tập.'},
} as const;
export function tradeOf(g:Game):Trade|undefined {
  const path=g.dodoMissions50?.path;
  return path && path!=='cafe' && careers.includes(path) ? path : undefined;
}
export const tradeStages:Record<Trade,string[]> = {
  market:['Làm quen các quầy','Soạn hàng theo đơn','Trực quầy thu ngân','Kiểm hàng về kho','Đổi trả và khuyến mãi','Phụ trách đơn tập thể','Quản lý siêu thị'],
  fashion:['Học việc cùng dì Hứa','Chọn đồ theo cỡ','Tư vấn phối màu','Đổi hàng cho khách','Kiểm kho theo mùa','Chuẩn bị buổi diễn','Ra mắt bộ sưu tập'],
  farm:['Vụ rau đầu tiên','Ao cá ven hồ','Chăm sóc đàn gà','Mùa lúa và trái ngọt','Đàn bò và vườn nấm','Từ ruộng ra chợ','Chủ trại ven hồ'],
};
export function tradeRank(g:Game) {
  const trade=tradeOf(g);
  if(!trade) return '';
  const count=g.dodoMissions50!.completed.length;
  return tradeStages[trade][Math.min(6,Math.max(0,Math.floor((count-5)/5)))];
}
export function needsCareer(g:Game) {
  const state=g.dodoMissions50;
  return state?.completed.length===5 && !state.path && !state.active;
}
