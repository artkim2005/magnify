-- Phase 1 Feature 04 — Database Schema
-- profiles, agent_runs, jobs, agent_logs + owner-only RLS

-- =========================================================
-- profiles
-- =========================================================

CREATE TABLE public.profiles (
  id                    UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name             TEXT,
  email                 TEXT,
  phone                 TEXT,
  location              TEXT,
  current_title         TEXT,
  experience_level      TEXT CHECK (experience_level IN ('junior', 'mid', 'senior', 'lead')),
  years_experience      INTEGER,
  skills                TEXT[],
  industries            TEXT[],
  work_experience       JSONB,
  education             JSONB,
  job_titles_seeking    TEXT[],
  remote_preference     TEXT CHECK (remote_preference IN ('remote', 'onsite', 'hybrid', 'any')),
  preferred_locations   TEXT[],
  salary_expectation    TEXT,
  cover_letter_tone     TEXT CHECK (cover_letter_tone IN ('formal', 'casual', 'enthusiastic')),
  linkedin_url          TEXT,
  portfolio_url         TEXT,
  work_authorization    TEXT CHECK (work_authorization IN ('citizen', 'permanent_resident', 'visa_required')),
  resume_pdf_url        TEXT,
  resume_pdf_key        TEXT,
  is_complete           BOOLEAN NOT NULL DEFAULT FALSE,
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION system.update_updated_at();

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "owner select" ON public.profiles
  FOR SELECT TO authenticated
  USING (id = (SELECT auth.uid()));

CREATE POLICY "owner insert" ON public.profiles
  FOR INSERT TO authenticated
  WITH CHECK (id = (SELECT auth.uid()));

CREATE POLICY "owner update" ON public.profiles
  FOR UPDATE TO authenticated
  USING (id = (SELECT auth.uid()))
  WITH CHECK (id = (SELECT auth.uid()));

CREATE POLICY "owner delete" ON public.profiles
  FOR DELETE TO authenticated
  USING (id = (SELECT auth.uid()));

REVOKE ALL ON public.profiles FROM anon;
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO authenticated;

-- =========================================================
-- agent_runs
-- =========================================================

CREATE TABLE public.agent_runs (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  status              TEXT NOT NULL DEFAULT 'running' CHECK (status IN ('running', 'completed', 'failed')),
  job_title_searched  TEXT,
  location_searched   TEXT,
  jobs_found          INTEGER NOT NULL DEFAULT 0,
  started_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at        TIMESTAMPTZ
);

CREATE INDEX idx_agent_runs_user_id ON public.agent_runs(user_id);

ALTER TABLE public.agent_runs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "owner select" ON public.agent_runs
  FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()));

CREATE POLICY "owner insert" ON public.agent_runs
  FOR INSERT TO authenticated
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "owner update" ON public.agent_runs
  FOR UPDATE TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "owner delete" ON public.agent_runs
  FOR DELETE TO authenticated
  USING (user_id = (SELECT auth.uid()));

REVOKE ALL ON public.agent_runs FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.agent_runs TO authenticated;

-- =========================================================
-- jobs
-- =========================================================

CREATE TABLE public.jobs (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  run_id               UUID REFERENCES public.agent_runs(id) ON DELETE CASCADE,
  user_id              UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  source               TEXT NOT NULL CHECK (source IN ('search', 'url')),
  source_url           TEXT,
  external_apply_url   TEXT,
  title                TEXT NOT NULL,
  company              TEXT NOT NULL,
  location             TEXT,
  salary               TEXT,
  job_type             TEXT,
  about_role           TEXT,
  responsibilities     TEXT[],
  requirements         TEXT[],
  nice_to_have         TEXT[],
  benefits             TEXT[],
  about_company        TEXT,
  match_score          INTEGER CHECK (match_score BETWEEN 0 AND 100),
  match_reason         TEXT,
  matched_skills       TEXT[],
  missing_skills       TEXT[],
  company_research     JSONB,
  found_at             TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_jobs_user_id ON public.jobs(user_id);
CREATE INDEX idx_jobs_run_id ON public.jobs(run_id);
CREATE INDEX idx_jobs_found_at ON public.jobs(found_at DESC);
CREATE INDEX idx_jobs_match_score ON public.jobs(match_score DESC);

ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "owner select" ON public.jobs
  FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()));

CREATE POLICY "owner insert" ON public.jobs
  FOR INSERT TO authenticated
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "owner update" ON public.jobs
  FOR UPDATE TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "owner delete" ON public.jobs
  FOR DELETE TO authenticated
  USING (user_id = (SELECT auth.uid()));

REVOKE ALL ON public.jobs FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.jobs TO authenticated;

-- =========================================================
-- agent_logs
-- =========================================================

CREATE TABLE public.agent_logs (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  run_id      UUID REFERENCES public.agent_runs(id) ON DELETE CASCADE,
  user_id     UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  message     TEXT NOT NULL,
  level       TEXT NOT NULL CHECK (level IN ('info', 'success', 'warning', 'error')),
  job_id      UUID REFERENCES public.jobs(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_agent_logs_run_id ON public.agent_logs(run_id);
CREATE INDEX idx_agent_logs_user_id ON public.agent_logs(user_id);

ALTER TABLE public.agent_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "owner select" ON public.agent_logs
  FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()));

CREATE POLICY "owner insert" ON public.agent_logs
  FOR INSERT TO authenticated
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "owner update" ON public.agent_logs
  FOR UPDATE TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "owner delete" ON public.agent_logs
  FOR DELETE TO authenticated
  USING (user_id = (SELECT auth.uid()));

REVOKE ALL ON public.agent_logs FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.agent_logs TO authenticated;
