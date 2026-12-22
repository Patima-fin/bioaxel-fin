-- =====================================================================
-- BIOAXEL · ประกาศ (PDF) + คำขอเปิดบัญชี/ลืมรหัสผ่าน  (2026-12-22)
-- ---------------------------------------------------------------------
-- 1) announcements    = ทะเบียนประกาศของฝ่าย (1 แถว = 1 ประกาศ) + ที่เก็บไฟล์ PDF แบบส่วนตัว (bucket 'announcements')
--      อ่าน = ทุกคนที่ล็อกอิน · เพิ่ม/แก้ = staff + manager · ลบ = manager
-- 2) accountRequests  = คำขอจากหน้าเข้าสู่ระบบ (ขอสิทธิ์ใช้งาน / ลืมรหัสผ่าน)
--      ★ คนที่ยังไม่ล็อกอินแตะตารางนี้ตรง ๆ ไม่ได้ — ส่งได้ทางฟังก์ชัน request_account() เท่านั้น
--        (ตรวจรูปแบบ ตัดความยาว จำกัดจำนวน และไม่บอกกลับว่ามีชื่อผู้ใช้นั้นในระบบหรือไม่)
--      อ่าน/แก้/ลบ = manager เท่านั้น
-- ปฏิทินรอบจ่าย · การจัดเมนู · หน้าของแต่ละบทบาท ใช้ตาราง manualOverrides เดิม ไม่ต้องรันอะไรเพิ่ม
-- รันครั้งเดียวใน Supabase SQL editor (รันซ้ำได้)
-- =====================================================================

create table if not exists "announcements"   ("id" text primary key, "data" jsonb not null default '{}', "updated_at" timestamptz not null default now());
create table if not exists "accountRequests" ("id" text primary key, "data" jsonb not null default '{}', "updated_at" timestamptz not null default now());

do $$ begin
  drop trigger if exists set_updated_at on "announcements";
  create trigger set_updated_at before update on "announcements" for each row execute function public.set_updated_at();
  drop trigger if exists set_updated_at on "accountRequests";
  create trigger set_updated_at before update on "accountRequests" for each row execute function public.set_updated_at();
end $$;

revoke all on "announcements", "accountRequests" from anon;
grant  all on "announcements", "accountRequests" to authenticated, service_role;
alter table "announcements"   enable row level security;
alter table "accountRequests" enable row level security;

drop policy if exists ann_read   on "announcements";
drop policy if exists ann_insert on "announcements";
drop policy if exists ann_update on "announcements";
drop policy if exists ann_delete on "announcements";
create policy ann_read   on "announcements" for select to authenticated using (true);
create policy ann_insert on "announcements" for insert to authenticated with check (public.auth_role() in ('staff','manager'));
create policy ann_update on "announcements" for update to authenticated using (public.auth_role() in ('staff','manager')) with check (public.auth_role() in ('staff','manager'));
create policy ann_delete on "announcements" for delete to authenticated using (public.auth_role() = 'manager');

drop policy if exists accreq_manager on "accountRequests";
create policy accreq_manager on "accountRequests" for all to authenticated
  using (public.auth_role() = 'manager') with check (public.auth_role() = 'manager');

-- ── ที่เก็บไฟล์ PDF: ส่วนตัว · รับเฉพาะ PDF · ไม่เกิน 20 MB ──
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('announcements', 'announcements', false, 20971520, array['application/pdf'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists bio_ann_file_read   on storage.objects;
drop policy if exists bio_ann_file_insert on storage.objects;
drop policy if exists bio_ann_file_delete on storage.objects;
create policy bio_ann_file_read   on storage.objects for select to authenticated using (bucket_id = 'announcements');
create policy bio_ann_file_insert on storage.objects for insert to authenticated with check (bucket_id = 'announcements' and public.auth_role() in ('staff','manager'));
create policy bio_ann_file_delete on storage.objects for delete to authenticated using (bucket_id = 'announcements' and public.auth_role() = 'manager');

-- ── ส่งคำขอจากหน้าเข้าสู่ระบบ ──
create or replace function public.request_account(p jsonb)
returns text language plpgsql security definer set search_path = public, pg_temp as $$
declare
  k text := coalesce(p->>'kind', '');
  u text := lower(btrim(coalesce(p->>'username', '')));
  n text := left(btrim(coalesce(p->>'name', '')), 120);
begin
  if k not in ('signup','forgot') or u !~ '^[a-z0-9][a-z0-9._-]{2,29}$' then raise exception 'invalid_request'; end if;
  if k = 'signup' and n = '' then raise exception 'invalid_request'; end if;
  perform pg_advisory_xact_lock(hashtext('request_account'));
  -- กันส่งรัว: ชั่วโมงละไม่เกิน 20 คำขอ และค้างรอตรวจไม่เกิน 200
  if (select count(*) from "accountRequests" where (data->>'at')::timestamptz > now() - interval '1 hour') >= 20
     or (select count(*) from "accountRequests" where data->>'status' = 'new') >= 200 then
    raise exception 'too_many_requests';
  end if;
  -- มีคำขอเดิมที่ยังรออยู่แล้ว = ไม่สร้างซ้ำ (ตอบเหมือนกัน)
  if exists (select 1 from "accountRequests" where data->>'status' = 'new' and data->>'kind' = k and data->>'username' = u) then return 'ok'; end if;
  insert into "accountRequests"(id, data)
  select r.id, jsonb_build_object('id', r.id, 'kind', k, 'status', 'new', 'username', u, 'name', n,
      'dept', left(btrim(coalesce(p->>'dept', '')), 60), 'pos', left(btrim(coalesce(p->>'pos', '')), 80),
      'contact', left(btrim(coalesce(p->>'contact', '')), 120), 'why', left(btrim(coalesce(p->>'why', '')), 300), 'at', now())
  from (select gen_random_uuid()::text as id) r;
  return 'ok';
end $$;
revoke all on function public.request_account(jsonb) from public;
grant execute on function public.request_account(jsonb) to anon, authenticated;

-- ให้ API เห็นตาราง/ฟังก์ชันใหม่ทันที
notify pgrst, 'reload schema';

-- ตรวจหลังรัน (ควรได้ 5 policy):
--   select tablename, policyname, cmd from pg_policies where tablename in ('announcements','accountRequests');
