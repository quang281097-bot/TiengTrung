export const customers = ['林先生', '张阿姨', '陈女士', '李先生'];
export const menuItems = [
  '草莓蛋糕|Bánh dâu',
  '拿铁|Latte',
  '巧克力蛋糕|Bánh sô cô la',
  '橙汁|Nước cam',
  '奶茶|Trà sữa',
  '柠檬茶|Trà chanh',
];
export const tipSeconds = 10;
export const customerName = (guest: number) => customers[(guest - 1) % customers.length];
