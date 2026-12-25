'use client';

import { useEffect, useRef, useState } from 'react';
import type { ManagedUser, UserList } from '../../lib/adminUsers';
import Icon from '../ui/Icon';
import styles from './UserManager.module.css';

const metrics = [
  { key: 'total', label: 'Tổng tài khoản', icon: 'users' },
  { key: 'learners', label: 'Học viên', icon: 'book' },
  { key: 'admins', label: 'Quản trị viên', icon: 'user' },
  { key: 'locked', label: 'Đã khóa', icon: 'lock' },
] as const;

const dateFormat = new Intl.DateTimeFormat('vi-VN', {
  day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh',
});

function date(value: string) {
  return dateFormat.format(new Date(value));
}

function duration(seconds: number) {
  if (seconds < 60) return `${seconds} giây`;
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds / 60) % 60;
  return [hours && `${hours.toLocaleString('vi-VN')} giờ`, minutes && `${minutes} phút`].filter(Boolean).join(' ');
}

function AccountDialog({ user, dismiss, saved }: {
  user: ManagedUser;
  dismiss: () => void;
  saved: (message: string) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const lock = !user.lockedAt;
  const action = lock ? 'Khóa' : 'Mở khóa';

  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);

  async function confirm() {
    if (saving) return;
    setSaving(true);
    setError('');
    try {
      const response = await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: user.id, locked: lock }),
      });
      if (response.status === 401 || response.status === 403) {
        window.location.replace(response.status === 401 ? '/login' : '/');
        return;
      }
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      saved(`Đã ${lock ? 'khóa' : 'mở khóa'} tài khoản ${user.displayName}.`);
    } catch (e) {
      setError(e instanceof Error && !(e instanceof TypeError) ? e.message : 'Chưa thể cập nhật. Vui lòng thử lại.');
      setSaving(false);
    }
  }

  return (
    <dialog className={styles.dialog} ref={dialog} aria-labelledby="account-title" aria-describedby="account-effect"
      onCancel={(event) => { event.preventDefault(); if (!saving) dismiss(); }}>
      <h2 id="account-title">{action} tài khoản?</h2>
      <div className={styles.person}>
        <strong>{user.displayName}</strong>
        <span>{user.email}</span>
      </div>
      <p id="account-effect">{lock
        ? 'Học viên sẽ bị đăng xuất trên mọi thiết bị và không thể đăng nhập lại cho đến khi được mở khóa. Tiến độ học tập vẫn được giữ nguyên.'
        : 'Học viên có thể đăng nhập lại và tiếp tục học từ tiến độ đã lưu.'}</p>
      {error && <p role="alert" className={styles.error}>{error}</p>}
      <div className={styles.confirm}>
        <button disabled={saving} onClick={dismiss}>Hủy</button>
        <button disabled={saving} className={styles.primary} onClick={confirm}>
          <Icon name={lock ? 'lock' : 'unlock'} size={16} />
          {saving ? 'Đang lưu…' : `${action} tài khoản`}
        </button>
      </div>
    </dialog>
  );
}

