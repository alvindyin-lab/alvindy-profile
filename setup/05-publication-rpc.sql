-- Run in SQL Editor. Existing admin RLS remains the authority.
BEGIN;
CREATE OR REPLACE FUNCTION public.publish_portfolio(p_rows jsonb, p_revision jsonb)
RETURNS void LANGUAGE plpgsql SECURITY INVOKER SET search_path = '' AS $$
DECLARE current_revision jsonb; affected integer;
BEGIN
    IF jsonb_typeof(p_rows) IS DISTINCT FROM 'array' OR jsonb_array_length(p_rows) <> 8 THEN
        RAISE EXCEPTION 'Expected eight sections';
    END IF;
    -- Serialize competing publications; direct dashboard edits also take row locks.
    PERFORM section FROM public.portfolio_content ORDER BY section FOR UPDATE;
    SELECT jsonb_object_agg(section, updated_at) INTO current_revision FROM public.portfolio_content;
    IF current_revision IS NULL OR p_revision IS NULL OR EXISTS (
        SELECT 1 FROM jsonb_each_text(current_revision) AS r(k,v)
        WHERE (p_revision ->> r.k) IS NULL OR (p_revision ->> r.k)::timestamptz IS DISTINCT FROM r.v::timestamptz
    ) THEN RAISE EXCEPTION 'Konten berubah atau akses ditolak. Login ulang dan gabungkan draft.'; END IF;
    UPDATE public.portfolio_content AS c SET data = r.data
    FROM jsonb_to_recordset(p_rows) AS r(section text,data jsonb)
    WHERE c.section = r.section;
    GET DIAGNOSTICS affected = ROW_COUNT;
    IF affected <> 8 THEN RAISE EXCEPTION 'Publikasi ditolak: delapan section wajib diperbarui'; END IF;
END;
$$;
REVOKE ALL ON FUNCTION public.publish_portfolio(jsonb,jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.publish_portfolio(jsonb,jsonb) TO authenticated;
COMMIT;
