'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

type SidebarContextType = {
  isCollapsed: boolean;
  openSidebar: () => void;
  closeSidebar: () => void;
  pendingHref: string | null;
  beginNavigation: (href: string) => void;
};

const SidebarContext = createContext<SidebarContextType>({
  isCollapsed: true,
  openSidebar: () => {},
  closeSidebar: () => {},
  pendingHref: null,
  beginNavigation: () => {},
});

export function SidebarProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? '/';
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const pendingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const userToggledRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth < 901) return;
    const controller = new AbortController();
    fetch('/api/auth/me', { cache: 'no-store', signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!userToggledRef.current && !data?.user) {
          setIsCollapsed(false);
        }
      })
      .catch(() => {
        if (!userToggledRef.current) {
          setIsCollapsed(false);
        }
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    return () => {
      if (pendingTimer.current) clearTimeout(pendingTimer.current);
    };
  }, []);

  useEffect(() => {
    setPendingHref(null);
  }, [pathname]);

  const beginNavigation = useCallback((href: string) => {
    if (pendingTimer.current) clearTimeout(pendingTimer.current);
    setPendingHref(href);
    pendingTimer.current = setTimeout(() => setPendingHref(null), 1800);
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
      value={{ isCollapsed, openSidebar, closeSidebar, pendingHref, beginNavigation }}
    >
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  return useContext(SidebarContext);
}
