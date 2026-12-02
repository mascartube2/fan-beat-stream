-- Données d'exemple pour le catalogue malgache Mascartube (brouillon)

INSERT INTO auth.users (
  id, instance_id, aud, role, email, encrypted_password,
  email_confirmed_at, created_at, updated_at,
  raw_app_meta_data, raw_user_meta_data,
  confirmation_token, recovery_token, email_change, email_change_token_new
) VALUES
  (
    '11111111-1111-4111-8111-111111111101',
    '00000000-0000-0000-0000-000000000000',
    'authenticated', 'authenticated',
    'demo@example.com',
    extensions.crypt('MascartubeDemo2026!', extensions.gen_salt('bf')),
    now() - interval '30 days', now() - interval '30 days', now() - interval '30 days',
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"display_name":"Tiana Ravelo"}'::jsonb,
    '', '', '', ''
  ),
  (
    '11111111-1111-4111-8111-111111111102',
    '00000000-0000-0000-0000-000000000000',
    'authenticated', 'authenticated',
    'mamy.kely@example.com',
    extensions.crypt('MascartubeDemo2026!', extensions.gen_salt('bf')),
    now() - interval '25 days', now() - interval '25 days', now() - interval '25 days',
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"display_name":"Mamy Kely"}'::jsonb,
    '', '', '', ''
  ),
  (
    '11111111-1111-4111-8111-111111111103',
    '00000000-0000-0000-0000-000000000000',
    'authenticated', 'authenticated',
    'zoky.be@example.com',
    extensions.crypt('MascartubeDemo2026!', extensions.gen_salt('bf')),
    now() - interval '20 days', now() - interval '20 days', now() - interval '20 days',
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"display_name":"Zoky Be"}'::jsonb,
    '', '', '', ''
  ),
  (
    '11111111-1111-4111-8111-111111111104',
    '00000000-0000-0000-0000-000000000000',
    'authenticated', 'authenticated',
    'fara.soavina@example.com',
    extensions.crypt('MascartubeDemo2026!', extensions.gen_salt('bf')),
    now() - interval '15 days', now() - interval '15 days', now() - interval '15 days',
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"display_name":"Fara Soavina"}'::jsonb,
    '', '', '', ''
  ),
  (
    '11111111-1111-4111-8111-111111111105',
    '00000000-0000-0000-0000-000000000000',
    'authenticated', 'authenticated',
    'njaka.roots@example.com',
    extensions.crypt('MascartubeDemo2026!', extensions.gen_salt('bf')),
    now() - interval '10 days', now() - interval '10 days', now() - interval '10 days',
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"display_name":"Njaka Roots"}'::jsonb,
    '', '', '', ''
  ),
  (
    '11111111-1111-4111-8111-111111111106',
    '00000000-0000-0000-0000-000000000000',
    'authenticated', 'authenticated',
    'lanto.beats@example.com',
    extensions.crypt('MascartubeDemo2026!', extensions.gen_salt('bf')),
    now() - interval '5 days', now() - interval '5 days', now() - interval '5 days',
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"display_name":"Lanto Beats"}'::jsonb,
    '', '', '', ''
  );

INSERT INTO auth.identities (
  id, user_id, provider, provider_id, identity_data, created_at, updated_at
) VALUES
  (gen_random_uuid(), '11111111-1111-4111-8111-111111111101', 'email', '11111111-1111-4111-8111-111111111101', '{"sub":"11111111-1111-4111-8111-111111111101","email":"demo@example.com"}'::jsonb, now() - interval '30 days', now() - interval '30 days'),
  (gen_random_uuid(), '11111111-1111-4111-8111-111111111102', 'email', '11111111-1111-4111-8111-111111111102', '{"sub":"11111111-1111-4111-8111-111111111102","email":"mamy.kely@example.com"}'::jsonb, now() - interval '25 days', now() - interval '25 days'),
  (gen_random_uuid(), '11111111-1111-4111-8111-111111111103', 'email', '11111111-1111-4111-8111-111111111103', '{"sub":"11111111-1111-4111-8111-111111111103","email":"zoky.be@example.com"}'::jsonb, now() - interval '20 days', now() - interval '20 days'),
  (gen_random_uuid(), '11111111-1111-4111-8111-111111111104', 'email', '11111111-1111-4111-8111-111111111104', '{"sub":"11111111-1111-4111-8111-111111111104","email":"fara.soavina@example.com"}'::jsonb, now() - interval '15 days', now() - interval '15 days'),
  (gen_random_uuid(), '11111111-1111-4111-8111-111111111105', 'email', '11111111-1111-4111-8111-111111111105', '{"sub":"11111111-1111-4111-8111-111111111105","email":"njaka.roots@example.com"}'::jsonb, now() - interval '10 days', now() - interval '10 days'),
  (gen_random_uuid(), '11111111-1111-4111-8111-111111111106', 'email', '11111111-1111-4111-8111-111111111106', '{"sub":"11111111-1111-4111-8111-111111111106","email":"lanto.beats@example.com"}'::jsonb, now() - interval '5 days', now() - interval '5 days');