export default function UserManager() {
  const [data, setData] = useState<UserList>();
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [refresh, setRefresh] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [target, setTarget] = useState<ManagedUser | null>(null);

  useEffect(() => {
    const refreshOnFocus = () => setRefresh(v => v + 1);
    window.addEventListener('focus', refreshOnFocus);
    return () => window.removeEventListener('focus', refreshOnFocus);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setQuery(search.trim());
      setPage(1);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const params = new URLSearchParams({ q: query, role, status, page: String(page) });
    setLoading(true);
    setError('');
    async function load() {
      try {
        const response = await fetch(`/api/admin/users?${params}`, { cache: 'no-store', signal });
        if (response.status === 401 || response.status === 403) {
          setTarget(null);
          setData(undefined);
          window.location.replace(response.status === 401 ? '/login' : '/');
          return;
        }
        if (!response.ok) throw new Error();
        const result: UserList = await response.json();
        if (!signal.aborted) setData(result);
      } catch {
        if (!signal.aborted) {
          setData(undefined);
          setError('Không tải được dữ liệu người dùng. Hãy thử làm mới.');
        }
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, [query, role, status, page, refresh]);

  const current = data?.page ?? 1;
  const pages = data ? Math.max(1, Math.ceil(data.matched / data.pageSize)) : 1;
  const start = data ? (current - 1) * data.pageSize : 0;
  const busy = loading || search.trim() !== query;
  const filtered = Boolean(search || role || status);

  function clearFilters() {
    setSearch('');
    setQuery('');
    setRole('');
    setStatus('');
    setPage(1);
    setMessage('');
  }

  return (
    <div className={styles.root}>
      <header className={styles.heading}>
        <h1>Quản lý người dùng</h1>
        <button onClick={() => { setMessage(''); setRefresh(v => v + 1); }} disabled={busy}>
          <Icon name="rotate" size={16} /> Làm mới
        </button>
      </header>

      <dl className={styles.metrics} aria-label="Thống kê toàn hệ thống">
        {metrics.map(({ key, label, icon }) => (
          <div key={key} data-kind={key}>
            <dt><Icon name={icon} size={20} />{label}</dt>
            <dd>{data ? data.counts[key].toLocaleString('vi-VN') : '–'}</dd>
          </div>
        ))}
      </dl>

      <section className={styles.panel} aria-label="Danh sách tài khoản">
        <div className={styles.filters}>
          <label className={styles.search}>
            <Icon name="search" size={19} />
            <input type="search" aria-label="Tìm theo tên hoặc email" placeholder="Tìm theo tên hoặc email"
              maxLength={120} value={search} onChange={(e) => { setSearch(e.target.value); setMessage(''); }} />
          </label>
          <select aria-label="Vai trò" value={role} onChange={(e) => { setRole(e.target.value); setPage(1); setMessage(''); }}>
            <option value="">Tất cả vai trò</option>
            <option value="learner">Học viên</option>
            <option value="admin">Quản trị viên</option>
          </select>
          <select aria-label="Trạng thái" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); setMessage(''); }}>
            <option value="">Tất cả trạng thái</option>
            <option value="enabled">Đang mở</option>
            <option value="locked">Đã khóa</option>
          </select>
          {filtered && <button onClick={clearFilters}>Xóa bộ lọc</button>}
        </div>
        {message && <p className={styles.notice} role="status"><Icon name="check" size={18} />{message}</p>}
        {error && <p className={styles.error} role="alert">{error}</p>}
        {!data && loading && <p className={styles.empty} role="status">Đang tải tài khoản…</p>}
        {data && <>
          <table className={styles.table} aria-label="Người dùng" aria-busy={busy}>
            <thead>
              <tr>
                <th scope="col">Người dùng</th>
                <th scope="col">Vai trò</th>
                <th scope="col">Ngày tham gia</th>
                <th scope="col">Lần học gần nhất</th>
                <th scope="col">Thời gian dùng web</th>
                <th scope="col">Trạng thái</th>
                <th scope="col">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {data.users.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className={styles.identity}>
                      <span className={styles.avatar} aria-hidden="true">{Array.from(user.displayName.trim().split(/\s+/).at(-1) || '?')[0].toUpperCase()}</span>
                      <div className={styles.person}><strong>{user.displayName}</strong><span>{user.email}</span></div>
                    </div>
                  </td>
                  <td data-label="Vai trò">{user.role === 'admin' ? 'Quản trị viên' : 'Học viên'}</td>
                  <td data-label="Ngày tham gia">{date(user.createdAt)}</td>
                  <td data-label="Lần học gần nhất">{user.lastStudyDate ? date(user.lastStudyDate) : 'Chưa có'}</td>
                  <td className={styles.usageCell} data-label="Thời gian dùng web">
                    {user.webSeconds ? (
                      <div className={styles.usage}>
                        <strong>Tổng {duration(user.webSeconds)}</strong>
                        <span>Hôm nay {duration(user.todayWebSeconds)}</span>
                      </div>
                    ) : <span className={styles.noUsage}>Chưa ghi nhận</span>}
                  </td>
                  <td data-label="Trạng thái">
                    <span className={styles.badge} data-locked={Boolean(user.lockedAt)}
                      title={user.lockedAt ? `Khóa từ ${date(user.lockedAt)}` : undefined}>
                      {user.lockedAt ? 'Đã khóa' : 'Đang mở'}
                    </span>
                  </td>
                  <td>
                    {user.role === 'learner' ? (
                      <button className={styles.action} data-unlock={Boolean(user.lockedAt)}
                        disabled={busy} onClick={() => setTarget(user)}
                        aria-label={`${user.lockedAt ? 'Mở khóa' : 'Khóa'} ${user.displayName}`}>
                        <Icon name={user.lockedAt ? 'unlock' : 'lock'} size={15} />
                        {user.lockedAt ? 'Mở khóa' : 'Khóa'}
                      </button>
                    ) : <span className={styles.protected} title="Không thể khóa quản trị viên">—</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {data.users.length > 0 && <p className={styles.usageNote}>
            Thời gian dùng web chỉ tính khi trang đang hiển thị và tạm dừng sau 5 phút không tương tác. Ngày tính theo giờ Việt Nam.
          </p>}
          {!data.users.length && <p className={styles.empty} role="status">{busy ? 'Đang tìm…' : 'Không tìm thấy tài khoản phù hợp.'}</p>}
          <footer className={styles.footer}>
            <span aria-live="polite">{busy ? 'Đang cập nhật…' : data.matched ? `${start+1}–${start+data.users.length} trong ${data.matched} tài khoản` : '0 tài khoản'}</span>
            {pages > 1 && <nav aria-label="Phân trang">
              <button aria-label="Trang trước" disabled={busy || current === 1} onClick={() => setPage(current-1)}><Icon name="chevron-left" size={17} /></button>
              {current} / {pages}
              <button aria-label="Trang sau" disabled={busy || current === pages} onClick={() => setPage(current+1)}><Icon name="chevron-right" size={17} /></button>
            </nav>}
          </footer>
        </>}
      </section>
      {target && <AccountDialog user={target} dismiss={() => setTarget(null)} saved={(text) => {
        setTarget(null);
        setMessage(text);
        setRefresh(v => v+1);
      }} />}
    </div>
  );
}
