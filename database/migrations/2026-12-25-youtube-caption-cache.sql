-- Rebuildable cache of public YouTube captions. Reviewed lessons stay in phu_de_luyen_nghe.
CREATE TABLE IF NOT EXISTS phu_de_youtube (
  video_id text PRIMARY KEY CHECK (video_id ~ '^[a-zA-Z0-9_-]{11}$'),
  title text NOT NULL,
  channel_title text NOT NULL DEFAULT '',
  duration_seconds integer NOT NULL DEFAULT 0,
  caption_language text NOT NULL,
  cues jsonb NOT NULL CHECK (jsonb_typeof(cues) = 'array'),
  meanings jsonb NOT NULL DEFAULT '{}' CHECK (jsonb_typeof(meanings) = 'object'),
  fetched_at timestamptz NOT NULL DEFAULT now()
);
