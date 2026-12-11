create table public.kc_routine_checks (
 family_id uuid not null, child_id uuid not null, day date not null, task text not null check(task in ('teeth_am','dress','breakfast','bag','teeth_pm','tidy','pajamas','story')), completed_at timestamptz not null default now(), primary key(child_id,day,task), foreign key(family_id,child_id) references public.kc_family_children(family_id,id) on delete cascade
);
create index kc_routine_family on public.kc_routine_checks(family_id,day);
create table public.kc_routine_rewards (
 id uuid primary key default gen_random_uuid(), family_id uuid not null references public.kc_families on delete cascade, title text not null check(char_length(btrim(title)) between 1 and 100), stars int not null check(stars between 1 and 500), active boolean not null default true
);
create index kc_rewards_family on public.kc_routine_rewards(family_id);
create table public.kc_routine_redemptions (
 id uuid primary key default gen_random_uuid(), family_id uuid not null, child_id uuid not null, title text not null, stars int not null check(stars>0), redeemed_at timestamptz not null default now(), foreign key(family_id,child_id) references public.kc_family_children(family_id,id) on delete cascade
);
create index kc_redemptions_family on public.kc_routine_redemptions(family_id,child_id);
alter table public.kc_routine_checks enable row level security;
alter table public.kc_routine_rewards enable row level security;
alter table public.kc_routine_redemptions enable row level security;
revoke all on public.kc_routine_checks,public.kc_routine_rewards,public.kc_routine_redemptions from anon,authenticated;
grant select on public.kc_routine_checks,public.kc_routine_rewards,public.kc_routine_redemptions to authenticated;
grant insert,update on public.kc_routine_rewards to authenticated;
create policy kc_routine_read on public.kc_routine_checks for select to authenticated using (family_private.is_member(family_id));
create policy kc_rewards_read on public.kc_routine_rewards for select to authenticated using (family_private.is_member(family_id));
create policy kc_rewards_insert on public.kc_routine_rewards for insert to authenticated with check(family_private.is_owner(family_id));
create policy kc_rewards_update on public.kc_routine_rewards for update to authenticated using(family_private.is_owner(family_id)) with check(family_private.is_owner(family_id));
create policy kc_redemptions_read on public.kc_routine_redemptions for select to authenticated using(family_private.is_member(family_id));
create function family_private.routine_check(f uuid,c uuid,t text,checked boolean) returns void language plpgsql security definer set search_path='' as $$
declare today date := (now() at time zone 'Europe/Bucharest')::date; earned bigint; spent bigint;
begin
 if auth.uid() is null or not family_private.is_member(f) then raise exception 'Acces refuzat'; end if;
 perform 1 from public.kc_family_children where family_id=f and id=c for update;
 if not found then raise exception 'Copil inexistent'; end if;
 if checked then insert into public.kc_routine_checks(family_id,child_id,day,task) values(f,c,today,t) on conflict do nothing;
 else
 select count(*) into earned from public.kc_routine_checks where child_id=c;
 select coalesce(sum(stars),0) into spent from public.kc_routine_redemptions where child_id=c;
 if earned<=spent and exists(select 1 from public.kc_routine_checks where child_id=c and day=today and task=t) then raise exception 'Steluța a fost deja folosită pentru o recompensă.'; end if;
 delete from public.kc_routine_checks where family_id=f and child_id=c and day=today and task=t;
 end if;
end$$;
create function family_private.routine_redeem(f uuid,c uuid,r uuid) returns void language plpgsql security definer set search_path='' as $$
declare reward public.kc_routine_rewards%rowtype; earned bigint; spent bigint;
begin
 if auth.uid() is null or not family_private.is_member(f) then raise exception 'Acces refuzat'; end if;
 perform 1 from public.kc_family_children where family_id=f and id=c for update;
 if not found then raise exception 'Copil inexistent'; end if;
 select * into reward from public.kc_routine_rewards where id=r and family_id=f and active;
 if not found then raise exception 'Recompensa indisponibilă'; end if;
 select count(*) into earned from public.kc_routine_checks where child_id=c;
 select coalesce(sum(stars),0) into spent from public.kc_routine_redemptions where child_id=c;
 if earned-spent<reward.stars then raise exception 'Mai sunt necesare steluțe'; end if;
 insert into public.kc_routine_redemptions(family_id,child_id,title,stars) values(f,c,reward.title,reward.stars);
end$$;
revoke all on function family_private.routine_check(uuid,uuid,text,boolean),family_private.routine_redeem(uuid,uuid,uuid) from public,anon,authenticated;
grant execute on function family_private.routine_check(uuid,uuid,text,boolean),family_private.routine_redeem(uuid,uuid,uuid) to authenticated;
create function public.kc_routine_check(f uuid,c uuid,t text,checked boolean) returns void language sql security invoker set search_path='' as $$select family_private.routine_check(f,c,t,checked)$$;
create function public.kc_routine_redeem(f uuid,c uuid,r uuid) returns void language sql security invoker set search_path='' as $$select family_private.routine_redeem(f,c,r)$$;
revoke all on function public.kc_routine_check(uuid,uuid,text,boolean),public.kc_routine_redeem(uuid,uuid,uuid) from public,anon,authenticated;
grant execute on function public.kc_routine_check(uuid,uuid,text,boolean),public.kc_routine_redeem(uuid,uuid,uuid) to authenticated;
create function public.kc_routine_balances(f uuid) returns table(child_id uuid,earned bigint,spent bigint) language sql stable security invoker set search_path='' as $$select c.id,(select count(*) from public.kc_routine_checks x where x.child_id=c.id),(select coalesce(sum(x.stars),0) from public.kc_routine_redemptions x where x.child_id=c.id) from public.kc_family_children c where c.family_id=f$$;
revoke all on function public.kc_routine_balances(uuid) from public,anon,authenticated;
grant execute on function public.kc_routine_balances(uuid) to authenticated;