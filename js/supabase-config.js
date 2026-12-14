/* ============================================================
   Supabase 연결 설정
   ------------------------------------------------------------
   ★ 아래 두 값은 이미 채워져 있습니다. 이 파일은 그대로 두면 됩니다.
     다시 발급하거나 프로젝트를 바꿀 때만 고치세요.
     - 프로젝트 주소와 publishable 키는 찾기: Supabase 대시보드 → Project Settings → API

   남은 일은 하나입니다.
     Supabase 대시보드 → SQL Editor → New query →
     이 폴더의 supabase_schema.sql 내용을 붙여 넣고 RUN.
     (표 세 개와 RLS 정책이 만들어집니다. 한 번만 하면 됩니다.)

   ⚠️ secret 키(service_role / sb_secret_...)는 절대 여기에 넣지 마세요.
      이 파일은 홈페이지를 여는 누구나 볼 수 있습니다.
      publishable 키(sb_publishable_...)는 공개를 전제로 만든 키이고,
      실제 보호는 데이터베이스의 RLS(Row Level Security) 정책이 담당합니다.
   ============================================================ */

window.SUPABASE_CONFIG = {
  url: "https://dllugyseyfstrwvtzcjp.supabase.co",
  anonKey: "sb_publishable_GhhyUSyyJ7wAGrZHbVBSrg_OmTWgXvr"
};
