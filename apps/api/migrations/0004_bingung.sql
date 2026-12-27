-- A learner saying that a step is confusing. No account, address or device, so a row cannot be traced to anyone.
CREATE TABLE stuck (
  -- Made by the browser, so sending again adds nothing.
  id      uuid PRIMARY KEY,
  lesson  text NOT NULL CHECK (length(lesson) BETWEEN 1 AND 64),
  part    integer NOT NULL CHECK (part BETWEEN 0 AND 1000),
  stage   text CHECK (length(stage) BETWEEN 1 AND 64),
  note    text CHECK (length(note) BETWEEN 1 AND 300),
  sent_at timestamptz NOT NULL DEFAULT now()
);
