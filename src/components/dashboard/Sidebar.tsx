'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';

import { adminNav, courseLevels, examNav, primaryNav, skillNav } from '../../data/homeData';
import type { NavLink } from '../../data/homeData';
import Icon from '../ui/Icon';
import { useSidebar } from './SidebarContext';

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/' || pathname === '/dashboard';
  return pathname === href.split('?')[0];
}

function NavItem({ item, pathname }: { item: NavLink; pathname: string }) {
  const active = isActive(pathname, item.href);
  const { pendingHref, beginNavigation } = useSidebar();
  const pending = pendingHref === item.href;
  return (
    <Link
      href={item.href}
      className={`lx-nav-item${active ? ' is-active' : ''}${pending ? ' is-pending' : ''}`}
      aria-current={active ? 'page' : undefined}
      aria-busy={pending || undefined}
      onClick={() => beginNavigation(item.href)}
    >
      <Icon name={item.icon} />
      <span>{item.label}</span>
    </Link>
  );
}

type CompletedLesson = { courseSlug: string; lessonNumber: number };

function AdminMenu({ pathname }: { pathname: string }) {
  const active = adminNav.some(item => isActive(pathname, item.href));
  const [expanded, setExpanded] = useState<boolean | null>(null);
  const open = expanded ?? active;

  return (
    <nav className="lx-nav lx-admin-nav" aria-label="Quản Trị hệ thống">
      <button
        type="button"
        className={`lx-nav-item lx-nav-toggle${active ? ' is-active' : ''}`}
        aria-expanded={open}
        aria-controls="lx-admin-links"
        onClick={() => setExpanded(!open)}
      >
        <Icon name="settings" />
        <span>Quản Trị hệ thống</span>
        <Icon name="chevron-down" size={16} className="lx-nav-chevron" />
      </button>
      <ul id="lx-admin-links" className="lx-subnav lx-admin-links" hidden={!open}>
        {adminNav.map(item => (
          <li key={item.id}><NavItem pathname={pathname} item={item} /></li>
        ))}
      </ul>
    </nav>
  );
}

