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
create policy d_sel on public.docs for select using (public.is_ok() and (key !~ '^rec:' or owner=auth.uid() or public.is_admin()) and (key !~ '^app:' or owner=auth.uid() or public.is_admin()) and (key !~ '^skp:' or owner=auth.uid() or public.is_admin()) and (key !~ '^dec:' or position(auth.uid()::text in key)>0 or public.is_admin()) and (key !~ '^mod:' or coalesce(value->>'pending','')<>'true' or owner=auth.uid() or public.is_admin()) and (key !~ '^(rx:)?msg:dm_' or position(auth.uid()::text in key)>0));
create policy d_ins on public.docs for insert with check (public.is_ok() and owner=auth.uid() and (public.is_admin() or key ~ '^(msg|person|mod|acq|rx|app|rec|skp):') and (public.is_admin() or key !~ '^skp:' or value->>'pending'='true') and (public.is_admin() or key !~ '^rec:' or (value->>'st'='requested' and key ~ ('^rec:'||auth.uid()::text||':'||to_char(now() at time zone 'utc','YYYY-MM')||':[12]$'))) and (public.is_admin() or key !~ '^app:' or (value->>'st'='requested' and key like '%:'||auth.uid()::text)) and (public.is_admin() or key !~ '^mod:' or value->>'pending'='true') and (public.is_admin() or key !~ '^acq:' or value->>'st'='requested') and (key !~ '^(rx:)?msg:dm_' or position(auth.uid()::text in key)>0));
create policy d_upd on public.docs for update using (public.is_admin() or (public.is_ok() and owner=auth.uid() and (key ~ '^(person|msg|rx):' or (key ~ '^acq:' and value->>'st'='requested')))) with check (public.is_admin() or (public.is_ok() and owner=auth.uid() and key ~ '^(person|msg|rx|acq):' and (key !~ '^acq:' or value->>'st'='requested') and (key !~ '^(rx:)?msg:dm_' or position(auth.uid()::text in key)>0)));
create policy d_del on public.docs for delete using (public.is_admin() or (owner=auth.uid() and (key ~ '^(msg|person|rx|skp):' or (key ~ '^app:' and value->>'st'='requested') or (key ~ '^mod:' and value->>'pending'='true') or (key ~ '^acq:' and value->>'st'='requested'))));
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
-- Mode Lite : images et vocaux à part, téléchargés seulement à la demande
create table if not exists public.media(key text primary key, d text not null, owner uuid not null default auth.uid(), created_at timestamptz default now());
alter table public.media enable row level security;
drop policy if exists m_sel on public.media; drop policy if exists m_ins on public.media; drop policy if exists m_del on public.media;
create policy m_sel on public.media for select using (public.is_ok() and (key !~ '^msg:dm_' or position(auth.uid()::text in key)>0));
create policy m_ins on public.media for insert with check (public.is_ok() and owner=auth.uid() and length(d)<=420000 and key ~ '^msg:' and (key !~ '^msg:dm_' or position(auth.uid()::text in key)>0));
create policy m_del on public.media for delete using (public.is_admin() or owner=auth.uid());
grant select, insert, delete on public.media to authenticated;
create or replace function public.drop_media() returns trigger language plpgsql security definer set search_path=public as $$ begin delete from public.media where key=old.key; return old; end $$;
drop trigger if exists docs_drop_media on public.docs;
create trigger docs_drop_media after delete on public.docs for each row execute function public.drop_media();
-- Qui peut valider un acquis : référent du skill, sinon coordinateur ou supérieur (jamais soi-même)
create or replace function public.can_val(v jsonb) returns boolean language plpgsql security definer stable set search_path=public as $$
declare sk text; ref text; who text; me text := auth.uid()::text;
begin
  select lower(value->>'skill') into sk from public.docs where key='mod:'||(v->>'mid');
  select value->>'uid' into who from public.docs where key='person:'||(v->>'pid');
  select value->>'uid' into ref from public.docs where key like 'ref:%' and lower(value->>'skill')=sk and value->>'uid' is not null limit 1;
  if public.is_admin() then return true; end if;
  if ref is not null then return (me=ref and who is distinct from me) or (public.is_admin() and (who=ref or who=me)) or (public.is_ok() and who is not null and who is distinct from ref and exists(select 1 from public.docs s, jsonb_array_elements_text(s.value->'skills') x where s.key='sup:'||me and lower(x)=sk)); end if;
  if public.is_admin() then return true; end if;
  return public.is_ok() and exists(select 1 from public.docs s, jsonb_array_elements_text(s.value->'skills') x where s.key='sup:'||me and lower(x)=sk);
