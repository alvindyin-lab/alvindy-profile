-- WARNING: run only after reviewing ALL JSON fields and media for public disclosure.
-- Hidden sections (showProjects etc.) remain readable through the API.
BEGIN;
GRANT SELECT ON public.portfolio_content TO anon, authenticated;
DROP POLICY IF EXISTS portfolio_public_read ON public.portfolio_content;
CREATE POLICY portfolio_public_read ON public.portfolio_content FOR SELECT TO anon, authenticated USING (true);
COMMIT;
