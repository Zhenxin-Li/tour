(function(root){'use strict';
function summary(snapshot,code){const members=snapshot?.members||[],ratings=(snapshot?.ratings||[]).filter(r=>r.park_code===code&&Number.isInteger(r.score)&&r.score>=1&&r.score<=5&&members.some(m=>m.user_id===r.user_id));return {count:ratings.length,total:members.length,average:ratings.length?ratings.reduce((s,r)=>s+r.score,0)/ratings.length:null,ratings};}
function rank(parks,snapshot){return parks.map(p=>({...p,...summary(snapshot,p.code)})).sort((a,b)=>(b.average??-1)-(a.average??-1)||b.count-a.count||a.short.localeCompare(b.short,'zh-CN'));}
function invite(value){try{const u=new URL(value);return u.searchParams.get('group')||new URLSearchParams(u.hash.slice(1)).get('group')||''}catch(e){return String(value).trim()}}
const api={summary,rank,invite};root.GroupModel=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
