'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { activeCourseLevels, courseAccessChanged } from '../../data/homeData';
import type { CourseLock } from '../../lib/courseAccess';
import Icon from '../ui/Icon';
import styles from './CourseManager.module.css';
import theme from './UserManager.module.css';

const api = '/api/admin/courses';

type PendingChange = { slug: string; label: string; locked: boolean };

function ConfirmChange({ pending, onCancel, onSaved }: {
  pending: PendingChange;
  onCancel: () => void;
  onSaved: (course: CourseLock) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const act = pending.locked ? 'Khóa' : 'Mở khóa';

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  async function save() {
    if (saving) return;
    setSaving(true);
    setError('');
    try {
      const response = await fetch(api, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug: pending.slug, locked: pending.locked }),
      });
      if (response.status === 401) return window.location.replace('/login');
      const result = await response.json();
      if (!response.ok) {
        setError(result.error ?? 'Chưa lưu được trạng thái khóa học.');
        return;
      }
      onSaved(result.course);
    } catch {
      setError('Chưa lưu được trạng thái khóa học. Hãy thử lại.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <dialog className={theme.dialog} ref={dialog} aria-labelledby="course-lock-title"
      onCancel={event => { event.preventDefault(); if (!saving) onCancel(); }}>
      <h2 id="course-lock-title">{act} {pending.label}?</h2>
      <p className={styles.confirmCopy}>{pending.locked
        ? 'Học viên và khách sẽ không thể vào các bài học của cấp này. Admin vẫn xem được và tiến độ học tập vẫn được lưu.'
        : 'Học viên và khách sẽ truy cập lại được các bài học của cấp này.'}</p>
      {error && <p role="alert" className={theme.error}>{error}</p>}
      <div className={theme.confirm}>
        <button type="button" disabled={saving} onClick={onCancel}>Hủy</button>
        <button type="button" className={theme.primary} disabled={saving} onClick={save}>
          <Icon name={pending.locked ? 'lock' : 'unlock'} size={16} />{saving ? 'Đang lưu…' : act}
        </button>
      </div>
    </dialog>
  );
}

export default function CourseManager() {
  const [courses, setCourses] = useState<CourseLock[] | null>(null);
  const [pending, setPending] = useState<PendingChange | null>(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      setError('');
      try {
        const response = await fetch(api, { cache: 'no-store', signal: controller.signal });
        if (response.status === 401 || response.status === 403) {
          window.location.replace(response.status === 401 ? '/login' : '/');
          return;
        }
        const result = await response.json();
        if (!response.ok) {
          setError(result.error ?? 'Không tải được trạng thái khóa học.');
          return;
        }
        if (!controller.signal.aborted) setCourses(result.courses);
      } catch {
        if (!controller.signal.aborted) setError('Không tải được trạng thái khóa học. Hãy thử lại.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, [reload]);

  function apply(course: CourseLock) {
    setCourses(current => current?.map(row => row.slug === course.slug ? course : row) ?? [course]);
    if (pending) setMessage(`Đã ${course.lockedAt ? 'khóa' : 'mở khóa'} ${pending.label}.`);
    setPending(null);
    window.dispatchEvent(new Event(courseAccessChanged));
    setReload(version => version + 1);
  }

  return <div className={theme.root}>
    <header className={theme.heading}>
      <h1>Quản lý khóa học</h1>
      <button type="button" disabled={loading || Boolean(pending)} onClick={() => setReload(version => version + 1)}>
        <Icon name="rotate" size={16} /> Làm mới
      </button>
    </header>
    <p className={styles.description}>Tạm khóa hoặc mở lại quyền học theo từng cấp HSK.</p>
    {message && <p role="status" className={theme.notice}><Icon name="check" size={18} />{message}</p>}
    {error && <p role="alert" className={theme.error}>{error}</p>}
    <section className={theme.panel} aria-label="Quyền truy cập khóa học" aria-busy={loading}>
      {!courses && loading && <p className={theme.empty}>Đang tải khóa học…</p>}
      {courses && <ul className={styles.list}>
        {activeCourseLevels.map(item => {
          const course = courses.find(row => row.slug === item.slug);
          const locked = Boolean(course?.lockedAt);
          const action = locked ? 'Mở khóa' : 'Khóa';
          return <li key={item.slug} className={styles.row}>
            <div className={styles.identity}>
              <span className={styles.icon}><Icon name="book" size={20} /></span>
              <div>
                <h2>{item.label}</h2>
                <p>{item.lessonCount} bài học</p>
              </div>
            </div>
            <span className={theme.badge} data-locked={locked}>
              {course ? locked ? 'Tạm khóa' : 'Đang mở' : 'Chưa có dữ liệu'}
            </span>
            <div className={styles.actions}>
              <Link href={item.href} prefetch={false}>Xem khóa</Link>
              <button type="button" className={styles.action} data-unlock={locked}
                aria-label={`${action} ${item.label}`} disabled={loading || Boolean(pending) || !course || Boolean(error)}
                onClick={() => { setMessage(''); setPending({ slug: item.slug, label: item.label, locked: !locked }); }}>
                <Icon name={locked ? 'unlock' : 'lock'} size={15} /> {action}
              </button>
            </div>
          </li>;
        })}
      </ul>}
    </section>
    {pending && <ConfirmChange pending={pending} onCancel={() => setPending(null)} onSaved={apply} />}
  </div>;
}
