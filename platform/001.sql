CREATE TABLE IF NOT EXISTS creators (
 id text PRIMARY KEY, handle text NOT NULL UNIQUE, name text NOT NULL
);
INSERT INTO creators VALUES('bg','berngames','Bern Games') ON CONFLICT DO NOTHING;
CREATE TABLE IF NOT EXISTS titles (
 id text PRIMARY KEY, creator text NOT NULL REFERENCES creators, levels integer NOT NULL CHECK(levels BETWEEN 1 AND 10000),
 enabled boolean NOT NULL DEFAULT true
);
CREATE TABLE IF NOT EXISTS accounts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), created timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS devices (
 digest text PRIMARY KEY, account uuid NOT NULL REFERENCES accounts, created timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS saves (
 account uuid NOT NULL REFERENCES accounts, game text NOT NULL REFERENCES titles, cleared integer NOT NULL CHECK(cleared>=0),
 updated timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(account,game)
);
CREATE TABLE IF NOT EXISTS link_codes (
 digest text PRIMARY KEY, account uuid NOT NULL REFERENCES accounts, expires timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS link_expiry ON link_codes(expires);
CREATE TABLE IF NOT EXISTS findings (
 id uuid PRIMARY KEY, game text NOT NULL REFERENCES titles, level integer NOT NULL, platform text NOT NULL, build text NOT NULL,
 category text NOT NULL, summary text NOT NULL, created timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS group_findings ON findings(game,category,created DESC);
CREATE TABLE IF NOT EXISTS platform_daily (
 day date NOT NULL DEFAULT current_date, game text NOT NULL REFERENCES titles, platform text NOT NULL,
 plays integer NOT NULL, seconds bigint NOT NULL, viewers integer NOT NULL, PRIMARY KEY(day,game,platform)
);
CREATE TABLE IF NOT EXISTS releases (
 game text NOT NULL REFERENCES titles, version text NOT NULL, released timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(game,version)
);
