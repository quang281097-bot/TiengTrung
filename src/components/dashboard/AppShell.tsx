'use client';

import '../../styles/dashboard.css';
import '../../styles/practice.css';
import '../../styles/reading.css';
import '../../styles/writing.css';
import '../../styles/review.css';
import '../../styles/vocabulary.css';

import { useEffect, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

import { mobileNav } from '../../data/homeData';
import FloatingDictionaryChat from '../vocabulary/FloatingDictionaryChat';
import FloatingNotes from './FloatingNotes';
import MobileBottomNav from './MobileBottomNav';
import { CourseProgressProvider } from './CourseProgress';
import Sidebar from './Sidebar';
import TopHeader from './TopHeader';
import { SidebarProvider, useSidebar } from './SidebarContext';
import SupportProvider from '../support/SupportProvider';
import FloatingSupport from '../support/FloatingSupport';

function FloatingStudyTools() {
  const { user, userReady } = useSidebar();
  const [active, setActive] = useState<'dictionary' | 'notes' | 'support' | null>(null);

  useEffect(() => {
    if (!active) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.isComposing) setActive(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [active]);

  return (
    <div className="lx-dictionary-chat">
      <FloatingSupport
        key={user?.sessionId ?? 'guest'}
        open={active === 'support'}
        setActive={setActive}
      />
      {userReady && (
        <FloatingNotes
          key={user?.sessionId}
          sessionId={user?.sessionId}
          isOpen={active === 'notes'}
          onToggle={() => setActive(active === 'notes' ? null : 'notes')}
        />
      )}
      <FloatingDictionaryChat isOpen={active === 'dictionary'} setActive={setActive} />
    </div>
  );
}

function ShellLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { isCollapsed, beginNavigation } = useSidebar();

  useEffect(() => {
    const reloadOnStaleChunk = (reason: unknown) => {
      const msg = reason instanceof Error ? `${reason.name} ${reason.message}` : String(reason ?? '');
      if (
        msg.includes('ChunkLoadError') ||
        msg.includes('Loading chunk') ||
        msg.includes('Failed to fetch dynamically imported module')
      ) {
        const key = `dodo_chunk_reload_${window.location.pathname}`;
        if (!sessionStorage.getItem(key)) {
          sessionStorage.setItem(key, '1');
          window.location.reload();
        }
      }
    };

    const onError = (event: ErrorEvent) => reloadOnStaleChunk(event.error ?? event.message);
    const onRejection = (event: PromiseRejectionEvent) => reloadOnStaleChunk(event.reason);

    window.addEventListener('error', onError);
    window.addEventListener('unhandledrejection', onRejection);
    return () => {
      window.removeEventListener('error', onError);
      window.removeEventListener('unhandledrejection', onRejection);
    };
  }, []);

  useEffect(() => {
    const handleInternalLinkClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented
        || event.button !== 0
        || event.metaKey
        || event.ctrlKey
        || event.shiftKey
        || event.altKey
      ) return;

      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>('a[href]');
      if (!link || link.target === '_blank' || link.hasAttribute('download')) return;

      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.href === window.location.href) return;

      beginNavigation(`${url.pathname}${url.search}${url.hash}`);
    };

    document.addEventListener('click', handleInternalLinkClick);
    return () => document.removeEventListener('click', handleInternalLinkClick);
  }, [beginNavigation]);

  return (
    <div className={`lx-shell${isCollapsed ? ' is-sidebar-collapsed' : ''}`}>
      <Sidebar />

      <div className="lx-main">
        <TopHeader />
        <main className="lx-content">{children}</main>
      </div>

      <MobileBottomNav items={mobileNav} />
      {pathname !== '/support' && !pathname?.startsWith('/admin/') && <FloatingStudyTools />}
    </div>
  );
}

/** Khung chung (sidebar + thanh trên + điều hướng di động) cho mọi trang học tập. */
export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <CourseProgressProvider>
        <SupportProvider><ShellLayout>{children}</ShellLayout></SupportProvider>
      </CourseProgressProvider>
    </SidebarProvider>
  );
}
