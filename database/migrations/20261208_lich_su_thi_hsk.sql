-- Lưu lịch sử làm đề thi HSK theo tài khoản để đồng bộ xuyên suốt trên mọi thiết bị.
CREATE TABLE IF NOT EXISTS lich_su_thi_hsk (
  id            text PRIMARY KEY,
  user_id       uuid NOT NULL REFERENCES nguoi_dung (id) ON DELETE CASCADE,
  exam_id       text NOT NULL,
  exam_code     text NOT NULL,
  exam_title    text NOT NULL,
  mode          text NOT NULL,
  submitted_at  bigint NOT NULL,
  elapsed_sec   integer NOT NULL DEFAULT 0,
  total_score   integer NOT NULL DEFAULT 0,
  max_score     integer NOT NULL DEFAULT 300,
  passed        boolean NOT NULL DEFAULT false,
  payload       jsonb NOT NULL,
  created_at    timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS lich_su_thi_hsk_user_idx
  ON lich_su_thi_hsk (user_id, submitted_at DESC);
