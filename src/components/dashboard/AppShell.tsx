'use client';

import '../../styles/dashboard.css';
import '../../styles/practice.css';
import '../../styles/reading.css';
import '../../styles/writing.css';
import '../../styles/review.css';
import '../../styles/vocabulary.css';

import { useEffect, type ReactNode } from 'react';

import { mobileNav } from '../../data/homeData';
import FloatingDictionaryChat from '../vocabulary/FloatingDictionaryChat';
import MobileBottomNav from './MobileBottomNav';
import Sidebar from './Sidebar';
import TopHeader from './TopHeader';
import { SidebarProvider, useSidebar } from './SidebarContext';

function ShellLayout({ children }: { children: ReactNode }) {
  const { isCollapsed, closeSidebar } = useSidebar();

  useEffect(() => {
    if (isCollapsed) return;

    const handleOutsidePress = (event: Event) => {
      const rawTarget = event.target;
      const targetEl =
        rawTarget instanceof Element
          ? rawTarget
          : rawTarget instanceof Node
            ? rawTarget.parentElement
            : null;
      if (targetEl?.closest('.lx-sidebar, .lx-toggle-sidebar-btn')) return;
      closeSidebar();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeSidebar();
    };

    document.addEventListener('pointerdown', handleOutsidePress, true);
    document.addEventListener('mousedown', handleOutsidePress, true);
    document.addEventListener('touchstart', handleOutsidePress, { capture: true, passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handleOutsidePress, true);
      document.removeEventListener('mousedown', handleOutsidePress, true);
      document.removeEventListener('touchstart', handleOutsidePress, true);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [closeSidebar, isCollapsed]);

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

  return (
    <div className={`lx-shell${isCollapsed ? ' is-sidebar-collapsed' : ''}`}>
      <Sidebar />

      <div className="lx-main">
        <TopHeader />
        <main className="lx-content">{children}</main>
      </div>

      <MobileBottomNav items={mobileNav} />
      <FloatingDictionaryChat />
    </div>
  );
}

/** Khung chung (sidebar + thanh trên + điều hướng di động) cho mọi trang học tập. */
export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <ShellLayout>{children}</ShellLayout>
    </SidebarProvider>
  );
}
