'use client';

import { useRef, useState, type ChangeEvent } from 'react';

import '../../styles/profile-avatar.css';

const MAX_FILE_SIZE = 2 * 1024 * 1024;
const ACCEPTED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

export default function ProfileAvatar({
  displayName,
  avatarUrl,
}: {
  displayName: string;
  avatarUrl: string | null;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [currentAvatar, setCurrentAvatar] = useState(avatarUrl);
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [hasError, setHasError] = useState(false);
  const initial = displayName.trim().at(0)?.toUpperCase() ?? '?';

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setMessage('');
    setHasError(false);
    if (!ACCEPTED_TYPES.has(file.type)) {
      setMessage('Chỉ chấp nhận ảnh JPEG, PNG hoặc WebP.');
      setHasError(true);
      event.target.value = '';
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setMessage('Ảnh không được vượt quá 2 MB.');
      setHasError(true);
      event.target.value = '';
      return;
    }

    const formData = new FormData();
    formData.append('image', file);
    setIsUploading(true);

    try {
      const response = await fetch('/api/profile/avatar', { method: 'POST', body: formData });
      const result = await response.json() as { avatarUrl?: unknown; error?: unknown };
      if (!response.ok) {
        setMessage(typeof result.error === 'string' ? result.error : 'Không thể cập nhật ảnh đại diện.');
        setHasError(true);
        return;
      }
      if (typeof result.avatarUrl !== 'string') {
        throw new Error('Phản hồi cập nhật ảnh đại diện không hợp lệ.');
      }

      setCurrentAvatar(result.avatarUrl);
      setMessage('Ảnh đại diện đã được cập nhật.');
      window.dispatchEvent(new CustomEvent('profile-avatar-updated', { detail: result.avatarUrl }));
    } catch (error) {
      console.error('[ProfileAvatar] Không thể tải ảnh đại diện:', error);
      setMessage('Không thể kết nối máy chủ. Vui lòng thử lại.');
      setHasError(true);
    } finally {
      setIsUploading(false);
      event.target.value = '';
    }
  }

  return (
    <section className="profile-avatar-card" aria-label="Ảnh đại diện">
      <div className="profile-avatar-preview" aria-hidden="true">
        {currentAvatar ? <img src={currentAvatar} alt="" /> : <span>{initial}</span>}
      </div>
      <div className="profile-avatar-info">
        <strong>Ảnh đại diện</strong>
        <span>JPG, PNG hoặc WebP · Tối đa 2 MB</span>
        {message && <span className={hasError ? 'profile-avatar-message is-error' : 'profile-avatar-message'} role={hasError ? 'alert' : 'status'}>{message}</span>}
      </div>
      <input
        ref={inputRef}
        className="profile-avatar-input"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        tabIndex={-1}
        aria-hidden="true"
      />
      <button
        type="button"
        className="profile-avatar-button"
        onClick={() => inputRef.current?.click()}
        disabled={isUploading}
        aria-busy={isUploading}
      >
        {isUploading ? 'Đang tải...' : currentAvatar ? 'Đổi ảnh' : 'Tải ảnh lên'}
      </button>
    </section>
  );
}
