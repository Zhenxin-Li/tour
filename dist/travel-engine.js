(function(root){'use strict';
const D=root.TravelData,day=86400000,byId=Object.fromEntries(D.CITIES.map(c=>[c.id,c]));
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),cash=n=>Math.round((n+Number.EPSILON)*100)/100;
function validDate(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(s||''))return false;let t=new Date(s+'T00:00:00Z');return !isNaN(t)&&t.toISOString().slice(0,10)===s}
function add(s,n){if(!validDate(s))throw Error('日期格式无效');return new Date(Date.parse(s+'T00:00:00Z')+n*day).toISOString().slice(0,10)}
function diff(a,b){return Math.round((Date.parse(b+'T00:00:00Z')-Date.parse(a+'T00:00:00Z'))/day)}
function http(u){try{let x=new URL(u);return x.protocol==='https:'||x.protocol==='http:'?x.href:''}catch(e){return ''}}
function distance(a,b){let r=Math.PI/180,x=(b.lat-a.lat)*r,y=(b.lng-a.lng)*r,z=Math.sin(x/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(y/2)**2;return 6371*2*Math.atan2(Math.sqrt(z),Math.sqrt(1-z))}
function validateQuote(q){
 if(!q||!['transport','hotel'].includes(q.type))throw Error('报价类型无效');
 if(!validDate(q.date)||!Number.isFinite(q.amount)||q.amount<0||q.amount>1000000)throw Error('报价日期或金额无效');
 if(!Number.isFinite(q.fx)||q.fx<=0||q.fx>100||!['USD','CNY','EUR','GBP'].includes(q.currency))throw Error('汇率必须是1单位原币折合多少美元，且大于0');
 if(q.currency==='USD'&&q.fx!==1)throw Error('美元汇率必须为1');
 if(!Number.isInteger(q.people)||q.people<1||q.people>8)throw Error('报价成人数应为1-8');
 if(!http(q.source))throw Error('请附有效的报价来源网址');
 if(q.type==='transport'){
  if(![q.from,q.to].every(id=>D.CITIES.some(c=>c.id===id)||/^[A-Z]{3}$/.test(id))||q.from===q.to||!['flight','rail','bus','custom'].includes(q.mode))throw Error('交通起终点或方式无效');
  if(!Number.isInteger(q.offset)||q.offset<0||q.offset>2)throw Error('到达日期应为出发日、次日或第三日');
  for(let k of ['hours','baggage','ground'])if(!Number.isFinite(q[k])||q[k]<0||q[k]>10000)throw Error('时长、行李或接送费用无效');
 }else{
  if(!byId[q.city]||!q.name||!validDate(q.checkout)||diff(q.date,q.checkout)<1||diff(q.date,q.checkout)>60)throw Error('住宿城市、名称或退房日期无效');
  if(!Number.isInteger(q.rooms)||q.rooms<1||q.rooms>8||!Number.isFinite(q.fees)||q.fees<0||q.fees>1000000)throw Error('客房数或额外费用无效');
  if(q.stars!==null&&(!Number.isFinite(q.stars)||q.stars<1||q.stars>5))throw Error('星级应为1-5或留空');
  if(q.rating!==null&&(![5,10].includes(q.scale)||!Number.isFinite(q.rating)||q.rating<0||q.rating>q.scale))throw Error('评分不得超过所选的5分或10分制');
  if((q.lat===null)!==(q.lng===null))throw Error('经纬度需要同时填写');
  if(q.lat!==null&&(!Number.isFinite(q.lat)||Math.abs(q.lat)>90||!Number.isFinite(q.lng)||Math.abs(q.lng)>180))throw Error('经纬度无效');
 }return q;
}
function validateSettings(s){if(!Number.isInteger(s.flex)||s.flex<0||s.flex>7)throw Error('出发顺延天数应为0-7');if(!validDate(s.start)||!validDate(s.end)||diff(s.start,s.end)<1||diff(s.start,s.end)>90)throw Error('请选择1-90天的有效旅行时间段');if(!s.cities?.length)throw Error('请先选择景点或住宿城市');if(s.cities.length>D.CITIES.length||new Set(s.cities).size!==s.cities.length)throw Error('城市选择无效');for(let c of s.cities)if(!byId[c]||!Number.isInteger(s.nights[c])||s.nights[c]<1||s.nights[c]>14)throw Error('每个城市请安排1-14晚');if(!Number.isInteger(s.people)||s.people<1||s.people>8||!Number.isInteger(s.rooms)||s.rooms<1||s.rooms>s.people)throw Error('人数或房间数无效');if(s.origin&&!/^[A-Z]{3}$/.test(s.origin))throw Error('出发机场请填3位IATA代码，或留空');if(s.first&&!s.cities.includes(s.first))throw Error('固定首站不在城市列表中');return s}
function groups(parks){return D.CITIES.map(c=>{let ps=parks.filter(p=>D.cityFor(p)===c.id);if(!ps.length)return null;let nights=ps.every(p=>root.Trip?.isCity(p))?root.Trip.cityDays(ps):Math.ceil(ps.reduce((n,p)=>n+p.days,0));return {...c,parks:ps,nights:clamp(nights,1,14)}}).filter(Boolean)}
function node(id){return byId[id]||{id,name:id,en:id,airport:id,lat:null,lng:null}}
const modeName={flight:'飞机',rail:'火车',bus:'长途公交',custom:'预约接送'};
function link(provider,type,x){let p=D.PROVIDERS.find(p=>p.id===provider);if(!p)return '';if(type==='hotel'&&provider==='booking'){let q=new URLSearchParams({ss:x.name||node(x.city).en,checkin:x.date,checkout:x.checkout,group_adults:String(x.people),no_rooms:String(x.rooms),group_children:'0',selected_currency:'USD'});return p.hotel+'?'+q}
 if(type==='transport'&&provider==='ctrip'){let a=node(x.from).airport,b=node(x.to).airport;if(a&&b)return 'https://flights.ctrip.com/international/search/oneway-'+a.toLowerCase()+'-'+b.toLowerCase()+'?depdate='+x.date+'&adult='+x.people+'&cabin=y'}
 return type==='hotel'?p.hotel:p.flight;
}
function searchText(type,x){return type==='hotel'?`${x.name||node(x.city).en} | 入住 ${x.date} 退房 ${x.checkout} | ${x.people}成人 ${x.rooms}间房 | 请含税及强制费用`:`${node(x.from).en} (${node(x.from).airport||'无商业机场，请查地面转场'}) → ${node(x.to).en} (${node(x.to).airport||'无商业机场，请查地面转场'}) | ${x.date} | ${x.people}位成人 | 单程 | 核对行李与两端接送`}
function estimates(from,to){let a=node(from),b=node(to),pair=[from,to].sort().join('|'),base=(mode,lo,hi,hours,offset,note,url)=>({mode,lo,hi,hours,offset,note,source:url,estimated:true});
 if(pair==='la|sd')return [base('rail',35,80,4,0,'Pacific Surfliner约3小时车程，另留车站衔接；先查施工。','https://www.pacificsurfliner.com/plan-your-trip/alerts/travel-advisories/'),base('bus',25,65,4.5,0,'直达长途巴士规划预留，站点与日期另查。','https://www.flixbus.com/'),base('flight',100,280,5,0,'机票与机场往返接送合计规划预留；门到门未必快于火车。','https://www.google.com/travel/flights')];
 if(pair==='la|las')return [base('bus',35,100,6,0,'洛杉矶—拉斯维加斯巴士，具体站点与班次另查。','https://www.flixbus.com/'),base('flight',110,300,5,0,'含两端接送的机票规划预留。','https://www.google.com/travel/flights')];
 if(pair==='la|sf')return [base('flight',120,300,5,0,'SFO/OAK与LAX/BUR比较；航班加两端接送预留。','https://www.google.com/travel/flights'),base('bus',45,110,9,0,'长途巴士约全天，须核对到站位置。','https://www.flixbus.com/'),base('rail',75,180,14,1,'Coast Starlight等须从湾区车站衔接，按跨日安排预留；不是旧金山市内直达高铁。','https://www.amtrak.com/coast-starlight-train')];
 if(a.airport&&b.airport)return [base('flight',120,450,7,0,'仅为门户机场航班与接送预留；不代表存在直飞。偏远机场班次与酒店末段须另确认。','https://www.google.com/travel/flights')];
 if(a.lat===null||b.lat===null)return [];let km=distance(a,b);return [base('custom',Math.max(100,km*.65),Math.max(250,km*1.4),Math.max(3,km/60),km>650?1:0,'此段未确认固定公共交通。按最多4人/车估算预约司机，必须先询价；非运营商报价。','https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(a.en)+'&destination='+encodeURIComponent(b.en)+'&travelmode=transit')];
}
function legOptions(from,to,date,s,quotes){let rows=quotes.filter(q=>q.type==='transport'&&q.from===from&&q.to===to&&q.date===date&&q.people===s.people).map(q=>({from,to,date,mode:q.mode,lo:cash((q.amount+q.baggage+q.ground)*q.fx*s.people),hi:cash((q.amount+q.baggage+q.ground)*q.fx*s.people),hours:q.hours,offset:q.offset,note:q.note||'用户录入的每人交通报价，含另填的行李和接送；非自动实时结果。',source:q.source,estimated:false,quoteId:q.id}));
 if(s.allowEstimates)rows.push(...estimates(from,to).map(e=>({...e,from,to,date,lo:e.lo*(e.mode==='custom'?Math.ceil(s.people/4):s.people),hi:e.hi*(e.mode==='custom'?Math.ceil(s.people/4):s.people)})));
 if(s.publicOnly)rows=rows.filter(q=>q.mode!=='custom');
 return rows.sort((a,b)=>Number(a.estimated)-Number(b.estimated)||objective(a,s)-objective(b,s));
}
function objective(r,s){return r.hi+(s.preference==='balanced'?r.hours*(s.timeValue||15)*s.people:0)}
function lodging(city,date,checkout,s,quotes){let qs=quotes.filter(q=>q.type==='hotel'&&q.city===city&&q.date===date&&q.checkout===checkout&&q.people===s.people&&q.rooms===s.rooms).map(q=>({city,date,checkout,name:q.name,lo:cash((q.amount+q.fees)*q.fx),hi:cash((q.amount+q.fees)*q.fx),estimated:false,quoteId:q.id,source:q.source}));
 if(qs.length)return qs.sort((a,b)=>a.hi-b.hi)[0];if(!s.allowEstimates)return null;let c=byId[city],n=diff(date,checkout);return {city,date,checkout,name:c.name+'住宿区域预留',lo:c.lo*n*s.rooms,hi:c.hi*n*s.rooms,estimated:true,source:'https://www.booking.com/searchresults.zh-cn.html',note:'每房每晚区域规划假设，已按晚数与房间数计算，不是任何酒店的实际报价。'};
}
function optimize(settings,quotes){let s={...settings,timeValue:settings.timeValue??15};validateSettings(s);quotes=quotes.filter(q=>{try{validateQuote(q);return true}catch(e){return false}});let n=s.cities.length,approx=n>7,limit=approx?180:Infinity,results=[],tested=0;
 const finish=state=>{let last=state.order.at(-1);let opts=s.origin&&s.roundTrip?legOptions(last,s.origin,state.date,s,quotes):[null];for(let leg of opts){let end=leg?add(state.date,leg.offset):state.date;if(end>s.end)continue;let r={...state,end,legs:leg?[...state.legs,leg]:state.legs,lo:state.lo+(leg?.lo||0),hi:state.hi+(leg?.hi||0),hours:state.hours+(leg?.hours||0),estimated:state.estimated+(leg?.estimated?1:0),privateNeeded:state.privateNeeded||leg?.mode==='custom'};r.fullQuote=r.estimated===0;r.rank=objective(r,s);r.days=diff(r.start,end)+1;results.push(r)}};
 // Different arrival offsets must remain separate states; higher prices may reach an available hotel date.
 for(let flex=0;flex<=s.flex;flex++){let start=add(s.start,flex);if(start>=s.end)continue;let states=[{order:[],date:start,start,stays:[],legs:[],lo:0,hi:0,hours:0,estimated:0,privateNeeded:false}];
  for(let step=0;step<n;step++){let next=[];for(let state of states)for(let city of s.cities){if(state.order.includes(city)||(!step&&s.first&&city!==s.first))continue;let from=state.order.at(-1)||s.origin,opts=from?legOptions(from,city,state.date,s,quotes):[null];let offsets=new Map();for(let l of opts){let key=(l?.offset||0)+':'+Number(!!l?.estimated);if(!offsets.has(key))offsets.set(key,l)}
   for(let leg of offsets.values()){let date=leg?add(state.date,leg.offset):state.date,checkout=add(date,s.nights[city]);if(checkout>s.end)continue;let h=lodging(city,date,checkout,s,quotes);if(!h)continue;next.push({order:[...state.order,city],date:checkout,start,stays:[...state.stays,h],legs:leg?[...state.legs,leg]:state.legs,lo:state.lo+(leg?.lo||0)+h.lo,hi:state.hi+(leg?.hi||0)+h.hi,hours:state.hours+(leg?.hours||0),estimated:state.estimated+(leg?.estimated?1:0)+(h.estimated?1:0),privateNeeded:state.privateNeeded||leg?.mode==='custom'});tested++}
  }let uniqueStates=new Map();for(let state of next){let key=[...state.order].sort().join(',')+'|'+state.order.at(-1)+'|'+state.date+'|'+(state.estimated===0);let prior=uniqueStates.get(key);if(!prior||objective(state,s)<objective(prior,s))uniqueStates.set(key,state)}next=[...uniqueStates.values()];next.sort((a,b)=>objective(a,s)-objective(b,s));states=next.slice(0,limit);if(!states.length)break}for(let st of states)finish(st);
 }
 results.sort((a,b)=>Number(b.fullQuote)-Number(a.fullQuote)||a.rank-b.rank);let unique=new Set(),best=[];for(let r of results){let key=r.order.join(',')+'|'+r.start+'|'+r.stays.map(h=>h.date).join(',');if(unique.has(key))continue;unique.add(key);r.budgetFit=!s.cap||r.hi<=s.cap;best.push(r);if(best.length===8)break}
 return {plans:best,tested,approx,settings:s,warning:approx?'8个及以上城市采用有限宽度搜索，结果是候选方案，不保证全局最优。':'对当前城市顺序、出发日和已支持到达日偏移进行枚举；报价仅限已录入集合。'};
}
function hotelScore(h,parks,offer,s){let city=byId[h.city],ps=parks.filter(p=>D.cityFor(p)===h.city),hasLocation=Number.isFinite(h.lat)&&Number.isFinite(h.lng),km=hasLocation&&ps.length?ps.reduce((n,p)=>n+distance(h,p),0)/ps.length:null,loc=km===null?null:clamp(100-km*(['sf','la','sd'].includes(h.city)?3:1.1),0,100),rating=h.rating!==null?h.rating/h.scale*100:null,night=offer?(offer.amount+offer.fees)*offer.fx/(diff(offer.date,offer.checkout)*offer.rooms):null,price=night===null?null:clamp(s.hotelCap/night*75,0,100),transit=h.transit??null,parts=[['位置',loc,40],['住客评分',rating,30],['房价',price,20],['交通',transit,10]],known=parts.filter(x=>x[1]!==null),weight=known.reduce((a,x)=>a+x[2],0),score=weight?Math.round(known.reduce((a,x)=>a+x[1]*x[2],0)/weight*(.7+.3*weight/100)):0;
 return {score,tier:score>=80?'green':score>=65?'amber':'red',km,night,coverage:weight,parts,provisional:weight<100};
}
function parseImport(raw){let x=JSON.parse(raw);if(x.version!==1||!Array.isArray(x.quotes)||x.quotes.length>500)throw Error('请导入本站导出的版本1报价JSON，最多500条');return x.quotes.map((q,i)=>({...validateQuote(q),id:String(q.id||'import-'+i),source:http(q.source)}))}
root.TravelEngine={validDate,add,diff,http,distance,validateQuote,validateSettings,groups,node,modeName,link,searchText,legOptions,lodging,optimize,hotelScore,parseImport};
if(typeof module!=='undefined')module.exports=root.TravelEngine;
})(typeof window==='undefined'?globalThis:window);
