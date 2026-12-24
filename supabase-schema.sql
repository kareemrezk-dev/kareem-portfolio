-- kareem-portfolio — Supabase schema v2 (19 ديسمبر 2026)
-- الفرق عن النسخة الأولى: لو جدول projects موجود أصلًا بالأعمدة القديمة
-- (cover_url / images)، النسخة الأولى بـ create table if not exists
-- ماكانتش هتضيف الأعمدة الجديدة. النسخة دي بتضيف أي عمود ناقص،
-- وبتشيل كل policies جدول projects القديمة مهما كان اسمها قبل ما
-- تعمل policies الأدمن، فمفيش policy مفتوحة هتفضل شغالة بالغلط.
-- الأعمدة القديمة بتفضل زي ما هي، مفيش حذف لأي بيانات.
--
-- قبل التشغيل:
-- 1) اتأكد إن حساب الأدمن اتعمل من Authentication > Users
--    بنفس الإيميل اللي تحت (kareem.rezk.ah@gmail.com).
-- 2) اقفل تسجيل حسابات جديدة:
--    Authentication > Settings > Allow new users to sign up = OFF.

-- إنشاء الجدول لو مش موجود (مشروع جديد)
create table if not exists projects (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  title_ar text,
  slug text not null unique,
  description text,
  description_ar text,
  results text,
  results_ar text,
  tags text[] default '{}',
  skills text[] default '{}',
  role text,
  role_color text,
  year text,
  live_url text,
  github_url text,
  cover_image text,
  gallery_images text[] default '{}',
  featured boolean default false,
  order_index int default 0,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- إضافة أي عمود ناقص لو الجدول موجود أصلًا بشكل قديم
alter table projects add column if not exists title_ar text;
alter table projects add column if not exists slug text;
alter table projects add column if not exists description text;
alter table projects add column if not exists description_ar text;
alter table projects add column if not exists results text;
alter table projects add column if not exists results_ar text;
alter table projects add column if not exists tags text[] default '{}';
alter table projects add column if not exists skills text[] default '{}';
alter table projects add column if not exists role text;
alter table projects add column if not exists role_color text;
alter table projects add column if not exists year text;
alter table projects add column if not exists live_url text;
alter table projects add column if not exists github_url text;
alter table projects add column if not exists cover_image text;
alter table projects add column if not exists gallery_images text[] default '{}';
alter table projects add column if not exists featured boolean default false;
alter table projects add column if not exists order_index int default 0;
alter table projects add column if not exists created_at timestamp with time zone default now();
alter table projects add column if not exists updated_at timestamp with time zone default now();

alter table projects enable row level security;

-- شيل كل policies جدول projects الحالية مهما كان اسمها
do $$
declare
  r record;
begin
  for r in
    select policyname from pg_policies
    where schemaname = 'public' and tablename = 'projects'
  loop
    execute format('drop policy %I on public.projects', r.policyname);
  end loop;
end $$;

-- القراءة العامة (الموقع العام محتاجها)
create policy "Public can read projects"
  on projects for select
  using (true);

-- الكتابة للأدمن بس
create policy "Admin can manage projects"
  on projects for all
  using ((auth.jwt() ->> 'email') = 'kareem.rezk.ah@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'kareem.rezk.ah@gmail.com');

-- Storage bucket لصور المشاريع
insert into storage.buckets (id, name, public)
values ('projects', 'projects', true)
on conflict (id) do nothing;

-- شيل policies الـ storage الخاصة بباكت projects مهما كان اسمها
-- (policies أي باكت تاني مش بتتلمس)
do $$
declare
  r record;
begin
  for r in
    select policyname from pg_policies
    where schemaname = 'storage' and tablename = 'objects'
      and position('projects' in coalesce(qual, '') || coalesce(with_check, '')) > 0
  loop
    execute format('drop policy %I on storage.objects', r.policyname);
  end loop;
end $$;

create policy "Public can read project images"
  on storage.objects for select
  using (bucket_id = 'projects');

create policy "Admin can upload project images"
  on storage.objects for insert
  with check (bucket_id = 'projects' and (auth.jwt() ->> 'email') = 'kareem.rezk.ah@gmail.com');

create policy "Admin can delete project images"
  on storage.objects for delete
  using (bucket_id = 'projects' and (auth.jwt() ->> 'email') = 'kareem.rezk.ah@gmail.com');

create policy "Admin can update project images"
  on storage.objects for update
  using (bucket_id = 'projects' and (auth.jwt() ->> 'email') = 'kareem.rezk.ah@gmail.com')
  with check (bucket_id = 'projects' and (auth.jwt() ->> 'email') = 'kareem.rezk.ah@gmail.com');

-- تحقق أخير: المفروض تشوف 6 policies بس، والكتابة فيهم للأدمن
select schemaname, tablename, policyname, cmd, roles
from pg_policies
where (schemaname = 'public' and tablename = 'projects')
   or (schemaname = 'storage' and tablename = 'objects'
       and position('projects' in coalesce(qual, '') || coalesce(with_check, '')) > 0)
order by schemaname, policyname;