end $$;
grant execute on function public.can_val(jsonb) to authenticated;
create or replace function public.guard_val() returns trigger language plpgsql security definer set search_path=public as $$
begin
  if auth.uid() is not null and new.key like 'acq:%' and new.value->>'st'='valid' and not public.can_val(new.value) then raise exception 'validation interdite'; end if;
  return new;
end $$;
drop trigger if exists docs_guard_val on public.docs;
create trigger docs_guard_val before insert or update on public.docs for each row execute function public.guard_val();
drop policy if exists d_val on public.docs; drop policy if exists d_valdel on public.docs;
create policy d_val on public.docs for update using (key ~ '^acq:' and public.can_val(value)) with check (key ~ '^acq:' and public.can_val(value));
create policy d_valdel on public.docs for delete using (key ~ '^acq:' and public.can_val(value));
-- Historique des décisions (écrit par ceux qui ont le droit de valider)
drop policy if exists d_dec on public.docs;
create policy d_dec on public.docs for insert with check (key ~ '^dec:' and owner=auth.uid() and public.is_ok() and exists(select 1 from public.docs s where s.key='sup:'||auth.uid()::text or (s.key like 'ref:%' and s.value->>'uid'=auth.uid()::text)));
notify pgrst, 'reload schema';

-- Compte propriétaire (premier admin) : les autres admins ne peuvent ni le rétrograder ni le suspendre
create or replace function public.guard_owner() returns trigger language plpgsql security definer set search_path=public as $$
declare o uuid;
begin
 if auth.uid() is null then return new; end if;
 select uid into o from public.profiles where role='admin' order by created_at asc limit 1;
 if old.uid=o and auth.uid()<>o and (new.role is distinct from old.role or new.approved is distinct from old.approved) then raise exception 'compte propriétaire protégé'; end if;
 return new;
end $$;
drop trigger if exists prof_guard on public.profiles;
create trigger prof_guard before update on public.profiles for each row execute function public.guard_owner();

-- Présence (en ligne) : table légère hors temps réel, au lieu d'une écriture dans docs diffusée à tout le monde
create table if not exists public.presence(uid uuid primary key default auth.uid(), at timestamptz not null default now());
alter table public.presence enable row level security;
grant select, insert, update on public.presence to authenticated;
drop policy if exists pr_sel on public.presence; drop policy if exists pr_ins on public.presence; drop policy if exists pr_upd on public.presence;
create policy pr_sel on public.presence for select using (public.is_ok());
create policy pr_ins on public.presence for insert with check (uid=auth.uid() and public.is_ok());
create policy pr_upd on public.presence for update using (uid=auth.uid()) with check (uid=auth.uid());
delete from public.docs where key like 'rx:on:%';
create index if not exists docs_updated_idx on public.docs(updated_at);
notify pgrst, 'reload schema';

-- Version du script (le site vérifie que ce script a bien été exécuté)
create or replace function public.ark_sql_version() returns int language sql stable as $$ select 12 $$;
grant execute on function public.ark_sql_version() to authenticated;
notify pgrst, 'reload schema';

-- Chacun peut modifier SA fiche (photo, nom...) même si elle a été créée par un coordinateur
drop policy if exists d_upd_self on public.docs;
create policy d_upd_self on public.docs for update
  using (public.is_ok() and key ~ '^person:' and value->>'uid'=auth.uid()::text)
  with check (public.is_ok() and key ~ '^person:' and value->>'uid'=auth.uid()::text);
notify pgrst, 'reload schema';

-- Une fiche liée à un compte ne peut être modifiée que par son propriétaire (pas même par un coordinateur)
create or replace function public.guard_person() returns trigger language plpgsql security definer set search_path=public as $$
begin
  if auth.uid() is null or new.key not like 'person:%' then return new; end if;
  if old.value->>'uid' is not null then
    if old.value->>'uid' <> auth.uid()::text then raise exception 'fiche personnelle : seule la personne concernée peut la modifier'; end if;
    if new.value->>'uid' is distinct from old.value->>'uid' then raise exception 'fiche personnelle : le compte lié ne peut pas être changé'; end if;
  end if;
  return new;
