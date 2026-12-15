BEGIN;

CREATE TABLE IF NOT EXISTS tien_do_game (
  user_id     uuid PRIMARY KEY REFERENCES nguoi_dung (id) ON DELETE CASCADE,
  save_id     uuid NOT NULL,
  state       jsonb NOT NULL CHECK (jsonb_typeof(state) = 'object'),
  updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS lich_su_vao_game (
  user_id     uuid NOT NULL REFERENCES nguoi_dung (id) ON DELETE CASCADE,
  visit_id    uuid NOT NULL,
  entered_at  timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, visit_id)
);
CREATE INDEX IF NOT EXISTS lich_su_vao_game_user_idx ON lich_su_vao_game (user_id, entered_at DESC);

COMMIT;
