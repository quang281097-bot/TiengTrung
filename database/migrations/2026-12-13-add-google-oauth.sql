ALTER TABLE nguoi_dung
  ADD COLUMN IF NOT EXISTS google_sub text;

CREATE UNIQUE INDEX IF NOT EXISTS users_google_sub_key
  ON nguoi_dung (google_sub)
  WHERE google_sub IS NOT NULL;
