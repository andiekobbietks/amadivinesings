ALTER POLICY "Anyone can insert style_submissions"
ON public.style_submissions
TO anon, authenticated
WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 100
  AND char_length(email) BETWEEN 3 AND 255
  AND email = btrim(email)
  AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  AND service IN ('vocal', 'diction', 'language', 'performance')
  AND char_length(btrim(style_notes)) BETWEEN 1 AND 2000
  AND char_length(style_notes) <= 2000
  AND char_length(name) <= 100
  AND (instagram_handle IS NULL OR char_length(instagram_handle) <= 100)
  AND (occasion IS NULL OR char_length(occasion) <= 500)
);
ALTER POLICY "Anyone can read site_content"
ON public.site_content
TO authenticated
USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));
ALTER POLICY "Anyone can read site_content" ON public.site_content RENAME TO "Admins can read site_content";