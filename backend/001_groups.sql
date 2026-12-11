-- Run once in the connected Supabase project's SQL Editor. All browser access
-- goes through member-checked RPC functions; tables have no direct client grants.
begin;
create extension if not exists pgcrypto with schema extensions;
create schema tour_private;
revoke all on schema tour_private from public,anon;
grant usage on schema tour_private to authenticated;
create table tour_private.tour_groups (
 id uuid primary key default gen_random_uuid(),
 name text not null check(char_length(name) between 1 and 50),
 owner_id uuid not null references auth.users(id) on delete cascade,
 invite_hash text unique not null,
 created_at timestamptz not null default now()
);
create table tour_private.tour_members (
 group_id uuid not null references tour_private.tour_groups(id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade,
 nickname text not null check(char_length(nickname) between 1 and 24),
 joined_at timestamptz not null default now(),
 primary key(group_id,user_id)
);
create index tour_groups_owner on tour_private.tour_groups(owner_id,created_at);
create index tour_members_user on tour_private.tour_members(user_id);
create unique index tour_member_names on tour_private.tour_members(group_id,lower(nickname));
create table tour_private.tour_ratings (
 group_id uuid not null,
 user_id uuid not null,
 park_code text not null check(park_code in ('zion','brca','care','cany','meve','chcu','monument','grca','jotr','deva','arch','antelope','horseshoe','sedona','pefo','blca')),
 score smallint not null check(score between 1 and 5),
 updated_at timestamptz not null default now(),
 primary key(group_id,user_id,park_code),
 foreign key(group_id,user_id) references tour_private.tour_members(group_id,user_id) on delete cascade
);
alter table tour_private.tour_groups enable row level security;
alter table tour_private.tour_members enable row level security;
alter table tour_private.tour_ratings enable row level security;
revoke all on tour_private.tour_groups,tour_private.tour_members,tour_private.tour_ratings from public,anon,authenticated;

create function tour_private.tour_get_group(p_group_id uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
 if auth.uid() is null or not exists(select 1 from tour_private.tour_members where group_id=p_group_id and user_id=auth.uid()) then
   raise exception '你还不是这个小组的成员，请通过邀请链接加入。' using errcode='42501';
 end if;
 return (select jsonb_build_object('id',g.id,'name',g.name,'me',auth.uid(),'owner_id',g.owner_id,
   'members',coalesce((select jsonb_agg(jsonb_build_object('user_id',m.user_id,'nickname',m.nickname) order by m.joined_at) from tour_private.tour_members m where m.group_id=g.id),'[]'::jsonb),
   'ratings',coalesce((select jsonb_agg(jsonb_build_object('user_id',r.user_id,'park_code',r.park_code,'score',r.score,'updated_at',r.updated_at)) from tour_private.tour_ratings r where r.group_id=g.id),'[]'::jsonb),
   'server_time',now()) from tour_private.tour_groups g where g.id=p_group_id);
end; $$;

create function tour_private.tour_create_group(p_name text,p_nickname text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare gid uuid; token text; result jsonb;
begin
 if auth.uid() is null then raise exception '请先建立评分身份。' using errcode='42501'; end if;
 p_name=btrim(p_name); p_nickname=btrim(p_nickname);
 if p_name is null or char_length(p_name) not between 1 and 50 or p_nickname is null or char_length(p_nickname) not between 1 and 24 then raise exception '小组名为1–50字，昵称为1–24字。'; end if;
 perform pg_advisory_xact_lock(hashtextextended(auth.uid()::text,0));
 if (select count(*) from tour_private.tour_groups where owner_id=auth.uid())>=10 then raise exception '每个评分身份最多创建10个小组。'; end if;
 if exists(select 1 from tour_private.tour_groups where owner_id=auth.uid() and created_at>now()-interval '10 seconds') then raise exception '创建过于频繁，请稍后重试。'; end if;
 token=encode(extensions.gen_random_bytes(24),'hex');
 insert into tour_private.tour_groups(name,owner_id,invite_hash) values(p_name,auth.uid(),encode(extensions.digest(token,'sha256'),'hex')) returning id into gid;
 insert into tour_private.tour_members(group_id,user_id,nickname) values(gid,auth.uid(),p_nickname);
 result=tour_private.tour_get_group(gid);
 return result||jsonb_build_object('invite',token);
end; $$;

create function tour_private.tour_join_group(p_invite text,p_nickname text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare gid uuid;
begin
 if auth.uid() is null then raise exception '请先建立评分身份。' using errcode='42501'; end if;
 if p_invite is null or p_invite!~'^[a-f0-9]{48}$' then raise exception '邀请链接无效。'; end if;
 p_nickname=btrim(p_nickname);
 if p_nickname is null or char_length(p_nickname) not between 1 and 24 then raise exception '昵称为1–24字。'; end if;
 select id into gid from tour_private.tour_groups where invite_hash=encode(extensions.digest(p_invite,'sha256'),'hex') for update;
 if gid is null then raise exception '邀请链接无效或小组已不存在。'; end if;
 if not exists(select 1 from tour_private.tour_members where group_id=gid and user_id=auth.uid()) and (select count(*) from tour_private.tour_members where group_id=gid)>=24 then raise exception '小组最多24人。'; end if;
 begin
 insert into tour_private.tour_members(group_id,user_id,nickname) values(gid,auth.uid(),p_nickname)
 on conflict(group_id,user_id) do update set nickname=excluded.nickname;
 exception when unique_violation then raise exception '组内已有这个昵称，请使用不同的昵称。'; end;
 return tour_private.tour_get_group(gid)||jsonb_build_object('invite',p_invite);
end; $$;

create function tour_private.tour_rate_park(p_group_id uuid,p_park_code text,p_score integer) returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
 if auth.uid() is null or not exists(select 1 from tour_private.tour_members where group_id=p_group_id and user_id=auth.uid()) then raise exception '只有组员可以评分。' using errcode='42501'; end if;
 if p_park_code is null or p_park_code not in ('zion','brca','care','cany','meve','chcu','monument','grca','jotr','deva','arch','antelope','horseshoe','sedona','pefo','blca') then raise exception '景点无效。'; end if;
 if p_score is null then delete from tour_private.tour_ratings where group_id=p_group_id and user_id=auth.uid() and park_code=p_park_code;
 elsif p_score between 1 and 5 then
 insert into tour_private.tour_ratings(group_id,user_id,park_code,score) values(p_group_id,auth.uid(),p_park_code,p_score)
 on conflict(group_id,user_id,park_code) do update set score=excluded.score,updated_at=now();
 else raise exception '评分必须为1–5分。'; end if;
 return tour_private.tour_get_group(p_group_id);
end; $$;

create function tour_private.tour_rename_member(p_group_id uuid,p_nickname text) returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
 if auth.uid() is null or not exists(select 1 from tour_private.tour_members where group_id=p_group_id and user_id=auth.uid()) then raise exception '只有组员可以修改自己的昵称。' using errcode='42501'; end if;
 p_nickname=btrim(p_nickname);
 if p_nickname is null or char_length(p_nickname) not between 1 and 24 then raise exception '昵称为1–24字。'; end if;
 begin update tour_private.tour_members set nickname=p_nickname where group_id=p_group_id and user_id=auth.uid();
 exception when unique_violation then raise exception '组内已有这个昵称，请使用不同的昵称。'; end;
 return tour_private.tour_get_group(p_group_id);
end; $$;

revoke all on function tour_private.tour_get_group(uuid),tour_private.tour_create_group(text,text),tour_private.tour_join_group(text,text),tour_private.tour_rate_park(uuid,text,integer),tour_private.tour_rename_member(uuid,text) from public,anon;
grant execute on function tour_private.tour_get_group(uuid),tour_private.tour_create_group(text,text),tour_private.tour_join_group(text,text),tour_private.tour_rate_park(uuid,text,integer),tour_private.tour_rename_member(uuid,text) to authenticated;

-- Only narrow SECURITY INVOKER entry points are in the exposed public schema.
create function public.tour_get_group(p_group_id uuid) returns jsonb language sql security invoker set search_path = '' as $$select tour_private.tour_get_group($1)$$;
revoke all on function public.tour_get_group(uuid) from public,anon;
grant execute on function public.tour_get_group(uuid) to authenticated;
create function public.tour_create_group(p_name text,p_nickname text) returns jsonb language sql security invoker set search_path = '' as $$select tour_private.tour_create_group($1,$2)$$;
revoke all on function public.tour_create_group(text,text) from public,anon;
grant execute on function public.tour_create_group(text,text) to authenticated;
create function public.tour_join_group(p_invite text,p_nickname text) returns jsonb language sql security invoker set search_path = '' as $$select tour_private.tour_join_group($1,$2)$$;
revoke all on function public.tour_join_group(text,text) from public,anon;
grant execute on function public.tour_join_group(text,text) to authenticated;
create function public.tour_rate_park(p_group_id uuid,p_park_code text,p_score integer) returns jsonb language sql security invoker set search_path = '' as $$select tour_private.tour_rate_park($1,$2,$3)$$;
revoke all on function public.tour_rate_park(uuid,text,integer) from public,anon;
grant execute on function public.tour_rate_park(uuid,text,integer) to authenticated;
create function public.tour_rename_member(p_group_id uuid,p_nickname text) returns jsonb language sql security invoker set search_path = '' as $$select tour_private.tour_rename_member($1,$2)$$;
revoke all on function public.tour_rename_member(uuid,text) from public,anon;
grant execute on function public.tour_rename_member(uuid,text) to authenticated;
commit;
