CREATE TABLE IF NOT EXISTS config (
  key   text PRIMARY KEY,
  value jsonb NOT NULL
);

INSERT INTO config (key, value) VALUES
  ('app.name', '{"service":"dernier-metro-api"}')
ON CONFLICT (key) DO NOTHING;

INSERT INTO config (key, value) VALUES
  ('metro.defaults', '{"line":"M1","headwayMin":3,"tz":"Europe/Paris"}')
ON CONFLICT (key) DO NOTHING;   