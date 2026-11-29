BEGIN;

CREATE TABLE IF NOT EXISTS tien_do_bai_hsk1 (
  user_id        uuid NOT NULL REFERENCES nguoi_dung (id) ON DELETE CASCADE,
  lesson_number  smallint NOT NULL CHECK (lesson_number BETWEEN 1 AND 15),
  completed_at   timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, lesson_number)
);

CREATE TABLE IF NOT EXISTS bai_tap_hsk1 (
  id                    bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  lesson_number         smallint NOT NULL CHECK (lesson_number BETWEEN 1 AND 15),
  prompt_vi             text NOT NULL CHECK (length(trim(prompt_vi)) BETWEEN 1 AND 500),
  options_zh            jsonb NOT NULL CHECK (
                          jsonb_typeof(options_zh) = 'array'
                          AND jsonb_array_length(options_zh) BETWEEN 2 AND 6
                        ),
  correct_option_index  smallint NOT NULL CHECK (correct_option_index BETWEEN 0 AND 5),
  is_published          boolean NOT NULL DEFAULT false,
  created_by            uuid NOT NULL REFERENCES nguoi_dung (id),
  created_at            timestamptz NOT NULL DEFAULT now(),
  CHECK (correct_option_index < jsonb_array_length(options_zh))
);

CREATE INDEX IF NOT EXISTS hsk1_exercises_lesson_published_idx
  ON bai_tap_hsk1 (lesson_number, is_published, created_at DESC);

COMMIT;
