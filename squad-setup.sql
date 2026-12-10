-- SQUAD.AI : à coller dans Supabase > SQL Editor > Run (une seule fois)
create table if not exists public.profiles(uid uuid primary key references auth.users on delete cascade, ident text, nom text, role text not null default 'member', approved boolean not null default false, created_at timestamptz default now());
create table if not exists public.docs(key text primary key, value jsonb not null, owner uuid not null default auth.uid(), updated_at timestamptz default now());
alter table public.profiles enable row level security;
alter table public.docs enable row level security;
create or replace function public.is_admin() returns boolean language sql security definer stable as $$ select exists(select 1 from public.profiles where uid=auth.uid() and role='admin' and approved) $$;
create or replace function public.is_ok() returns boolean language sql security definer stable as $$ select exists(select 1 from public.profiles where uid=auth.uid() and approved) $$;
create or replace function public.on_signup() returns trigger language plpgsql security definer as $$
declare first boolean;
begin
  select not exists(select 1 from public.profiles) into first;
  insert into public.profiles(uid,ident,nom,role,approved) values(new.id,new.raw_user_meta_data->>'ident',new.raw_user_meta_data->>'nom',case when first then 'admin' else 'member' end,first);
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.on_signup();
drop policy if exists p_sel on public.profiles; drop policy if exists p_upd on public.profiles;
create policy p_sel on public.profiles for select using (uid=auth.uid() or public.is_ok());
create policy p_upd on public.profiles for update using (public.is_admin());
drop policy if exists d_sel on public.docs; drop policy if exists d_ins on public.docs; drop policy if exists d_upd on public.docs; drop policy if exists d_del on public.docs;
create policy d_sel on public.docs for select using (public.is_ok() and (key !~ '^mod:' or coalesce(value->>'pending','')<>'true' or owner=auth.uid() or public.is_admin()) and (key !~ '^(rx:)?msg:dm_' or position(auth.uid()::text in key)>0));
create policy d_ins on public.docs for insert with check (public.is_ok() and owner=auth.uid() and (public.is_admin() or key ~ '^(msg|person|mod|acq|rx):') and (public.is_admin() or key !~ '^mod:' or value->>'pending'='true') and (public.is_admin() or key !~ '^acq:' or value->>'st'='requested') and (key !~ '^(rx:)?msg:dm_' or position(auth.uid()::text in key)>0));
create policy d_upd on public.docs for update using (public.is_admin() or (public.is_ok() and owner=auth.uid() and (key ~ '^(person|msg|rx):' or (key ~ '^acq:' and value->>'st'='requested')))) with check (public.is_admin() or (public.is_ok() and owner=auth.uid() and key ~ '^(person|msg|rx|acq):' and (key !~ '^acq:' or value->>'st'='requested') and (key !~ '^(rx:)?msg:dm_' or position(auth.uid()::text in key)>0)));
create policy d_del on public.docs for delete using (public.is_admin() or (owner=auth.uid() and (key ~ '^(msg|person|rx):' or (key ~ '^mod:' and value->>'pending'='true') or (key ~ '^acq:' and value->>'st'='requested'))));
do $$ begin alter publication supabase_realtime add table public.docs; exception when others then null; end $$;

-- Réinitialisation de mot de passe par l'admin
alter table public.profiles add column if not exists reset_requested boolean not null default false;
alter table public.profiles add column if not exists reset_at timestamptz;
create extension if not exists pgcrypto with schema extensions;
create or replace function public.request_reset(p_ident text) returns void language plpgsql security definer set search_path=public as $$
declare t text := lower(trim(coalesce(p_ident,''))); d text := regexp_replace(t,'\D','','g');
begin
  update public.profiles set reset_requested=true, reset_at=now()
  where lower(ident)=t or (position('@' in t)=0 and length(d)>=8 and regexp_replace(coalesce(ident,''),'\D','','g')=d);
end $$;
revoke all on function public.request_reset(text) from public;
grant execute on function public.request_reset(text) to anon, authenticated;
create or replace function public.admin_set_password(target uuid, newpw text) returns void language plpgsql security definer set search_path=public, extensions, auth as $$
begin
  if not public.is_admin() then raise exception 'forbidden'; end if;
  if length(coalesce(newpw,''))<6 then raise exception 'password too short'; end if;
  update auth.users set encrypted_password=crypt(newpw, gen_salt('bf')), updated_at=now() where id=target;
  update public.profiles set reset_requested=false where uid=target;
end $$;
revoke all on function public.admin_set_password(uuid,text) from public;
grant execute on function public.admin_set_password(uuid,text) to authenticated;

-- Répare un compte créé avant l'exécution du script (profil manquant)
create or replace function public.ensure_profile() returns void language plpgsql security definer set search_path=public, auth as $$
declare first boolean; u record;
begin
  if auth.uid() is null or exists(select 1 from public.profiles where uid=auth.uid()) then return; end if;
  select * into u from auth.users where id=auth.uid();
  select not exists(select 1 from public.profiles) into first;
  insert into public.profiles(uid,ident,nom,role,approved) values(u.id,u.raw_user_meta_data->>'ident',coalesce(u.raw_user_meta_data->>'nom','Membre'),case when first then 'admin' else 'member' end,first);
end $$;
revoke all on function public.ensure_profile() from public;
grant execute on function public.ensure_profile() to authenticated;

-- Droits d'accès à l'API (nécessaires sur les projets Supabase récents)
grant usage on schema public to anon, authenticated;
grant select on public.docs, public.profiles to anon;
grant select, insert, update, delete on public.docs to authenticated;
grant select, update on public.profiles to authenticated;
grant execute on function public.is_admin() to anon, authenticated;
grant execute on function public.is_ok() to anon, authenticated;
-- Date de modification (pour ne retélécharger que ce qui a changé)
create or replace function public.touch_doc() returns trigger language plpgsql as $$ begin new.updated_at=now(); return new; end $$;
drop trigger if exists docs_touch on public.docs;
create trigger docs_touch before update on public.docs for each row execute function public.touch_doc();
notify pgrst, 'reload schema';
