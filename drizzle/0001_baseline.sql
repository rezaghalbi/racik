-- Baseline schema (dipindahkan dari Flyway V1 lama).
--
-- Belum ada tabel domain: domain baru didefinisikan setelah build pertama
-- direview (lihat docs/02-scope.md dan docs/09-ux-flows.md). Tabel ini ada
-- supaya migrasi punya titik awal bernomor dan aplikasi punya tempat mencatat
-- metadata skema.
CREATE TABLE app_metadata (
    key        TEXT PRIMARY KEY,
    value      TEXT        NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO app_metadata (key, value)
VALUES ('schema_status', 'baseline');
