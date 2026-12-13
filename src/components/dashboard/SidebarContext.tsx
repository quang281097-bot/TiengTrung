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

  const openSidebar = useCallback(() => setIsCollapsed(false), []);
  const closeSidebar = useCallback(() => setIsCollapsed(true), []);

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
