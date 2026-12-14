-- ============================================================
--  Reforming 홈페이지 — Supabase 스키마
--  Supabase 대시보드 → SQL Editor → New query 에 통째로 붙여 넣고 RUN.
--  여러 번 실행해도 안전하도록 만들었습니다(if not exists / drop policy if exists).
--
--  표 세 개
--    books        : 전자책 (공개 카탈로그, 누구나 읽기)
--    orders       : 주문 (본인 것만 읽기, 쓰기는 서버만)
--    user_library : 내 서재 (본인 것만 읽기, 쓰기는 서버만)
--
--  핵심 원칙
--    · 브라우저(anon 키)는 어떤 표에도 INSERT/UPDATE/DELETE 를 할 수 없습니다.
--      → 로그인한 사람이 스스로 '구매 완료'나 '서재 추가'를 만들 수 없습니다.
--    · 쓰기는 service_role 키를 가진 곳(Edge Function · 결제 웹훅 · 관리자)만 합니다.
--      service_role 은 RLS 를 우회하므로 정책이 필요 없습니다.
--    · service_role 키는 절대 홈페이지(js/)에 넣지 마세요.
-- ============================================================

create extension if not exists "pgcrypto";

-- ------------------------------------------------------------
-- 1. books — 전자책 카탈로그
-- ------------------------------------------------------------
create table if not exists public.books (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique,                 -- js/catalog-data.js 의 book.id 와 같게!
  title        text not null,
  subtitle     text,
  author       text,
  price        integer not null default 0,           -- 원 단위
  format       text not null default 'EPUB 3.0 + PDF',
  cover_theme  text not null default 'navy',         -- navy | forest | burgundy | ink | slate
  is_published boolean not null default false,
  created_at   timestamptz not null default now()
);

comment on table  public.books is '전자책 카탈로그. slug 는 홈페이지 catalog-data.js 의 book.id 와 반드시 같게 맞춘다.';
comment on column public.books.price is '판매가(원). 0 이면 무료.';

-- ------------------------------------------------------------
-- 2. orders — 주문 기록
-- ------------------------------------------------------------
create table if not exists public.orders (
  id                uuid primary key default gen_random_uuid(),
  user_id           uuid not null references auth.users (id) on delete cascade,
  email             text,                            -- 결제 당시 이메일(참고용)
  provider          text,                            -- smartstore | gumroad | littly | manual ...
  provider_order_id text unique,                     -- 중복 결제 방지용 외부 주문번호
  amount            integer,
  currency          text not null default 'KRW',
  status            text not null default 'pending'
                    check (status in ('pending', 'paid', 'refunded', 'failed')),
  created_at        timestamptz not null default now(),
  paid_at           timestamptz
);

comment on table public.orders is '결제 기록. 브라우저에서 만들 수 없고, 서버(웹훅·Edge Function)만 쓴다.';

-- ------------------------------------------------------------
-- 3. user_library — 내 서재 (구매한 책)
-- ------------------------------------------------------------
create table if not exists public.user_library (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users (id) on delete cascade,
  book_id      uuid not null references public.books (id) on delete restrict,
  order_id     uuid references public.orders (id) on delete set null,
  download_url text,                                 -- 파일 링크 또는 서명 URL. 비우면 '파일 준비 중'
  granted_at   timestamptz not null default now(),
  unique (user_id, book_id)
);

comment on table public.user_library is '내 서재. 본인 행만 읽을 수 있고, 추가는 서버만 한다.';

-- ------------------------------------------------------------
-- 4. 인덱스
-- ------------------------------------------------------------
create index if not exists books_slug_idx        on public.books (slug);
create index if not exists orders_user_idx       on public.orders (user_id, created_at desc);
create index if not exists orders_provider_idx   on public.orders (provider, provider_order_id);
create index if not exists library_user_idx      on public.user_library (user_id, granted_at desc);
create index if not exists library_book_idx      on public.user_library (book_id);

-- ------------------------------------------------------------
-- 5. RLS 켜기
-- ------------------------------------------------------------
alter table public.books        enable row level security;
alter table public.orders       enable row level security;
alter table public.user_library enable row level security;

-- ------------------------------------------------------------
-- 6. 정책
-- ------------------------------------------------------------
-- books: 누구나 읽기. (쓰기 정책 없음 → 브라우저에서 불가)
drop policy if exists books_read_all on public.books;
create policy books_read_all
  on public.books
  for select
  to anon, authenticated
  using (true);

