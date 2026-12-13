'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';

import './login.css';

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          mode === 'login'
            ? { username, password }
            : { displayName, email: username, password, confirmPassword },
        ),
      });
      const result = await response.json();

      if (!response.ok) {
        setError(result.error ?? (mode === 'login' ? 'Đăng nhập thất bại.' : 'Đăng ký thất bại.'));
        return;
      }

      router.replace(result.role === 'admin' ? '/practice' : '/dashboard');
      router.refresh();
    } catch {
      setError('Không thể kết nối máy chủ. Vui lòng thử lại.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="auth-screen">
      <div className="auth-layout">
        <aside className="auth-story" aria-label="DoDo Chinese Learning">
          <div className="auth-story-brand">
            <img src="/logo.png" alt="" width={48} height={48} />
            <span>DoDo<span>.</span></span>
          </div>
          <div className="auth-story-art" aria-hidden="true">
            <span className="auth-story-hanzi">学</span>
            <span className="auth-story-seal">中文</span>
          </div>
          <div className="auth-story-copy">
            <p>HỌC MỖI NGÀY, TIẾN XA HƠN</p>
            <h2>Mở lối hành trình<br />tiếng Trung của bạn.</h2>
            <span>Từng bài học nhỏ, từng bước tiến lớn.</span>
          </div>
          <div className="auth-story-footer">
            <span>HSK 1–6</span>
            <i aria-hidden="true" />
            <span>Nghe · Nói · Đọc · Viết</span>
          </div>
        </aside>

        <section className="auth-panel" aria-labelledby="login-title">
          <div className="auth-panel-top">
            <span className="auth-kicker">KHÔNG GIAN HỌC TẬP</span>
            <Link href="/" className="auth-back">Về trang chủ <span aria-hidden="true">↗</span></Link>
          </div>
          <h1 id="login-title">{mode === 'login' ? 'Chào mừng trở lại' : 'Bắt đầu hành trình mới'}</h1>
          <p className="auth-copy">
            {mode === 'login'
              ? 'Đăng nhập để tiếp tục hành trình học tiếng Trung.'
              : 'Tạo tài khoản để lưu tiến độ học tập của bạn.'}
          </p>

          <form className={`auth-form${mode === 'register' ? ' is-register' : ''}`} onSubmit={handleSubmit}>
            {mode === 'register' && (
              <label className="auth-field-name">
                Tên hiển thị
                <input
                  autoComplete="name"
                  name="displayName"
                  required
                  value={displayName}
                  onChange={(event) => setDisplayName(event.target.value)}
                />
              </label>
            )}
            <label className={mode === 'register' ? 'auth-field-email' : undefined}>
              {mode === 'login' ? 'Email hoặc tên đăng nhập' : 'Email'}
              <input
                autoComplete={mode === 'login' ? 'username' : 'email'}
                name={mode === 'login' ? 'username' : 'email'}
                type={mode === 'register' ? 'email' : 'text'}
                required
                value={username}
                onChange={(event) => setUsername(event.target.value)}
              />
            </label>
            <label>
              Mật khẩu
              <input
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                name="password"
                type="password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>
            {mode === 'register' && (
              <label>
                Nhập lại mật khẩu
                <input
                  autoComplete="new-password"
                  name="confirmPassword"
                  type="password"
                  required
                  minLength={6}
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                />
              </label>
            )}
            {error && <p className="auth-error" role="alert">{error}</p>}
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? (mode === 'login' ? 'Đang đăng nhập...' : 'Đang tạo tài khoản...')
                : (mode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản')}
              <span aria-hidden="true">→</span>
            </button>
          </form>
          <p className="auth-privacy">Thông tin của bạn được bảo mật an toàn.</p>
          <div className="auth-mode-switch" aria-label="Chọn thao tác tài khoản">
            <button type="button" className={mode === 'login' ? 'is-active' : ''} onClick={() => { setMode('login'); setError(''); }}>
              Đăng nhập
            </button>
            <button type="button" className={mode === 'register' ? 'is-active' : ''} onClick={() => { setMode('register'); setError(''); }}>
              Đăng ký
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
