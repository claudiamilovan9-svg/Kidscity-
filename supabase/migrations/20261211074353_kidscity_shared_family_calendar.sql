
create schema if not exists family_private;
revoke all on schema family_private from public, anon, authenticated;
grant usage on schema family_private to authenticated;
create table public.kc_families (
 id uuid primary key default gen_random_uuid(), name text not null check (char_length(btrim(name)) between 1 and 80), created_at timestamptz not null default now()
);
create table public.kc_family_members (
 family_id uuid not null references public.kc_families on delete cascade, user_id uuid not null references auth.users on delete cascade, display_name text not null check(char_length(btrim(display_name)) between 1 and 80), role text not null check(role in ('owner','member')), primary key(family_id,user_id)
);
create index kc_family_members_user on public.kc_family_members(user_id);
create table public.kc_family_children (
 id uuid primary key default gen_random_uuid(), family_id uuid not null references public.kc_families on delete cascade, name text not null check(char_length(btrim(name)) between 1 and 80), color text not null default '#7654b5' check(color ~ '^#[0-9a-fA-F]{6}$'), unique(family_id,id)
);
create table public.kc_shared_calendar (
 id uuid primary key default gen_random_uuid(), family_id uuid not null references public.kc_families on delete cascade, child_id uuid, responsible_id uuid, event_date date not null, event_time time, title text not null check(char_length(btrim(title)) between 1 and 160), location text not null default '' check(char_length(location)<=150), notes text not null default '' check(char_length(notes)<=500), done boolean not null default false, created_at timestamptz not null default now(),
 foreign key(family_id,child_id) references public.kc_family_children(family_id,id) on delete set null (child_id),
 foreign key(family_id,responsible_id) references public.kc_family_members(family_id,user_id) on delete set null (responsible_id)
);
create index kc_shared_calendar_family_date on public.kc_shared_calendar(family_id,event_date);
create table family_private.invites (
 token uuid primary key default gen_random_uuid(), family_id uuid not null references public.kc_families on delete cascade, email text not null, expires_at timestamptz not null default now()+interval '24 hours', used_at timestamptz
);
alter table family_private.invites enable row level security;
create or replace function family_private.is_member(f uuid) returns boolean language sql stable security definer set search_path='' as $$select exists(select 1 from public.kc_family_members m where m.family_id=f and m.user_id=auth.uid())$$;
create or replace function family_private.is_owner(f uuid) returns boolean language sql stable security definer set search_path='' as $$select exists(select 1 from public.kc_family_members m where m.family_id=f and m.user_id=auth.uid() and m.role='owner')$$;
create or replace function family_private.create_family(n text, label text) returns uuid language plpgsql security definer set search_path='' as $$declare f uuid; begin if auth.uid() is null then raise exception 'Autentificare necesară'; end if; insert into public.kc_families(name) values(btrim(n)) returning id into f; insert into public.kc_family_members values(f,auth.uid(),btrim(label),'owner'); return f; end$$;
create or replace function family_private.invite(f uuid, recipient text) returns uuid language plpgsql security definer set search_path='' as $$declare t uuid; begin if not family_private.is_owner(f) then raise exception 'Acces refuzat'; end if; if recipient is null or char_length(recipient)>254 or position('@' in recipient)<2 then raise exception 'Email invalid'; end if; update family_private.invites i set used_at=now() where i.family_id=f and i.email=lower(btrim(recipient)) and i.used_at is null; insert into family_private.invites(family_id,email) values(f,lower(btrim(recipient))) returning token into t; return t; end$$;
create or replace function family_private.join_family(t uuid, label text) returns uuid language plpgsql security definer set search_path='' as $$declare f uuid; begin if auth.uid() is null then raise exception 'Autentificare necesară'; end if; update family_private.invites i set used_at=now() where i.token=t and i.used_at is null and i.expires_at>now() and exists(select 1 from auth.users u where u.id=auth.uid() and u.email_confirmed_at is not null and lower(u.email)=i.email) returning i.family_id into f; if f is null then raise exception 'Invitație invalidă, expirată sau adresată altui cont'; end if; insert into public.kc_family_members values(f,auth.uid(),btrim(label),'member') on conflict do nothing; return f; end$$;
create or replace function family_private.remove_member(f uuid, member uuid) returns void language plpgsql security definer set search_path='' as $$begin if auth.uid() is null or (not family_private.is_owner(f) and member<>auth.uid()) then raise exception 'Acces refuzat'; end if; delete from public.kc_family_members where family_id=f and user_id=member and role='member'; end$$;
revoke all on all functions in schema family_private from public, anon, authenticated;
grant execute on function family_private.is_member(uuid),family_private.is_owner(uuid),family_private.create_family(text,text),family_private.invite(uuid,text),family_private.join_family(uuid,text),family_private.remove_member(uuid,uuid) to authenticated;
create function public.kc_create_family(n text,label text) returns uuid language sql security invoker set search_path='' as $$select family_private.create_family(n,label)$$;
create function public.kc_invite_family(f uuid,recipient text) returns uuid language sql security invoker set search_path='' as $$select family_private.invite(f,recipient)$$;
create function public.kc_join_family(t uuid,label text) returns uuid language sql security invoker set search_path='' as $$select family_private.join_family(t,label)$$;
create function public.kc_remove_family_member(f uuid,member uuid) returns void language sql security invoker set search_path='' as $$select family_private.remove_member(f,member)$$;
revoke all on function public.kc_create_family(text,text),public.kc_invite_family(uuid,text),public.kc_join_family(uuid,text),public.kc_remove_family_member(uuid,uuid) from public,anon,authenticated;
grant execute on function public.kc_create_family(text,text),public.kc_invite_family(uuid,text),public.kc_join_family(uuid,text),public.kc_remove_family_member(uuid,uuid) to authenticated;
alter table public.kc_families enable row level security;
alter table public.kc_family_members enable row level security;
alter table public.kc_family_children enable row level security;
alter table public.kc_shared_calendar enable row level security;
revoke all on public.kc_families,public.kc_family_members,public.kc_family_children,public.kc_shared_calendar from anon,authenticated;
grant select on public.kc_families,public.kc_family_members to authenticated;
grant select,insert,update,delete on public.kc_family_children,public.kc_shared_calendar to authenticated;
create policy kc_family_read on public.kc_families for select to authenticated using (family_private.is_member(id));
create policy kc_members_read on public.kc_family_members for select to authenticated using (family_private.is_member(family_id));
create policy kc_children_read on public.kc_family_children for select to authenticated using (family_private.is_member(family_id));
create policy kc_children_write on public.kc_family_children for all to authenticated using (family_private.is_owner(family_id)) with check (family_private.is_owner(family_id));
create policy kc_events_read on public.kc_shared_calendar for select to authenticated using (family_private.is_member(family_id));
create policy kc_events_insert on public.kc_shared_calendar for insert to authenticated with check (family_private.is_member(family_id));
create policy kc_events_update on public.kc_shared_calendar for update to authenticated using (family_private.is_member(family_id)) with check (family_private.is_member(family_id));
create policy kc_events_delete on public.kc_shared_calendar for delete to authenticated using (family_private.is_member(family_id));
