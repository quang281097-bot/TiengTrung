export const customers = ['林先生', '张阿姨', '陈女士', '李先生', '王女士', '赵叔叔', '刘小姐', '杨先生'];
// Tuple fields are name, price in tenths of a yuan, and the matching artwork on the café sprite sheet.
export const menu: [string, number, number][] = [
  ['草莓蛋糕|Bánh dâu', 160, 0], ['拿铁|Latte', 180, 1], ['巧克力蛋糕|Bánh sô cô la', 170, 2],
  ['橙汁|Nước cam', 100, 3], ['奶茶|Trà sữa', 150, 4], ['柠檬茶|Trà chanh', 120, 5],
  ['浓缩咖啡|Espresso', 120, 6], ['牛角包|Bánh sừng bò', 90, 7],
  ['美式咖啡|Cà phê Mỹ', 140, 6], ['卡布奇诺|Cappuccino', 190, 1], ['摩卡咖啡|Mocha', 200, 1],
  ['红茶|Hồng trà', 100, 5], ['绿茶|Trà xanh', 100, 5], ['乌龙茶|Trà ô long', 130, 5],
  ['芒果汁|Nước xoài', 140, 3], ['百香果茶|Trà chanh dây', 160, 3],
  ['抹茶拿铁|Latte matcha', 220, 1], ['黑糖奶茶|Trà sữa đường đen', 180, 4],
  ['茉莉奶茶|Trà sữa hoa nhài', 160, 4], ['蜜桃茶|Trà đào', 150, 5],
];
export const menuItems = menu.map(([name]) => name);
export const tipSeconds = 10;
export const customerName = (guest: number) => customers[(guest - 1) % customers.length];
