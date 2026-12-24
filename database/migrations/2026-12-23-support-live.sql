BEGIN;

ALTER TABLE phien_dang_nhap ADD COLUMN IF NOT EXISTS support_seen_at timestamptz;

ALTER TABLE tin_nhan_ho_tro
  ADD COLUMN IF NOT EXISTS read_at timestamptz,
  ADD COLUMN IF NOT EXISTS telegram_chat_id bigint,
  ADD COLUMN IF NOT EXISTS telegram_message_id bigint;
CREATE UNIQUE INDEX IF NOT EXISTS support_telegram_key
  ON tin_nhan_ho_tro (telegram_chat_id, telegram_message_id) WHERE telegram_message_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS support_unread_idx
  ON tin_nhan_ho_tro (sender_role, user_id, id) WHERE read_at IS NULL;

ALTER TABLE phan_hoi
  ADD COLUMN IF NOT EXISTS resolved_at timestamptz,
  ADD COLUMN IF NOT EXISTS screenshot bytea CHECK (octet_length(screenshot) <= 524288),
  ADD COLUMN IF NOT EXISTS guest_key text;
CREATE UNIQUE INDEX IF NOT EXISTS feedback_guest_request_key
  ON phan_hoi (request_id) WHERE guest_key IS NOT NULL;
CREATE INDEX IF NOT EXISTS feedback_guest_limit_idx
  ON phan_hoi (guest_key, created_at) WHERE guest_key IS NOT NULL;

COMMIT;
