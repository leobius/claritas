-- Datas em milissegundos desde 1970, UTC. BEGIN e END dos gatilhos ficam em maiúsculas: em minúsculas o D1 remoto recusa.

CREATE TABLE people (
  id TEXT PRIMARY KEY,
  firebase_uid TEXT NOT NULL UNIQUE,
  uid_hmac TEXT NOT NULL,
  name TEXT NOT NULL,
  age_checked_at INTEGER NOT NULL,
  terms_version INTEGER NOT NULL,
  terms_accepted_at INTEGER NOT NULL,
  faith_consent_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL
) STRICT, WITHOUT ROWID;

-- O que sobrevive à exclusão da conta, sem ligação com ela: a suspensão, enquanto durar, e, até a faxina seguinte,
-- a hora em que a conta foi apagada e as contagens do dia. Sem linha aqui, nada foi gasto e não há suspensão.
-- email_hmac só existe em quem está suspenso, para a pessoa não voltar com o mesmo e-mail em outro uid.
CREATE TABLE marks (
  uid_hmac TEXT PRIMARY KEY,
  email_hmac TEXT,
  suspended_at INTEGER,
  deleted_at INTEGER,
  usage_day TEXT NOT NULL DEFAULT '',
  intentions_today INTEGER NOT NULL DEFAULT 0,
  comments_today INTEGER NOT NULL DEFAULT 0,
  writes_today INTEGER NOT NULL DEFAULT 0,
  CHECK (email_hmac IS NULL OR suspended_at IS NOT NULL)
) STRICT, WITHOUT ROWID;

CREATE INDEX marks_by_email ON marks (email_hmac) WHERE email_hmac IS NOT NULL;

CREATE TABLE daily_totals (
  day TEXT PRIMARY KEY,
  new_people INTEGER NOT NULL
) STRICT, WITHOUT ROWID;

CREATE TABLE copies (
  person_id TEXT PRIMARY KEY REFERENCES people (id) ON DELETE CASCADE,
  version INTEGER NOT NULL,
  saved_at INTEGER NOT NULL,
  data TEXT NOT NULL
) STRICT;

CREATE TABLE intentions (
  id TEXT PRIMARY KEY,
  person_id TEXT NOT NULL REFERENCES people (id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  is_anonymous INTEGER NOT NULL CHECK (is_anonymous IN (0, 1)),
  created_at INTEGER NOT NULL,
  hearts INTEGER NOT NULL DEFAULT 0,
  prayers INTEGER NOT NULL DEFAULT 0,
  comments INTEGER NOT NULL DEFAULT 0
) STRICT, WITHOUT ROWID;

CREATE INDEX intentions_by_date ON intentions (created_at, id);
CREATE INDEX intentions_by_person ON intentions (person_id, created_at, id);

CREATE TABLE reactions (
  intention_id TEXT NOT NULL REFERENCES intentions (id) ON DELETE CASCADE,
  person_id TEXT NOT NULL REFERENCES people (id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('coracao', 'rezei')),
  PRIMARY KEY (intention_id, person_id, kind)
) STRICT, WITHOUT ROWID;

CREATE INDEX reactions_by_person ON reactions (person_id);

CREATE TABLE comments (
  id TEXT PRIMARY KEY,
  intention_id TEXT NOT NULL REFERENCES intentions (id) ON DELETE CASCADE,
  person_id TEXT NOT NULL REFERENCES people (id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  created_at INTEGER NOT NULL
) STRICT, WITHOUT ROWID;

CREATE INDEX comments_by_intention ON comments (intention_id, created_at, id);
CREATE INDEX comments_by_person ON comments (person_id);

CREATE TABLE reports (
  id INTEGER PRIMARY KEY,
  person_id TEXT NOT NULL REFERENCES people (id) ON DELETE CASCADE,
  intention_id TEXT REFERENCES intentions (id) ON DELETE CASCADE,
  comment_id TEXT REFERENCES comments (id) ON DELETE CASCADE,
  reason TEXT NOT NULL,
  note TEXT,
  created_at INTEGER NOT NULL,
  archived_at INTEGER,
  CHECK ((intention_id IS NULL) <> (comment_id IS NULL))
) STRICT;

CREATE UNIQUE INDEX reports_on_intention ON reports (intention_id, person_id);
CREATE UNIQUE INDEX reports_on_comment ON reports (comment_id, person_id);
CREATE INDEX reports_by_person ON reports (person_id);

-- Uma pessoa (blocked_id) ou, se o pedido estava sem nome, só aquele pedido (intention_id). O porquê está em src/wall/visibility.ts.
CREATE TABLE blocks (
  id TEXT PRIMARY KEY,
  person_id TEXT NOT NULL REFERENCES people (id) ON DELETE CASCADE,
  blocked_id TEXT REFERENCES people (id) ON DELETE CASCADE,
  intention_id TEXT REFERENCES intentions (id) ON DELETE CASCADE,
  created_at INTEGER NOT NULL,
  CHECK ((blocked_id IS NULL) <> (intention_id IS NULL))
) STRICT, WITHOUT ROWID;

CREATE UNIQUE INDEX blocks_of_person ON blocks (person_id, blocked_id);
CREATE UNIQUE INDEX blocks_of_intention ON blocks (intention_id, person_id);
CREATE INDEX blocks_by_blocked ON blocks (blocked_id);

-- As contagens ficam no pedido, para o mural não ler cada reação. Os gatilhos valem também para o que cai em cascata.
CREATE TRIGGER reaction_added AFTER INSERT ON reactions
BEGIN
  UPDATE intentions SET hearts = hearts + (NEW.kind = 'coracao'), prayers = prayers + (NEW.kind = 'rezei') WHERE id = NEW.intention_id;
END;

CREATE TRIGGER reaction_removed AFTER DELETE ON reactions
BEGIN
  UPDATE intentions SET hearts = hearts - (OLD.kind = 'coracao'), prayers = prayers - (OLD.kind = 'rezei') WHERE id = OLD.intention_id;
END;

CREATE TRIGGER comment_added AFTER INSERT ON comments
BEGIN
  UPDATE intentions SET comments = comments + 1 WHERE id = NEW.intention_id;
END;

CREATE TRIGGER comment_removed AFTER DELETE ON comments
BEGIN
  UPDATE intentions SET comments = comments - 1 WHERE id = OLD.intention_id;
END;
