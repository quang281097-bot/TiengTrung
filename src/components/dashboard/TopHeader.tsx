'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { adminNav, pageTitles } from '../../data/homeData';
import Icon from '../ui/Icon';
import { useSidebar } from './SidebarContext';

function getInitial(name: string) {
  const trimmed = name.trim();
  if (!trimmed) return 'H';
  const parts = trimmed.split(/\s+/);
  return parts[parts.length - 1][0]?.toUpperCase() ?? 'H';
}

export default function TopHeader() {
  const pathname = usePathname() ?? '/';
  const router = useRouter();
  const { user, setUser, isCollapsed, openSidebar, closeSidebar, pendingHref, beginNavigation } = useSidebar();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    const handleAvatarUpdate = (event: Event) => {
      const avatarUrl = (event as CustomEvent<string>).detail;
      if (typeof avatarUrl === 'string') {
        setUser((current) => current ? { ...current, avatarUrl } : current);
      }
    };

    window.addEventListener('profile-avatar-updated', handleAvatarUpdate);
    return () => window.removeEventListener('profile-avatar-updated', handleAvatarUpdate);
  }, [setUser]);

  async function handleLogout() {
    setIsLoggingOut(true);
    try {
      const response = await fetch('/api/auth/logout', { method: 'POST' });
      if (!response.ok) return;
      setUser(null);
      router.replace('/login');
      router.refresh();
    } catch {
      return;
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <header className="lx-topbar">
      {pendingHref && (
        <div className="lx-loading-overlay" role="status" aria-label="Đang tải trang">
          <span className="lx-loading-spinner" aria-hidden="true" />
        </div>
      )}
      <div className="lx-topbar-left">
        <button
          type="button"
          className="lx-icon-button lx-toggle-sidebar-btn"
          onClick={isCollapsed ? openSidebar : closeSidebar}
          aria-expanded={!isCollapsed}
          aria-label={isCollapsed ? 'Mở thanh menu bên trái' : 'Thu gọn thanh menu bên trái'}
          title={isCollapsed ? 'Mở menu' : 'Thu gọn menu'}
        >
          <Icon name="panel-left" size={18} />
        </button>

        <Link href="/" className={`lx-topbar-brand${isCollapsed ? ' is-visible' : ''}`}>
          <img src="/logo.png" alt="DoDo logo" className="lx-topbar-logo" width={26} height={26} />
          <span>DoDo<span className="lx-brand-dot">.</span></span>
        </Link>

        <span className="lx-topbar-divider" aria-hidden="true" />

        <nav className="lx-breadcrumb" aria-label="Trang hiện tại">
          <strong aria-current="page">{pageTitles[pathname] ?? 'Trang chủ'}</strong>
        </nav>
      </div>

      <div className="lx-topbar-right">
        <div className="lx-bell-wrap">
          <button
            type="button"
            className="lx-icon-button lx-topbar-bell"
            aria-label="Thông báo"
            title="Thông báo"
            aria-expanded={bellOpen}
            onClick={() => setBellOpen((prev) => !prev)}
          >
            <Icon name="bell" size={17} />
            <span className="lx-bell-dot" aria-hidden="true" />
          </button>
          {bellOpen && (
            <div className="lx-bell-popover" role="dialog" aria-label="Thông báo học tập">
              <div className="lx-bell-popover-head">
                <strong>Thông báo</strong>
                <button type="button" onClick={() => setBellOpen(false)}>
                  Đóng
                </button>
              </div>
              <ul className="lx-bell-list">
                <li>
                  <Link href="/review" onClick={() => setBellOpen(false)}>
                    <strong>Sổ tay HSK 1–9 đã sẵn sàng</strong>
                    <span>11.462 từ vựng kèm Quiz, Phát âm, Tập viết và Flashcard.</span>
                  </Link>
                </li>
                <li>
                  <Link href="/writing" onClick={() => setBellOpen(false)}>
                    <strong>Luyện chữ Hán A4</strong>
                    <span>Tạo phiếu tập viết theo thứ tự nét bút chuẩn.</span>
                  </Link>
                </li>
                <li>
                  <Link href="/practice" onClick={() => setBellOpen(false)}>
                    <strong>Mục tiêu học hôm nay</strong>
                    <span>Dành 15–30 phút luyện đọc hoặc ôn từ để giữ chuỗi Streak!</span>
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </div>

        {user ? (
          <div className="lx-user-wrap">
            <button
              type="button"
              className="lx-user"
              aria-label={`Mở menu tài khoản của ${user.displayName}`}
              aria-expanded={userMenuOpen}
              onClick={() => setUserMenuOpen((open) => !open)}
            >
              <span className="lx-user-avatar" aria-hidden="true">
                {user.avatarUrl
                  ? <img src={user.avatarUrl} alt="" />
                  : getInitial(user.displayName)}
              </span>
              <span className="lx-user-info">
                <span className="lx-user-name">{user.displayName}</span>
                <span className="lx-user-role">{user.role === 'admin' ? 'Quản trị viên' : 'Học viên'}</span>
              </span>
              <Icon name="chevron-down" size={14} />
            </button>
            {userMenuOpen && (
              <div className="lx-user-popover" role="menu" aria-label="Menu tài khoản">
                {user.role === 'admin' && adminNav.map(item => (
                  <Link
                    key={item.id}
                    href={item.href}
                    role="menuitem"
                    onClick={() => {
                      setUserMenuOpen(false);
                      if (pathname !== item.href) beginNavigation(item.href);
                    }}
                  >
                    <Icon name={item.icon} size={16} />
                    <span>{item.label}</span>
                  </Link>
                ))}
                <Link
                  href="/profile"
                  role="menuitem"
                  onClick={() => {
                    setUserMenuOpen(false);
                    beginNavigation('/profile');
                  }}
                >
                  <Icon name="user" size={16} />
                  <span>Hồ sơ cá nhân</span>
                </Link>
                <Link
                  href="/settings"
                  role="menuitem"
                  onClick={() => {
                    setUserMenuOpen(false);
                    beginNavigation('/settings');
                  }}
                >
                  <Icon name="settings" size={16} />
                  <span>Cài đặt</span>
                </Link>
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                >
                  <Icon name="logout" size={16} />
                  <span>{isLoggingOut ? 'Đang thoát...' : 'Đăng xuất'}</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link href="/login" className="lx-auth-button lx-auth-login">
            Đăng nhập
          </Link>
        )}
      </div>
    </header>
  );
}
