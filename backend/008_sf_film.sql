-- Extend destination codes only; keep group membership and own-vote checks unchanged.
begin;
alter table tour_private.tour_ratings drop constraint tour_ratings_park_code_check;
alter table tour_private.tour_ratings add constraint tour_ratings_park_code_check check(park_code in ('zion','brca','care','cany','meve','chcu','monument','grca','jotr','deva','arch','antelope','horseshoe','sedona','pefo','blca','la-griffith','la-hollywood','la-universal','la-santamonica','la-venice','la-getty','la-broad','la-disneyhall','la-market','la-littletokyo','la-artsdistrict','la-lacma','la-urbanlight','la-tarpits','la-beverly','la-warner','la-disneyland','sf-bridge','sf-alcatraz','sf-wharf','sf-park','sf-academy','sf-deyoung','sf-lombard','sf-chinatown','sf-ferry','sf-palace','sf-painted','sf-twinpeaks','sf-sfmoma','sf-exploratorium','sf-coit','sf-presidio','sf-dolores','sf-union','sd-balboa','sd-zoo','sd-midway','sd-coronado','sd-lajolla','sd-oldtown','sd-gaslamp','sd-seaport','sd-maritime','sd-littleitaly','sd-sunset','sd-cabrillo','sd-torrey','sd-birch','sd-mission','sd-art','sf-asian','la-huntington','sf-chsa','sf-angel','sf-lights','sf-beat','sf-japan','sf-legion','sf-balmy','sf-clarion','sf-hitch','sf-cable','sf-oldmission','sf-fortpoint'));
create or replace function tour_private.tour_rate_park(p_group_id uuid,p_park_code text,p_score integer) returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
 if auth.uid() is null or not exists(select 1 from tour_private.tour_members where group_id=p_group_id and user_id=auth.uid()) then raise exception '只有组员可以评分。' using errcode='42501'; end if;
 if p_park_code is null or p_park_code not in ('zion','brca','care','cany','meve','chcu','monument','grca','jotr','deva','arch','antelope','horseshoe','sedona','pefo','blca','la-griffith','la-hollywood','la-universal','la-santamonica','la-venice','la-getty','la-broad','la-disneyhall','la-market','la-littletokyo','la-artsdistrict','la-lacma','la-urbanlight','la-tarpits','la-beverly','la-warner','la-disneyland','sf-bridge','sf-alcatraz','sf-wharf','sf-park','sf-academy','sf-deyoung','sf-lombard','sf-chinatown','sf-ferry','sf-palace','sf-painted','sf-twinpeaks','sf-sfmoma','sf-exploratorium','sf-coit','sf-presidio','sf-dolores','sf-union','sd-balboa','sd-zoo','sd-midway','sd-coronado','sd-lajolla','sd-oldtown','sd-gaslamp','sd-seaport','sd-maritime','sd-littleitaly','sd-sunset','sd-cabrillo','sd-torrey','sd-birch','sd-mission','sd-art','sf-asian','la-huntington','sf-chsa','sf-angel','sf-lights','sf-beat','sf-japan','sf-legion','sf-balmy','sf-clarion','sf-hitch','sf-cable','sf-oldmission','sf-fortpoint') then raise exception '景点无效。'; end if;
 if p_score is null then delete from tour_private.tour_ratings where group_id=p_group_id and user_id=auth.uid() and park_code=p_park_code;
 elsif p_score between 1 and 5 then
 insert into tour_private.tour_ratings(group_id,user_id,park_code,score) values(p_group_id,auth.uid(),p_park_code,p_score)
 on conflict(group_id,user_id,park_code) do update set score=excluded.score,updated_at=now();
 else raise exception '评分必须为1–5分。'; end if;
 return tour_private.tour_get_group(p_group_id);
end; $$;
commit;
