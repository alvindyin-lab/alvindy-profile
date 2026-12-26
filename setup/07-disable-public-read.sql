BEGIN;
DROP POLICY IF EXISTS portfolio_public_read ON public.portfolio_content;
REVOKE SELECT ON public.portfolio_content FROM anon;
COMMIT;