-- orders: 로그인한 본인 주문만 읽기. (쓰기 정책 없음)
drop policy if exists orders_select_own on public.orders;
create policy orders_select_own
  on public.orders
  for select
  to authenticated
  using (auth.uid() = user_id);

-- user_library: 로그인한 본인 서재만 읽기. (쓰기 정책 없음)
drop policy if exists library_select_own on public.user_library;
create policy library_select_own
  on public.user_library
  for select
  to authenticated
  using (auth.uid() = user_id);

-- ------------------------------------------------------------
-- 7. 권한 — 기본 권한을 지우고 '읽기'만 준다
--    (Supabase 는 public 스키마 테이블에 anon/authenticated 쓰기 권한을
--     기본으로 주는 경우가 있어, 여기서 한 번 더 닫아 둡니다.)
-- ------------------------------------------------------------
revoke all on public.books        from anon, authenticated;
revoke all on public.orders       from anon, authenticated;
revoke all on public.user_library from anon, authenticated;

grant usage on schema public to anon, authenticated;
grant select on public.books        to anon, authenticated;
grant select on public.orders       to authenticated;
grant select on public.user_library to authenticated;

-- 앞으로 새로 만드는 표에도 기본 쓰기 권한이 붙지 않게
alter default privileges in schema public revoke insert, update, delete on tables from anon, authenticated;
alter default privileges in schema public grant select on tables to anon, authenticated;

-- ------------------------------------------------------------
-- 8. 확인용 — 정책이 어떻게 걸렸는지 보기
-- ------------------------------------------------------------
-- select tablename, policyname, roles, cmd, qual
--   from pg_policies where schemaname = 'public' order by tablename;
--
-- ※ 로그인한 일반 사용자 권한으로 확인하려면
--    select has_table_privilege('authenticated', 'public.user_library', 'insert');
--    → false 가 나와야 정상입니다.

-- ============================================================
--  9. 테스트용 데이터 (개발할 때만, SQL Editor 에서 한 블록씩)
-- ============================================================
-- 9-1. 책 한 권 등록 (slug 는 catalog-data.js 의 id 와 같게)
-- insert into public.books (slug, title, subtitle, author, price, cover_theme, is_published)
-- values ('heidelberg-1563', '하이델베르크 교리문답', '1563년 원전 직역판',
--         '자크리아스 우르시누스 · 카스파르 올레비아누스', 12900, 'navy', true)
-- on conflict (slug) do nothing;
--
-- 9-2. 서재에 책 넣기 (테스트 전용)
--   아래 <USER_UUID> 는 Authentication → Users 에서 확인한 본인 계정 id.
--   SQL Editor 는 service_role 로 도는 곳이므로 RLS 를 통과합니다.
--   실제 서비스에서는 이 INSERT 를 절대 브라우저에 맡기지 말고,
--   결제 웹훅이나 Edge Function(service_role)이 대신하게 하세요.
--
-- insert into public.user_library (user_id, book_id, download_url)
-- select '<USER_UUID>', b.id, 'https://example.com/files/heidelberg-sample.epub'
--   from public.books b
--  where b.slug = 'heidelberg-1563'
-- on conflict (user_id, book_id) do nothing;
--
-- 9-3. 내가 넣은 서재 확인
-- select ul.granted_at, b.slug, b.title
--   from public.user_library ul
--   join public.books b on b.id = ul.book_id
--  order by ul.granted_at desc;

-- ============================================================
-- 10. 실제 판매로 넘어갈 때 (README 에 자세히)
-- ============================================================
--  ① 판매처(스마트스토어·Gumroad·Littly 등)에서 결제 완료 알림(웹훅)을 받습니다.
--  ② Supabase Edge Function 을 하나 만들고, 그 안에서 service_role 키로
--       - orders 에 결제 기록을 남기고 (status='paid')
--       - user_library 에 책을 넣습니다.
--     웹훅 서명(secret)을 반드시 검증하세요. 서명 없이 받으면 누구나 호출할 수 있습니다.
--  ③ Edge Function 의 환경 변수에만 service_role 키를 둡니다.
--     (홈페이지 js/ 폴더에는 절대 넣지 않습니다.)
--  ④ 파일은 Storage 비공개 버킷에 두고, 요청이 올 때마다 createSignedUrl() 로
--     5~10분짜리 서명 URL 을 만들어 user_library.download_url 에 넣거나
--     Edge Function 이 그때그때 돌려주게 하세요.
