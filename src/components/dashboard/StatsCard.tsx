import Link from 'next/link';

import type { HomeStat } from '../../data/homeData';
import Icon from '../ui/Icon';

export default function StatsCard({ stat }: { stat: HomeStat }) {
  const inner = (
    <>
      <div className="lx-stat-top">
        <p className="lx-stat-label">{stat.label}</p>
        <span className={`lx-stat-icon is-tone-${stat.id}${stat.highlight ? ' is-warm' : ''}`}>
          <Icon name={stat.icon} size={17} />
        </span>
      </div>
      <p className="lx-stat-value">
        <strong>{stat.value}</strong>
        <span>{stat.unit}</span>
      </p>
      <p className="lx-stat-hint">{stat.hint}</p>
    </>
  );

  if (stat.href) {
    return (
      <Link href={stat.href} className={`lx-card lx-stat lx-stat-link is-tone-${stat.id}`}>
        {inner}
      </Link>
    );
  }

  return <article className={`lx-card lx-stat is-tone-${stat.id}`}>{inner}</article>;
}