function SidebarInner() {
  const pathname = usePathname() ?? '/';
  const searchParams = useSearchParams();
  const [coursesOpen, setCoursesOpen] = useState(true);
  const activeLevel = pathname === '/learn' ? searchParams.get('level') ?? '1' : searchParams.get('level');
  const lessonLevel = pathname === '/learn' ? searchParams.get('level') : null;
  const lessonNumber = pathname === '/learn' ? searchParams.get('lesson') : null;
  const [openLessonLevel, setOpenLessonLevel] = useState<string | null>(null);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(() => new Set());
  const { user, lockedSlugs, isCollapsed, closeSidebar, beginNavigation } = useSidebar();
  const isAdmin = user?.role === 'admin';
  const coursesActive = pathname === '/lessons' || pathname === '/learn';
  const activeLesson = pathname === '/learn' ? lessonNumber ?? '1' : null;

  useEffect(() => {
    if (!lessonLevel || !lessonNumber || !['1', '2', '3', '4'].includes(lessonLevel)) return;
    const parsedLessonNumber = Number(lessonNumber);
    if (!Number.isInteger(parsedLessonNumber) || parsedLessonNumber < 1 || parsedLessonNumber > (courseLevels.find((c) => c.id === `hsk${lessonLevel}`)?.lessons?.length ?? 0)) return;
    if (!isAdmin && (!lockedSlugs || lockedSlugs.includes(`hsk-${lessonLevel}`))) return;

    const secure = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `dodo_recent_lesson=${lessonLevel}-${parsedLessonNumber}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
  }, [lessonLevel, lessonNumber, lockedSlugs, isAdmin]);

  useEffect(() => {
    const controller = new AbortController();
    const loadCompletedLessons = async () => {
      const response = await fetch('/api/courses/progress', {
        cache: 'no-store',
        signal: controller.signal,
      });
      if (response.status === 401) {
        setCompletedLessons(new Set());
        return;
      }
      const result = (await response.json()) as { completedLessons?: unknown; error?: string };
      if (!response.ok) throw new Error(result.error ?? 'Không thể tải tiến độ khóa học.');
      if (!Array.isArray(result.completedLessons)) {
        throw new Error('Dữ liệu tiến độ khóa học không hợp lệ.');
      }
      const completed = result.completedLessons
        .filter(
          (lesson): lesson is CompletedLesson =>
            typeof lesson === 'object'
            && lesson !== null
            && 'courseSlug' in lesson
            && typeof lesson.courseSlug === 'string'
            && 'lessonNumber' in lesson
            && typeof lesson.lessonNumber === 'number',
        )
        .map(({ courseSlug, lessonNumber }) => `${courseSlug}:${lessonNumber}`);
      setCompletedLessons(new Set(completed));
    };

    void loadCompletedLessons().catch((error: unknown) => {
      if (error instanceof Error && error.name === 'AbortError') return;
      console.error('[Sidebar] Không thể tải tiến độ khóa học:', error);
    });

    const handleLessonCompleted = (event: Event) => {
      const detail = (event as CustomEvent<CompletedLesson>).detail;
      if (!detail?.courseSlug || !Number.isInteger(detail.lessonNumber)) return;
      setCompletedLessons((current) => new Set(current).add(`${detail.courseSlug}:${detail.lessonNumber}`));
    };
    window.addEventListener('course-progress-updated', handleLessonCompleted);

    return () => {
      controller.abort();
      window.removeEventListener('course-progress-updated', handleLessonCompleted);
    };
  }, [pathname]);

  return (
    <aside className={`lx-sidebar${isCollapsed ? ' is-collapsed' : ''}`} aria-label="Điều hướng chính">
      <div className="lx-sidebar-header">
        <Link href="/" className="lx-brand">
          <div className="lx-brand-logo-wrap">
            <img src="/logo.png" alt="DoDo logo" className="lx-brand-logo" width={40} height={40} />
          </div>
          <div className="lx-brand-text">
            <span className="lx-brand-name">
              DoDo<span className="lx-brand-dot">.</span>
            </span>
            <span className="lx-brand-tagline">Học mỗi ngày, tiến xa hơn</span>
          </div>
        </Link>
        <button
          type="button"
          className="lx-icon-button lx-sidebar-close-btn"
          onClick={closeSidebar}
          aria-label="Thu gọn menu"
          title="Thu gọn menu"
        >
          <Icon name="panel-left" size={17} />
        </button>
      </div>

      <div className="lx-sidebar-scroll">
        <nav className="lx-nav" aria-label="Điều hướng học tập">
          {primaryNav.map((item) => (
            <NavItem key={item.id} item={item} pathname={pathname} />
          ))}
          <button
            type="button"
            className={`lx-nav-item lx-nav-toggle${coursesActive ? ' is-active' : ''}`}
            aria-expanded={coursesOpen}
            aria-controls="lx-course-levels"
            onClick={() => setCoursesOpen((open) => !open)}
          >
            <Icon name="book" />
            <span>Khoá học</span>
            <Icon name="chevron-down" size={16} className="lx-nav-chevron" />
          </button>

          {coursesOpen && (
            <ul id="lx-course-levels" className="lx-subnav">
              {courseLevels.map((level, index) => {
                const temporarilyLocked = lockedSlugs?.includes(`hsk-${index + 1}`);
                const disabled = level.locked || (temporarilyLocked && !isAdmin);
                const isCurrent =
                  level.id === `hsk${activeLevel}` || (pathname === '/lessons' && activeLevel === null && level.current);
                return (
                  <li key={level.id}>
                    <div className={level.lessons && !disabled ? 'lx-course-level-row' : undefined}>
                      <Link
                        href={level.href}
                        prefetch={false}
                        className={`lx-subnav-item${isCurrent ? ' is-current' : ''}${disabled ? ' is-locked' : ''}`}
                        aria-current={isCurrent ? 'page' : undefined}
                        aria-disabled={disabled || undefined}
                        tabIndex={disabled ? -1 : undefined}
                        onClick={disabled ? (event) => event.preventDefault() : () => beginNavigation(level.href)}
                        title={level.locked ? 'Khóa học đang được biên soạn' : temporarilyLocked ? 'Đang tạm khóa với học viên và khách' : undefined}
                      >
                        <span>{level.label}</span>
                        {level.locked ? (
                          <small className="lx-course-locked"><Icon name="lock" size={12} /> Sắp ra mắt</small>
                        ) : temporarilyLocked ? (
                          <small className="lx-course-locked"><Icon name="lock" size={12} /> Tạm khóa</small>
                        ) : isCurrent ? (
                          <small>Đang học</small>
                        ) : null}
                      </Link>
                      {level.lessons && !disabled && (
                        <button
                          type="button"
                          className={`lx-course-expand${openLessonLevel === level.id ? ' is-open' : ''}`}
                          aria-expanded={openLessonLevel === level.id}
                          aria-controls={`lx-${level.id}-lessons`}
                          aria-label={`${openLessonLevel === level.id ? 'Thu gọn' : 'Mở'} các bài ${level.label}`}
                          onClick={() =>
                            setOpenLessonLevel((openLevel) => (openLevel === level.id ? null : level.id))
                          }
                        >
                          <Icon name="chevron-down" size={14} />
                        </button>
                      )}
                    </div>
                    {level.lessons && !disabled && (
                      <ul
                        id={`lx-${level.id}-lessons`}
                        className="lx-subnav-children"
                        hidden={openLessonLevel !== level.id}
                      >
                        {level.lessons.map((lessonItem) => {
                          const lessonNumber = Number(lessonItem.id.match(/lesson-(\d+)$/)?.[1]);
                          const courseSlug = level.id.replace(/^hsk/, 'hsk-');
                          const isLessonCompleted =
                            Number.isInteger(lessonNumber)
                            && completedLessons.has(`${courseSlug}:${lessonNumber}`);
                          const isLessonCurrent = lessonItem.href.endsWith(`lesson=${activeLesson}`);
                          return (
                            <li key={lessonItem.id}>
                              <Link
                                href={lessonItem.href}
                                prefetch={false}
                                className={`lx-subnav-item lx-subnav-lesson${isLessonCurrent ? ' is-current' : ''}`}
                                aria-current={isLessonCurrent ? 'page' : undefined}
                                onClick={() => beginNavigation(lessonItem.href)}
                              >
                                <span>{lessonItem.label}</span>
                                {isLessonCurrent && !isLessonCompleted && <small>Đang học</small>}
                                {isLessonCompleted && (
                                  <span className="lx-lesson-completed-check" title="Đã hoàn thành" aria-label="Đã hoàn thành">
                                    <Icon name="check" size={14} strokeWidth={2.5} />
                                  </span>
                                )}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          {examNav.map((item) => (
            <NavItem key={item.id} item={item} pathname={pathname} />
          ))}
        </nav>

        <p className="lx-nav-heading lx-nav-heading-next">Luyện kỹ năng</p>
        <nav className="lx-nav" aria-label="Luyện kỹ năng">
          {skillNav.map((item) => (
            <NavItem key={item.id} item={item} pathname={pathname} />
          ))}
        </nav>
      </div>

      <div className="lx-sidebar-foot">
        <div className="lx-motto">
          <p className="lx-motto-kicker">Chậm mà chắc</p>
          <p className="lx-motto-text">Mỗi bài học nhỏ, một bước tiến lớn.</p>
        </div>
        <Link
          href="/settings"
          className="lx-help-link"
          onClick={() => beginNavigation('/settings')}
        >
          Trung tâm trợ giúp
          <Icon name="external" size={13} />
        </Link>
        {isAdmin && <AdminMenu pathname={pathname} />}
      </div>
    </aside>
  );
}

export default function Sidebar() {
  return (
    <Suspense fallback={<aside className="lx-sidebar" aria-label="Điều hướng chính" />}>
      <SidebarInner />
    </Suspense>
  );
}
