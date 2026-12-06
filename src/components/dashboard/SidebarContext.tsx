'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

type SidebarContextType = {
  isCollapsed: boolean;
  toggleSidebar: () => void;
  openSidebar: () => void;
  closeSidebar: () => void;
  pendingHref: string | null;
  beginNavigation: (href: string) => void;
};

const SidebarContext = createContext<SidebarContextType>({
  isCollapsed: false,
  toggleSidebar: () => {},
  openSidebar: () => {},
  closeSidebar: () => {},
  pendingHref: null,
  beginNavigation: () => {},
});

export function SidebarProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? '/';
  // Mở menu trái theo mặc định để giao diện có ngữ cảnh điều hướng đầy đủ.
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const pendingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      localStorage.removeItem('lx_sidebar_collapsed');
    } catch {
      // Bỏ qua nếu trình duyệt chặn storage
    }

    return () => {
      if (pendingTimer.current) clearTimeout(pendingTimer.current);
    };
  }, []);

  useEffect(() => {
    setPendingHref(null);
  }, [pathname]);

  const beginNavigation = (href: string) => {
    if (pendingTimer.current) clearTimeout(pendingTimer.current);
    setPendingHref(href);
    pendingTimer.current = setTimeout(() => setPendingHref(null), 1800);
  };

  const toggleSidebar = () => setIsCollapsed((prev) => !prev);
  const openSidebar = () => setIsCollapsed(false);
  const closeSidebar = () => setIsCollapsed(true);

  return (
    <SidebarContext.Provider
      value={{ isCollapsed, toggleSidebar, openSidebar, closeSidebar, pendingHref, beginNavigation }}
    >
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  return useContext(SidebarContext);
}
