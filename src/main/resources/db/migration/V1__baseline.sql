-- Baseline schema.
--
-- No domain tables yet: the domain is defined only after customer discovery
-- (see docs/01-discovery.md and docs/02-scope.md). This table exists so that
-- Flyway has a versioned starting point and so the application has a place to
-- record schema-related metadata.
CREATE TABLE app_metadata (
    key        TEXT PRIMARY KEY,
    value      TEXT        NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO app_metadata (key, value)
VALUES ('schema_status', 'baseline');
