'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useEffect, useState } from 'react';

import './login.css';

const googleAuthMessages: Record<string, string> = {
  account_locked: 'Tài khoản đã bị khóa. Vui lòng liên hệ quản trị viên để được hỗ trợ.',
  google_not_configured: 'Google OAuth chưa có GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET và GOOGLE_REDIRECT_URI trong cấu hình máy chủ.',
  google_cancelled: 'Bạn đã hủy đăng nhập Google.',
  google_unverified_email: 'Tài khoản Google cần có email đã xác minh.',
  google_email_in_use: 'Email này đã có tài khoản. Hãy đăng nhập bằng mật khẩu để tiếp tục.',
  google_database_unavailable: 'Dịch vụ tài khoản đang tạm thời không khả dụng.',
  google_failed: 'Không thể xác thực tài khoản Google. Vui lòng thử lại.',
};

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const url = new URL(window.location.href);
    const authError = url.searchParams.get('authError');
    if (!authError) return;

    setError(googleAuthMessages[authError] ?? googleAuthMessages.google_failed);
    url.searchParams.delete('authError');
    window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
  }, []);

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

      router.replace(result.role === 'admin' ? '/practice' : '/');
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
            <img src="/favicon-96x96.png" alt="" width={48} height={48} />
            <span>DoDo<span>.</span></span>
          </div>
          <div className="auth-story-copy">
            <p>HỌC MỖI NGÀY, TIẾN XA HƠN</p>
            <h2>
              <span>Học thêm một ngôn ngữ</span>
              <span>Sống thêm một cuộc đời</span>
            </h2>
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
          <div className="auth-divider"><span>hoặc tiếp tục với</span></div>
          <a className="auth-google-button" href="/api/auth/google">
            <span className="auth-google-mark" aria-hidden="true">G</span>
            {mode === 'login' ? 'Đăng nhập bằng Google' : 'Đăng ký bằng Google'}
          </a>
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
