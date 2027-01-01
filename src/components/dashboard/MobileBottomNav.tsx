'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import type { NavLink } from '../../data/homeData';
import Icon from '../ui/Icon';
import { useSidebar } from './SidebarContext';

export default function MobileBottomNav({ items }: { items: NavLink[] }) {
  const pathname = usePathname() ?? '/';
  const { pendingHref, beginNavigation } = useSidebar();

  return (
    <nav className="lx-bottomnav" aria-label="Điều hướng di động">
      {items.map((item) => {
        const active = item.href === '/' ? pathname === '/' || pathname === '/dashboard' : pathname === item.href;
        return (
          <Link
            key={item.id}
            href={item.href}
            prefetch={false}
            className={`${active ? 'is-active' : ''}${pendingHref === item.href ? ' is-pending' : ''}`}
            aria-current={active ? 'page' : undefined}
            aria-busy={pendingHref === item.href || undefined}
            onClick={() => beginNavigation(item.href)}
          >
            <Icon name={item.icon} size={19} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
