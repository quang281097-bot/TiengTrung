BEGIN;

ALTER TABLE phan_hoi
  ADD COLUMN IF NOT EXISTS category text NOT NULL DEFAULT 'other'
    CHECK (category IN ('content', 'bug', 'suggestion', 'other')),
  ADD COLUMN IF NOT EXISTS request_id uuid;
CREATE UNIQUE INDEX IF NOT EXISTS phan_hoi_request_key ON phan_hoi (user_id, request_id);
CREATE INDEX IF NOT EXISTS phan_hoi_category_id_idx ON phan_hoi (category, id DESC);

CREATE TABLE IF NOT EXISTS tin_nhan_ho_tro (
  id           bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id      uuid NOT NULL REFERENCES nguoi_dung (id) ON DELETE CASCADE,
  sender_role  text NOT NULL CHECK (sender_role IN ('learner', 'admin')),
  request_id   uuid NOT NULL,
  message      text NOT NULL CHECK (char_length(btrim(message)) BETWEEN 1 AND 2000),
  created_at   timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, request_id)
);
CREATE INDEX IF NOT EXISTS tin_nhan_ho_tro_user_id_idx ON tin_nhan_ho_tro (user_id, id DESC);

COMMIT;