end $$;
drop trigger if exists docs_guard_person on public.docs;
create trigger docs_guard_person before update on public.docs for each row execute function public.guard_person();
notify pgrst, 'reload schema';

-- Réparation unique : chaque fiche liée à un compte appartient à ce compte
update public.docs
   set owner=(value->>'uid')::uuid
 where key like 'person:%'
   and value->>'uid' ~ '^[0-9a-fA-F-]{36}$'
   and owner is distinct from (value->>'uid')::uuid
   and exists(select 1 from auth.users u where u.id=(value->>'uid')::uuid);
notify pgrst, 'reload schema';

-- Photos de profil : table séparée (la fiche ne contient plus l'image, seulement un numéro de version « pv »)
create table if not exists public.avatars(pid bigint primary key, d text not null check (length(d) < 250000), v bigint not null default 0, owner uuid not null default auth.uid(), updated_at timestamptz default now());
alter table public.avatars enable row level security;
grant select, insert, update on public.avatars to authenticated;
create or replace function public.can_av(p bigint) returns boolean language sql security definer stable set search_path=public as $$
  select public.is_ok() and exists(select 1 from public.docs d where d.key='person:'||p::text
    and (d.value->>'uid'=auth.uid()::text or (coalesce(d.value->>'uid','')='' and public.is_admin())))
$$;
grant execute on function public.can_av(bigint) to authenticated;
drop policy if exists av_sel on public.avatars; drop policy if exists av_ins on public.avatars; drop policy if exists av_upd on public.avatars;
create policy av_sel on public.avatars for select using (public.is_ok());
create policy av_ins on public.avatars for insert with check (public.can_av(pid));
create policy av_upd on public.avatars for update using (public.can_av(pid)) with check (public.can_av(pid));
notify pgrst, 'reload schema';

-- Fiche personnelle : une valeur vide ('') est traitée comme « non liée » (évite de bloquer les fiches sans compte)
create or replace function public.guard_person() returns trigger language plpgsql security definer set search_path=public as $$
declare o text := nullif(old.value->>'uid',''); n text := nullif(new.value->>'uid','');
begin
  if auth.uid() is null or new.key not like 'person:%' then return new; end if;
  if o is not null then
    if o <> auth.uid()::text then raise exception 'fiche personnelle : seule la personne concernée peut la modifier'; end if;
    if n is distinct from o then raise exception 'fiche personnelle : le compte lié ne peut pas être changé'; end if;
  end if;
  return new;
end $$;
notify pgrst, 'reload schema';

-- Apprendre v16 : un supérieur crée, modifie et supprime les modules de ses skills sans validation, et peut se valider lui-même dans son domaine
create or replace function public.is_sup_of(sk text) returns boolean language sql security definer stable set search_path=public as $$
  select exists(select 1 from public.docs s, jsonb_array_elements_text(s.value->'skills') x where s.key='sup:'||auth.uid()::text and lower(x)=lower(coalesce(sk,'')))
$$;
grant execute on function public.is_sup_of(text) to authenticated;
drop policy if exists d_ins_sup on public.docs; drop policy if exists d_upd_sup on public.docs; drop policy if exists d_del_sup on public.docs;
create policy d_ins_sup on public.docs for insert with check (key ~ '^mod:' and public.is_ok() and owner=auth.uid() and public.is_sup_of(value->>'skill'));
create policy d_upd_sup on public.docs for update using (key ~ '^mod:' and public.is_ok() and public.is_sup_of(value->>'skill')) with check (key ~ '^mod:' and public.is_sup_of(value->>'skill'));
create policy d_del_sup on public.docs for delete using (key ~ '^mod:' and public.is_ok() and public.is_sup_of(value->>'skill'));
-- images des modules (clés « mm: »)
drop policy if exists m_ins_mm on public.media;
create policy m_ins_mm on public.media for insert with check (public.is_ok() and owner=auth.uid() and length(d)<=420000 and key ~ '^mm:');
notify pgrst, 'reload schema';

-- Un validateur (coordinateur, référent, supérieur) peut enregistrer directement un acquis validé, y compris pour lui-même dans son domaine
drop policy if exists d_valins on public.docs;
create policy d_valins on public.docs for insert with check (key ~ '^acq:' and public.is_ok() and owner=auth.uid() and public.can_val(value));
notify pgrst, 'reload schema';
