-- The public copy stays unchanged while the next edit is under review.
CREATE TABLE IF NOT EXISTS phu_de_luyen_nghe (
  video_id text PRIMARY KEY CHECK (video_id ~ '^[a-zA-Z0-9_-]{11}$'),
  draft jsonb NOT NULL CHECK (jsonb_typeof(draft) = 'object'),
  published jsonb CHECK (jsonb_typeof(published) = 'object'),
  revision integer NOT NULL DEFAULT 1,
  updated_at timestamptz NOT NULL DEFAULT now(),
  published_at timestamptz
);