INSERT INTO public.user_roles (user_id, role) VALUES
  ('11111111-1111-4111-8111-111111111101', 'artist'),
  ('11111111-1111-4111-8111-111111111102', 'artist'),
  ('11111111-1111-4111-8111-111111111103', 'artist'),
  ('11111111-1111-4111-8111-111111111104', 'artist'),
  ('11111111-1111-4111-8111-111111111105', 'artist'),
  ('11111111-1111-4111-8111-111111111106', 'artist')
ON CONFLICT (user_id, role) DO NOTHING;

INSERT INTO public.tracks (user_id, title, audio_path, genre, duration_seconds, plays, created_at) VALUES
  ('11111111-1111-4111-8111-111111111101', 'Alina ao Tana', 'demo/alina-ao-tana.mp3', 'Salegy', 214, 142, now() - interval '18 days'),
  ('11111111-1111-4111-8111-111111111101', 'Mafana ny Hira', 'demo/mafana-ny-hira.mp3', 'Salegy', 198, 96, now() - interval '14 days'),
  ('11111111-1111-4111-8111-111111111101', 'Tsiky Maraina', 'demo/tsiky-maraina.mp3', 'Afrobeat', 205, 64, now() - interval '9 days'),
  ('11111111-1111-4111-8111-111111111102', 'Lalana Analakely', 'demo/lalana-analakely.mp3', 'Rap Gasy', 186, 178, now() - interval '17 days'),
  ('11111111-1111-4111-8111-111111111102', 'Tsy Mivadika', 'demo/tsy-mivadika.mp3', 'Rap Gasy', 201, 115, now() - interval '12 days'),
  ('11111111-1111-4111-8111-111111111102', 'Feon''ny Tanana', 'demo/feon-ny-tanana.mp3', 'Rap Gasy', 194, 83, now() - interval '7 days'),
  ('11111111-1111-4111-8111-111111111103', 'Tsapiky Toliara', 'demo/tsapiky-toliara.mp3', 'Tsapiky', 232, 165, now() - interval '16 days'),
  ('11111111-1111-4111-8111-111111111103', 'Masoandro Atsimo', 'demo/masoandro-atsimo.mp3', 'Tsapiky', 218, 109, now() - interval '11 days'),
  ('11111111-1111-4111-8111-111111111103', 'Dihy Mandrakizay', 'demo/dihy-mandrakizay.mp3', 'Tsapiky', 225, 74, now() - interval '6 days'),
  ('11111111-1111-4111-8111-111111111104', 'Rivotra Ambohimanga', 'demo/rivotra-ambohimanga.mp3', 'Folk', 240, 88, now() - interval '15 days'),
  ('11111111-1111-4111-8111-111111111104', 'Valiha Sy Gitara', 'demo/valiha-sy-gitara.mp3', 'Folk', 227, 71, now() - interval '10 days'),
  ('11111111-1111-4111-8111-111111111104', 'Fitiavana Madio', 'demo/fitiavana-madio.mp3', 'Folk', 212, 53, now() - interval '5 days'),
  ('11111111-1111-4111-8111-111111111105', 'Nosy Be Vibration', 'demo/nosy-be-vibration.mp3', 'Kilalaky', 219, 131, now() - interval '13 days'),
  ('11111111-1111-4111-8111-111111111105', 'Ranomasina Manga', 'demo/ranomasina-manga.mp3', 'Reggae', 235, 92, now() - interval '8 days'),
  ('11111111-1111-4111-8111-111111111105', 'Mandroso Hatrany', 'demo/mandroso-hatrany.mp3', 'Reggae', 208, 61, now() - interval '4 days'),
  ('11111111-1111-4111-8111-111111111106', 'Toamasina Night', 'demo/toamasina-night.mp3', 'Afrobeat', 192, 154, now() - interval '11 days'),
  ('11111111-1111-4111-8111-111111111106', 'Groove Gasy 261', 'demo/groove-gasy-261.mp3', 'Amapiano', 216, 118, now() - interval '6 days'),
  ('11111111-1111-4111-8111-111111111106', 'Samy Faly', 'demo/samy-faly.mp3', 'Afrobeat', 189, 77, now() - interval '2 days');