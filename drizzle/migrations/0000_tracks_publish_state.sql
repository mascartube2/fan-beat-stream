ALTER TABLE public.tracks ADD COLUMN is_published boolean NOT NULL DEFAULT true;
DROP POLICY "Tracks are viewable by everyone" ON public.tracks;
CREATE POLICY "Published tracks are viewable by everyone" ON public.tracks FOR SELECT USING (is_published = true);
CREATE POLICY "Owners see own tracks" ON public.tracks FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Admins see all tracks" ON public.tracks FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'::app_role));