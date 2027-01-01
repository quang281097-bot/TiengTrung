'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { Dispatch, ReactNode, SetStateAction } from 'react';
import { usePathname } from 'next/navigation';
import { courseAccessChanged } from '../../data/homeData';
import { useWebSession, type HeaderUser } from './useWebSession';

type SidebarContextType = {
  user: HeaderUser | null;
  userReady: boolean;
  flushUsage: () => Promise<void>;
  lockedSlugs: string[] | null;
  setUser: Dispatch<SetStateAction<HeaderUser | null>>;
  isCollapsed: boolean;
  openSidebar: () => void;
  closeSidebar: () => void;
  pendingHref: string | null;
  beginNavigation: (href: string) => void;
};

const SidebarContext = createContext<SidebarContextType>({
  user: null,
  userReady: false,
  flushUsage: async () => {},
  lockedSlugs: null,
  setUser: () => {},
  isCollapsed: true,
  openSidebar: () => {},
  closeSidebar: () => {},
  pendingHref: null,
  beginNavigation: () => {},
});

export function SidebarProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? '/';
  const { user, setUser, userReady, flushUsage } = useWebSession();
  const [lockedSlugs, setLockedSlugs] = useState<string[] | null>(null);
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const pendingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const userToggledRef = useRef(false);

  useEffect(() => {
    if (userReady && !user && window.innerWidth >= 901 && !userToggledRef.current) setIsCollapsed(false);
  }, [userReady, user]);

  useEffect(() => {
    let controller: AbortController | undefined;
    async function refreshCourses() {
      controller?.abort();
      controller = new AbortController();
      const { signal } = controller;
      try {
        const response = await fetch('/api/courses/access', { cache: 'no-store', signal });
        if (!response.ok) return;
        const data: { lockedSlugs: string[] } = await response.json();
        if (!signal.aborted) setLockedSlugs(data.lockedSlugs);
      } catch {
        // Giữ trạng thái khóa đã xác nhận nếu mất kết nối.
      }
    }
    void refreshCourses();
    window.addEventListener('focus', refreshCourses);
    window.addEventListener('pageshow', refreshCourses);
    window.addEventListener(courseAccessChanged, refreshCourses);
    const timer = pathname === '/learn' || pathname === '/lessons'
      ? window.setInterval(() => { if (!document.hidden) void refreshCourses(); }, 30_000)
      : undefined;
    return () => {
      controller?.abort();
      if (timer !== undefined) window.clearInterval(timer);
      window.removeEventListener('focus', refreshCourses);
      window.removeEventListener('pageshow', refreshCourses);
      window.removeEventListener(courseAccessChanged, refreshCourses);
    };
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (pendingTimer.current) clearTimeout(pendingTimer.current);
    };
  }, []);

  useEffect(() => {
    setPendingHref(null);
  }, [pathname]);

  const beginNavigation = useCallback((href: string) => {
    if (window.matchMedia('(max-width: 860px)').matches) setIsCollapsed(true);
    if (pendingTimer.current) clearTimeout(pendingTimer.current);
    const target = new URL(href, window.location.href);
    if (target.origin !== window.location.origin || target.href === window.location.href) {
      setPendingHref(null);
      return;
    }
    setPendingHref(href);
    // Query-only changes (such as the next lesson) keep the same pathname.
    if (target.pathname === window.location.pathname) {
      pendingTimer.current = setTimeout(() => setPendingHref(null), 1800);
    }
  }, []);

  const openSidebar = useCallback(() => {
    userToggledRef.current = true;
    setIsCollapsed(false);
  }, []);

  const closeSidebar = useCallback(() => {
    userToggledRef.current = true;
    setIsCollapsed(true);
  }, []);

  return (
    <SidebarContext.Provider
      value={{ user, userReady, setUser, flushUsage, lockedSlugs, isCollapsed, openSidebar, closeSidebar, pendingHref, beginNavigation }}
    >
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  return useContext(SidebarContext);
}
