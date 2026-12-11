const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const M=require('./dist/group-model.js');
const members=[{user_id:'a',nickname:'甲'},{user_id:'b',nickname:'乙'},{user_id:'c',nickname:'丙'}];
const data={members,ratings:[{user_id:'a',park_code:'zion',score:5},{user_id:'b',park_code:'zion',score:4},{user_id:'c',park_code:'brca',score:2},{user_id:'outsider',park_code:'zion',score:1}]};
assert.deepEqual({...M.summary(data,'zion'),ratings:undefined},{count:2,total:3,average:4.5,ratings:undefined});
assert.equal(M.summary(data,'chcu').average,null,'Unrated must not become zero');
assert.equal(M.summary(data,'brca').average,2,'Only submitted votes count');
assert.equal(M.summary({...data,ratings:data.ratings.filter(r=>r.user_id!=='b')},'zion').average,5,'Clearing a score removes it from average');
assert.deepEqual(M.rank([{code:'brca',short:'布莱斯'},{code:'zion',short:'锡安'},{code:'chcu',short:'查科'}],data).map(p=>p.code),['zion','brca','chcu']);
assert.equal(M.invite('https://example.com/tour/#spots=zion&group=abc'),'abc');
assert.equal(M.invite('https://example.com/tour/?group=abc'),'abc');
assert.equal(M.invite('abc'),'abc');
const html=fs.readFileSync('dist/index.html','utf8');for(const f of ['group-config.js','group-model.js','group-api.js','group-ui.js','groups.css'])assert(html.includes(f)&&fs.existsSync('dist/'+f));
assert(fs.readFileSync('dist/app.js','utf8').includes("params.delete('spots')"),'Selection must preserve invitation hash');
// API tests use a controlled transport only; they do not claim a real cloud deployment.
const storage=new Map(),calls=[];let mode='ok';const ctx={window:{},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},AbortSignal,Date,fetch:async(url,options)=>{calls.push({url,...options});if(mode==='offline')throw Error('offline');if(mode==='reject')return{ok:false,status:403,json:async()=>({message:'只有组员可以评分。'})};return{ok:true,json:async()=>url.includes('/signup')?{access_token:'test-access',refresh_token:'test-refresh',expires_in:3600,user:{id:'a'}}:url.includes('/token?')?{access_token:'refreshed-access',refresh_token:'refreshed-token',expires_in:3600}:{id:'group1',members}}}};
vm.createContext(ctx);vm.runInContext(fs.readFileSync('dist/group-api.js','utf8'),ctx);
(async()=>{const api=new ctx.window.GroupAPI({supabaseUrl:'https://example.supabase.co',publishableKey:'sb_publishable_example'});assert(api.configured);await api.rate('group1','zion',5);assert.equal(calls.length,2);assert(calls[0].url.endsWith('/auth/v1/signup'));assert.equal(calls[1].headers.Authorization,'Bearer test-access');assert.deepEqual(JSON.parse(calls[1].body),{p_group_id:'group1',p_park_code:'zion',p_score:5});await api.rate('group1','zion',null);assert.equal(JSON.parse(calls.at(-1).body).p_score,null);assert.equal(calls.filter(c=>c.url.endsWith('/signup')).length,1,'Reuse browser identity');api.session.expires_at=0;await api.get('group1');assert(calls.some(c=>c.url.includes('grant_type=refresh_token')));mode='reject';await assert.rejects(()=>api.rate('group1','zion',4),/只有组员/);mode='offline';await assert.rejects(()=>api.get('group1'),/尚未确认保存/);assert(!new ctx.window.GroupAPI({supabaseUrl:'https://example.supabase.co',publishableKey:'sb_secret_wrong'}).configured);console.log('PASS: rating averages, missing votes, ranking, invitation preservation, identity reuse/refresh and visible network failures. Live database connectivity is verified separately.');})().catch(e=>{console.error(e);process.exitCode=1});
