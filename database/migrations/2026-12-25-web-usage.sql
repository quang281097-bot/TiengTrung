-- Tổng số giây và mốc cuối đã tính trong ngày theo giờ Việt Nam.
CREATE TABLE IF NOT EXISTS thoi_gian_su_dung_web (
  user_id     uuid NOT NULL REFERENCES nguoi_dung (id) ON DELETE CASCADE,
  day         date NOT NULL,
  seconds     integer NOT NULL CHECK (seconds BETWEEN 1 AND last_second),
  last_second integer NOT NULL CHECK (last_second BETWEEN 1 AND 86400),
  PRIMARY KEY (user_id, day)
);
