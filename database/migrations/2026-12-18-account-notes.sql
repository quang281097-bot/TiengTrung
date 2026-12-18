BEGIN;

-- Keep every note's id, content and timestamp. If a session cannot be
-- resolved, SET NOT NULL aborts the entire migration.
DO $$
BEGIN
  IF to_regclass('ghi_chu_phien') IS NOT NULL AND to_regclass('ghi_chu_tai_khoan') IS NULL THEN
    ALTER TABLE ghi_chu_phien RENAME TO ghi_chu_tai_khoan;
    ALTER TABLE ghi_chu_tai_khoan ADD COLUMN user_id uuid REFERENCES nguoi_dung (id) ON DELETE CASCADE;
    UPDATE ghi_chu_tai_khoan n SET user_id = s.user_id
    FROM phien_dang_nhap s WHERE s.id = n.session_id;
    ALTER TABLE ghi_chu_tai_khoan ALTER COLUMN user_id SET NOT NULL;
    ALTER TABLE ghi_chu_tai_khoan DROP COLUMN session_id;
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS ghi_chu_tai_khoan (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     uuid NOT NULL REFERENCES nguoi_dung (id) ON DELETE CASCADE,
  content     text NOT NULL CHECK (char_length(btrim(content)) BETWEEN 1 AND 2000),
  updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS ghi_chu_tai_khoan_recent ON ghi_chu_tai_khoan (user_id, updated_at DESC);

COMMIT;
