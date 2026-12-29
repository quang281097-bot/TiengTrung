import { actions } from '../gameWords';
import { fruits } from '../shopping';
import { dishes, goods } from './kitchen';
import { artFor } from './model';
import { Pack } from './Pack';
import { DishPlate } from './DishPlate';
import css from './Campaign.module.css';

export const tile = (i: number, cols: number, rows: number) => ({
  backgroundPosition:
    ((i % cols) * 100) / (cols - 1) + '% ' + (Math.floor(i / cols) * 100) / (rows - 1) + '%',
});
export function Product({ name }: { name: string }) {
  const dish =
    name === '珍珠奶茶'
      ? 14
      : name === '拿铁'
        ? 15
        : name === '小美的牛肉面'
          ? 11
          : name === '煎鸡蛋和炒青菜'
            ? 4
            : dishes.slice(0, 14).findIndex((d) => d[1].split('|')[0] === name);
  if (dish >= 0) return <i className={css.dish} style={tile(dish, 4, 4)} />;
  const meal = dishes.findIndex((d, i) => i >= 16 && d[1].split('|')[0] === name);
  if (meal >= 25) return <DishPlate name={name} className={css.dish} />;
  if (meal >= 16)
    return (
      <i
        className={css.dish}
        style={{
          ...tile(meal - 16, 3, 3),
          backgroundImage: "url('/game/market-dishes.webp')",
          backgroundSize: '300% 300%',
        }}
      />
    );
  const fruit = fruits.find((f) => f.text === name);
  if (fruit) return <i className={css.fruit} style={tile(fruit.tile, 3, 2)} />;
  const index = goods[name]?.tile;
  if (goods[name]?.fresh >= 0)
    return (
      <i
        className={css.goods}
        style={{
          ...tile(goods[name].fresh, 5, 5),
          backgroundImage: "url('/game/market-fresh.webp')",
          backgroundSize: '500% 500%',
        }}
      />
    );
  if (index < 16) return <i className={css.goods} style={tile(index, 4, 4)} />;
  if (goods[name]?.extra >= 0) return <i className={css.extraGoods} style={tile(goods[name].extra, 4, 4)} />;
  if (goods[name]?.pantry >= 0) return <i className={css.pantry} style={tile(goods[name].pantry, 5, 4)} />;
  const art = artFor(name);
  return art ? <i className={css.goodItem} style={tile(actions[art].tile, 4, 4)} /> : <Pack name={name} />;
}
