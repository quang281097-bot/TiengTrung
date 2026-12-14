-- Không thay đổi quyền truy cập của tài khoản đang có.
ALTER TABLE nguoi_dung ADD COLUMN IF NOT EXISTS locked_at timestamptz;
