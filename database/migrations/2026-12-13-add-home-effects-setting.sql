ALTER TABLE cai_dat_nguoi_dung
  ADD COLUMN IF NOT EXISTS home_effects_enabled boolean NOT NULL DEFAULT true;
