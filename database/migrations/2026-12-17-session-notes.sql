CREATE TABLE IF NOT EXISTS ghi_chu_phien (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id  uuid NOT NULL REFERENCES phien_dang_nhap (id) ON DELETE CASCADE,
  content     text NOT NULL CHECK (char_length(btrim(content)) BETWEEN 1 AND 2000),
  updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS ghi_chu_phien_recent ON ghi_chu_phien (session_id, updated_at DESC);
