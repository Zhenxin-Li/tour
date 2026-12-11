(function(root){'use strict';
class GroupAPI {
 constructor(config){this.url=(config.supabaseUrl||'').replace(/\/$/,'');this.key=config.publishableKey||'';this.storageKey='tour-group-session:'+this.url;this.session=null;this.pending=null;try{this.session=JSON.parse(localStorage.getItem(this.storageKey)||'null')}catch(e){} }
 get configured(){const local=typeof location!=='undefined'&&['localhost','127.0.0.1'].includes(location.hostname)&&/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(this.url);return (/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(this.url)||local)&&!!this.key&&!this.key.startsWith('sb_secret_');}
 async request(path,body,token){let response;try{response=await fetch(this.url+path,{method:'POST',headers:{'Content-Type':'application/json',apikey:this.key,...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(body),signal:AbortSignal.timeout(15000)})}catch(e){throw new Error('连接失败，请检查网络后重试。尚未确认保存。')}
 let result;try{result=await response.json()}catch(e){throw new Error('服务器返回异常，请稍后重试。')}
 if(!response.ok){const error=new Error(result.message||result.msg||result.error_description||'同步失败，请稍后重试。');error.status=response.status;throw error;}return result;}
 async token(){if(!this.configured)throw new Error('多人评分服务尚未连接。');if(this.session?.access_token&&this.session.expires_at*1000>Date.now()+60000)return this.session.access_token;
 if(this.pending)return this.pending;this.pending=(async()=>{let session;if(this.session?.refresh_token){session=await this.request('/auth/v1/token?grant_type=refresh_token',{refresh_token:this.session.refresh_token});}else{session=await this.request('/auth/v1/signup',{});}
 if(!session.access_token)throw new Error('无法建立评分身份，请联系网站管理者检查匿名登录配置。');session.expires_at=session.expires_at||Math.floor(Date.now()/1000)+session.expires_in;this.session=session;try{localStorage.setItem(this.storageKey,JSON.stringify(session))}catch(e){throw new Error('浏览器无法保存评分身份，请允许本站本地存储。')}return session.access_token;})();try{return await this.pending}finally{this.pending=null}}
 async rpc(name,args){return this.request('/rest/v1/rpc/'+name,args,await this.token());}
 create(name,nickname){return this.rpc('tour_create_group',{p_name:name,p_nickname:nickname})}
 join(invite,nickname){return this.rpc('tour_join_group',{p_invite:invite,p_nickname:nickname})}
 get(id){return this.rpc('tour_get_group',{p_group_id:id})}
 rate(id,code,score){return this.rpc('tour_rate_park',{p_group_id:id,p_park_code:code,p_score:score})}
 rename(id,nickname){return this.rpc('tour_rename_member',{p_group_id:id,p_nickname:nickname})}
}
root.GroupAPI=GroupAPI;
})(window);
