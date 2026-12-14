'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { Dispatch, ReactNode, SetStateAction } from 'react';
import { usePathname } from 'next/navigation';
import type { SessionUser } from '../../lib/auth';

type HeaderUser = Pick<SessionUser, 'displayName' | 'role' | 'avatarUrl'>;

type SidebarContextType = {
  user: HeaderUser | null;
  setUser: Dispatch<SetStateAction<HeaderUser | null>>;
  isCollapsed: boolean;
  openSidebar: () => void;
  closeSidebar: () => void;
  pendingHref: string | null;
  beginNavigation: (href: string) => void;
};

const SidebarContext = createContext<SidebarContextType>({
  user: null,
  setUser: () => {},
  isCollapsed: true,
  openSidebar: () => {},
  closeSidebar: () => {},
  pendingHref: null,
  beginNavigation: () => {},
});

export function SidebarProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? '/';
  const [user, setUser] = useState<HeaderUser | null>(null);
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const pendingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const userToggledRef = useRef(false);

  useEffect(() => {
    let controller: AbortController | undefined;
    async function refreshUser() {
      controller?.abort();
      controller = new AbortController();
      const { signal } = controller;
      try {
        const response = await fetch('/api/auth/me', { cache: 'no-store', signal });
        const data = response.ok ? await response.json() : null;
        if (signal.aborted) return;
        setUser(data?.user ?? null);
        if (window.innerWidth >= 901 && !userToggledRef.current && !data?.user) setIsCollapsed(false);
      } catch {
        if (!signal.aborted) setUser(null);
      }
    }
    void refreshUser();
    window.addEventListener('focus', refreshUser);
    return () => {
      controller?.abort();
      window.removeEventListener('focus', refreshUser);
    };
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
    if (window.matchMedia('(max-width: 860px)').matches) setIsCollapsed(true);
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
      value={{ user, setUser, isCollapsed, openSidebar, closeSidebar, pendingHref, beginNavigation }}
    >
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  return useContext(SidebarContext);
}
