-- Giữ nguyên các bộ câu luyện nói đã có. Đoạn mới có thể lưu nháp trước khi đăng.
ALTER TABLE bo_bai_luyen_noi
  ADD COLUMN IF NOT EXISTS is_published boolean NOT NULL DEFAULT true;
