'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

type CompletedLesson = { courseSlug: string; lessonNumber: number };
type Progress = {
  status: 'loading' | 'guest' | 'ready' | 'error';
  lessons: ReadonlySet<string>;
};

const initial: Progress = { status: 'loading', lessons: new Set() };
const CourseProgress = createContext(initial);

export function useCourseProgress() {
  return useContext(CourseProgress);
}

export function CourseProgressProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [progress, setProgress] = useState(initial);

  useEffect(() => {
    let controller: AbortController | undefined;
    async function load(keepConfirmed = false) {
      controller?.abort();
      controller = new AbortController();
      const { signal } = controller;
      try {
        const response = await fetch('/api/courses/progress', { cache: 'no-store', signal });
        if (response.status === 401) {
          if (!signal.aborted) setProgress({ status: 'guest', lessons: new Set() });
          return;
        }
        if (!response.ok) throw new Error('Không thể tải tiến độ khóa học.');
        const { completedLessons }: { completedLessons: CompletedLesson[] } = await response.json();
        const lessons = new Set(completedLessons.map(item => `${item.courseSlug}:${item.lessonNumber}`));
        if (!signal.aborted) setProgress({ status: 'ready', lessons });
      } catch {
        if (!signal.aborted) setProgress(current => ({
          status: 'error',
          lessons: keepConfirmed ? current.lessons : new Set(),
        }));
      }
    }

    function refresh() {
      void load();
    }

    function onComplete(event: Event) {
      const item = (event as CustomEvent<CompletedLesson>).detail;
      if (!item?.courseSlug || !Number.isInteger(item.lessonNumber)) return;
      // Không để lần đọc trước khi lưu ghi đè kết quả vừa được xác nhận.
      const key = `${item.courseSlug}:${item.lessonNumber}`;
      setProgress(current => ({
        status: 'ready',
        lessons: new Set(current.lessons).add(key),
      }));
      void load(true);
    }

    refresh();
    window.addEventListener('course-progress-updated', onComplete);
    window.addEventListener('focus', refresh);
    window.addEventListener('pageshow', refresh);
    return () => {
      controller?.abort();
      window.removeEventListener('course-progress-updated', onComplete);
      window.removeEventListener('focus', refresh);
      window.removeEventListener('pageshow', refresh);
    };
  }, [pathname]);

  return <CourseProgress.Provider value={progress}>{children}</CourseProgress.Provider>;
}
