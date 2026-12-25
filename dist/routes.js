/* Curated transport and tour references, checked 2026-12-10. No live availability. */
(function(root){
const SF_ORDER=["sf-bridge", "sf-fortpoint", "sf-presidio", "sf-palace", "sf-lombard", "sf-wharf", "sf-alcatraz", "sf-coit", "sf-beat", "sf-lights", "sf-cable", "sf-chsa", "sf-hitch", "sf-exploratorium", "sf-ferry", "sf-angel", "sf-chinatown", "sf-union", "sf-sfmoma", "sf-asian", "sf-japan", "sf-painted", "sf-legion", "sf-park", "sf-deyoung", "sf-academy", "sf-oldmission", "sf-dolores", "sf-clarion", "sf-balmy", "sf-twinpeaks"];
const ORDER=SF_ORDER.concat(["la-santamonica", "la-venice", "la-getty", "la-beverly", "la-lacma", "la-urbanlight", "la-tarpits", "la-hollywood", "la-griffith", "la-universal", "la-warner", "la-broad", "la-disneyhall", "la-market", "la-littletokyo", "la-artsdistrict", "la-huntington", "la-disneyland"].concat(["sd-zoo", "sd-balboa", "sd-art", "sd-oldtown", "sd-lajolla", "sd-birch", "sd-torrey", "sd-mission", "sd-sunset", "sd-cabrillo", "sd-maritime", "sd-littleitaly", "sd-midway", "sd-seaport", "sd-gaslamp", "sd-coronado"]).concat(['jotr','deva','zion','brca','care','arch','cany','blca','meve','chcu','monument','antelope','horseshoe','grca','pefo','sedona']));
const TOURS=[
{id:'sf-alcatraz',name:'恶魔岛官方渡轮与监狱语音导览',operator:'Alcatraz City Cruises',kind:'shared',days:.5,hub:'旧金山Pier 33集合往返，不含酒店接送',covers:['sf-alcatraz'],url:'https://alcatrazcitycruises.com/tickets/',note:'含往返渡轮及Cellhouse语音导览；不是全程由向导带队。标准日游预算为规划预留，按所选日期核价。普通海湾巡航不登岛。'},
{id:'sf-chinatown-walk',name:'唐人街志愿者历史步行导览',operator:'San Francisco City Guides',kind:'shared',days:.5,hub:'唐人街指定集合点，步行约1.5-2小时',covers:['sf-chinatown'],url:'https://www.sfcityguides.org/',note:'免费志愿者步行团，欢迎自愿捐款。查看当日主题、集合点及名额；不是全天市区接送团。'},
{id:'zion-bryce',name:'锡安与布莱斯 · 两日一夜',operator:'Incredible Adventures',kind:'shared',days:2,hub:'拉斯维加斯往返',covers:['zion','brca'],url:'https://incadventures.com/tour/bryce-zion-overnight-tour-2-days/',note:'适合把两个公园放在同一趟短途里。通常返回拉斯维加斯；不能默认中途离团前往圆顶礁。'},
{id:'max2',name:'锡安、大峡谷与羚羊谷 · 两日团',operator:'MaxTour',kind:'shared',days:2,hub:'拉斯维加斯往返',covers:['zion','grca','antelope','horseshoe'],url:'https://www.maxtour.co/tours/2-day-grand-canyon-antelope-canyon-tour/',note:'含一晚住宿；锡安是短停，大峡谷为南缘。羚羊谷票及非居民公园费等是否另收，按订单核对。'},
{id:'max3',name:'经典峡谷环线 · 三日团',operator:'MaxTour',kind:'shared',days:3,hub:'拉斯维加斯往返',covers:['zion','brca','monument','grca','antelope','horseshoe'],url:'https://www.maxtour.co/tours/',note:'覆盖景点多，连续乘车时间较长。纪念碑谷车游、羚羊谷票等是否另付，核对所选产品。'},
{id:'grand12',name:'Grand Circle Experience · 十二日小团',operator:'Southwest Adventure Tours',kind:'shared',days:12,hub:'拉斯维加斯往返',covers:['zion','brca','care','arch','cany','meve','monument','grca','antelope','horseshoe'],url:'https://www.southwestadventuretours.com/tours/grand-circle-experience-tours-grand-canyon-national-park/',note:'包含酒店和团车。大峡谷产品页写北缘，必须让运营商确认出发日实际安排；不含Chaco、死亡谷或约书亚树。'},
{id:'death',name:'死亡谷 · 一日接送团',operator:'Bindlestiff Tours',kind:'shared',days:1,hub:'拉斯维加斯往返',covers:['deva'],url:'https://bindlestifftours.com/tours/death-valley-tours-day/',note:'官网目前列周日、周三、周五发团，指定范围酒店接送。高温或道路限制时停靠点可能调整。'},
{id:'joshua',name:'约书亚树 · Hummer观景团',operator:'Adventure Hummer',kind:'shared',days:1,hub:'棕榈泉固定集合点往返',covers:['jotr'],url:'https://adventurehummer.com/faqs/',note:'公共团有棕榈泉市区集合点，不默认到每家酒店接客。具体入园票包含范围须核对。'},
{id:'redjeep',name:'约书亚树 · 私人徒步观景团',operator:'Red Jeep Tours',kind:'private',days:1,hub:'大棕榈泉地区接送',covers:['jotr'],url:'https://www.red-jeep.com/joshua-tree/joshua-tree-national-park-tour/',note:'官网列约6小时，提供大棕榈泉地区接送，可按团队情况调整步行。'},
{id:'arches',name:'拱门国家公园 · 上午观景团',operator:'Moab Adventure Center',kind:'shared',days:.5,hub:'Moab往返',covers:['arch'],url:'https://www.moabadventurecenter.com/tours/arches-national-park-tour-morning-adventure',note:'可申请酒店接送。以观景和短步行为主，不默认徒步到精致拱门脚下。'},
{id:'canyonlands',name:'天空之岛与死马点 · 私人一日团',operator:'Sand & Stars Touring',kind:'private',days:1,hub:'Moab酒店接送',covers:['cany'],url:'https://sandandstars.com/tours/isky.html',note:'6或8小时选项，覆盖Mesa Arch、Grand View Point等；不是峡谷地全部分区。'},
{id:'mesa',name:'Mesa Verde Discovery Tour',operator:'Mild to Wild',kind:'shared',days:1,hub:'Durango接送选项需确认',covers:['meve'],url:'https://mild2wildrafting.com/adventures/mesa-verde-tours/mesa-verde-discovery-tour',note:'完整日产品含Cliff Palace导览预约的选项；注意有些产品在Mancos集合。住宅导览季节性运营。'},
{id:'chaco',name:'Chaco文化遗址 · 专业导览',operator:'Journey Into the Past Tours',kind:'custom',days:1,hub:'Farmington / Bloomfield接送待确认',covers:['chcu'],url:'https://farmingtonnm.org/listings/journey-into-the-past-tours',note:'旅游局说明含交通和午餐，可定制。当前北侧道路受损，需确认南侧进园路线及接送地址。'},
{id:'monument',name:'纪念碑谷 · 纳瓦霍向导车游',operator:'部落公园获准运营商',kind:'custom',days:.5,hub:'游客中心或附近指定集合点',covers:['monument'],url:'https://navajonationparks.org/guided-tour-operators/monument-valley-tour-operators/',note:'谷内约2-3小时产品很多，通常不含拉斯维加斯、Farmington或Page远程接送。是否拼团依运营商。'},
{id:'antelope',name:'上羚羊谷 · 获准向导游览',operator:'Navajo Tours',kind:'shared',days:.5,hub:'Page附近指定集合点',covers:['antelope'],url:'https://navajotours.com/tour-packages/',note:'上谷与下谷是不同产品。确认集合位置、预约时区和Page市内接送；不要把入谷导览当成城际交通。'},
{id:'petrified',name:'石化林 · 私人一日探访',operator:'Dynamic Journey Tours',kind:'private',days:1,hub:'Sedona / Flagstaff接送',covers:['pefo'],url:'https://www.dynamicjourneytours.com/service-page/petrified-forest-adventure/',note:'目前为私人团，可在Flagstaff沿途接送；确认最终返回地址及总时长。'},
{id:'sedona',name:'塞多纳 · 免费步道接驳',operator:'Sedona Shuttle',kind:'transit',days:1,hub:'塞多纳指定Park & Ride',covers:['sedona'],url:'https://sedonashuttle.com/how-to-ride/',note:'这是公共接驳，不是导览团。仅覆盖指定步道，运营日、末班和城内衔接需核对。'}
];
const UTAH='https://www.southwestadventuretours.com/custom-tours/';
const LEG={
'jotr|deva':{title:'棕榈泉至拉斯维加斯',text:'预留1个交通日，按日期比较PSP至LAS机票及中转；死亡谷另参加拉斯维加斯往返团。不假设存在直飞。',kind:'flight',url:'https://bindlestifftours.com/tours/death-valley-tours-day/',label:'死亡谷接送团'},
'deva|zion':{title:'拉斯维加斯至Springdale',text:'死亡谷团返回拉斯维加斯后，再参加锡安接送团或预订商业接送。若继续去布莱斯、圆顶礁，建议整段定制。',kind:'custom',url:UTAH,label:'定制公园转场'},
'zion|brca':{title:'锡安至布莱斯',text:'两园可参加拉斯维加斯往返两日团；若下一站继续向东，须另约司机并确认异地结束，不默认允许中途离团。',kind:'custom',url:TOURS[0].url,label:'查看两园团'},
'brca|care':{title:'布莱斯至Torrey／圆顶礁',text:'建议司机沿12号景观公路送至Torrey，并包含沿途观景；未核实可直接衔接景点的固定公共班车。',kind:'custom',url:UTAH,label:'询价定制接送'},
'care|arch':{title:'Torrey至Moab',text:'上午游圆顶礁，下午安排车辆送Moab。到Moab后可分别参加拱门、峡谷地当地团。',kind:'custom',url:UTAH,label:'询价跨公园线路'},
'care|cany':{title:'Torrey至Moab',text:'预约司机送至Moab；峡谷地天空之岛从Moab参加含酒店接送的导览。',kind:'custom',url:UTAH,label:'定制接送'},
'arch|cany':{title:'同住Moab，不必搬酒店',text:'分两天参加当地团，均返回Moab。园区之间没有可直接串游的常规观光公交。',kind:'tour',url:'https://sandandstars.com/tours/isky.html',label:'天空之岛当地团'},
'cany|blca':{title:'Moab经Grand Junction至Montrose',text:'预约Moab Express至Grand Junction，再衔接Bustang Outrider到Montrose。机场与市区站点不同，必须留转乘时间；黑峡谷另约往返车辆。',kind:'transit',url:'https://moabexpress.com/grand-junction-airport-shuttle/',label:'Moab城际接送'},
'arch|blca':{title:'Moab至Montrose',text:'Moab Express接送至Grand Junction，再搭Bustang Outrider到Montrose；黑峡谷游览另约车辆。班次接不上时增加一晚。',kind:'transit',url:'https://ridebustang.com/routes/durango-grand-junction/',label:'Bustang官方线路'},
'blca|meve':{title:'Montrose至Durango',text:'搭Bustang Outrider南行，预留完整交通日；抵达Durango后另参加梅萨维德一日团。巴士不进入公园。',kind:'transit',url:'https://ridebustang.com/routes/durango-grand-junction/',label:'Bustang班次与站点'},
'meve|chcu':{title:'Durango至Farmington／Bloomfield',text:'按日期核对城际交通；没有合适班次时预约私人接送。Chaco导览需单独确认接送地点，不假设每天有机场或酒店接驳。',kind:'custom',url:'https://farmingtonnm.org/listings/journey-into-the-past-tours',label:'Chaco含交通导览'},
'chcu|monument':{title:'Farmington至纪念碑谷',text:'需要预约跨城车辆或整段定制团；抵达后另参加纳瓦霍向导车游。建议附近住一晚。',kind:'custom',url:UTAH,label:'询价多日定制'},
'monument|antelope':{title:'纪念碑谷至Page',text:'预约私人接送至Page，羚羊谷另按预约时间跟获准向导入谷。纪念碑谷谷内车游不包含这段转场。',kind:'custom',url:'https://navajotours.com/tour-packages/',label:'上羚羊谷导览'},
'monument|horseshoe':{title:'纪念碑谷至Page',text:'预约私人接送，入住Page后再安排马蹄湾；不要在US89路边临时上下车。',kind:'custom',url:'https://horseshoebend.co/',label:'马蹄湾官方交通规则'},
'antelope|horseshoe':{title:'同住Page，可安排同一天',text:'预订含两处接送的组合团，或分别安排市内车辆；确认羚羊谷预约时区，马蹄湾需步行往返约2.4公里。',kind:'tour',url:'https://horseshoebend.co/',label:'停车与开放时间'},
'horseshoe|grca':{title:'Page至大峡谷南缘',text:'预约单程司机／定制团，可按道路情况从Desert View方向游览。优先在南缘住一晚，再用园内巴士和步道游览。',kind:'custom',url:UTAH,label:'询价单程观景转场'},
'antelope|grca':{title:'Page至大峡谷南缘',text:'预约单程接送或参加明确包含南缘的多日团。到达后园内接驳不等于Page往返接驳。',kind:'custom',url:TOURS[1].url,label:'比较拉斯维加斯往返团'},
'grca|pefo':{title:'大峡谷南缘经Flagstaff至石化林',text:'先预约Groome南缘至Flagstaff接驳，在Flagstaff住宿；第二天参加石化林私人一日团并返回。',kind:'transit',url:'https://groometransportation.com/grand-canyon/',label:'南缘至Flagstaff接驳'},
'pefo|sedona':{title:'Flagstaff至Sedona',text:'石化林团返回Flagstaff后，另预约私人接送至Sedona。Groome自2026年10月1日起停开这段服务，不能按旧班次衔接。',kind:'custom',url:'https://groometransportation.com/flagstaff-faq/',label:'Groome停运说明'},
'grca|sedona':{title:'大峡谷南缘至Sedona',text:'可先搭Groome至Flagstaff，再预约私人接送到Sedona；或询价南缘至Sedona直送。Flagstaff至Sedona的原Groome班车已停。',kind:'custom',url:'https://groometransportation.com/flagstaff-faq/',label:'核对接驳变化'},
'cany|meve':{title:'Moab至Durango／Cortez',text:'可询价Moab至Durango的季节性商业接送，再参加梅萨维德当地团；不是随到随走的公交。',kind:'custom',url:'https://hermosatours.net/moab-shuttles.html',label:'询价Moab至Durango接送'}
};
let preferredCityOrder=[];function setCityOrder(ids){preferredCityOrder=[...new Set(ids)].filter(id=>root.TravelData?.CITIES.some(c=>c.id===id))}
function sortStops(parks){
 if(parks.length===4 && parks.every(p=>p.filmStop))return [...parks].sort((a,b)=>a.filmStop.order-b.filmStop.order);
 let applied=preferredCityOrder.length&&parks.every(p=>preferredCityOrder.includes(root.TravelData?.cityFor(p)));return [...parks].sort((a,b)=>(applied?preferredCityOrder.indexOf(root.TravelData.cityFor(a))-preferredCityOrder.indexOf(root.TravelData.cityFor(b)):0)||ORDER.indexOf(a.code)-ORDER.indexOf(b.code))}
const isLA=p=>p.group==='la',isSF=p=>p.group==='sf',isSD=p=>p.group==='sd',isCity=p=>!!p.custom||isLA(p)||isSF(p)||isSD(p);
function cityDays(ps){let full=ps.filter(p=>p.fullDay).length,h=ps.filter(p=>!p.fullDay).reduce((n,p)=>n+p.visitHours,0);return full+Math.ceil(h/6)}
function filmDirections(s){
 const params=new URLSearchParams({api:'1',origin:s.start+', San Francisco, CA',destination:s.end+', San Francisco, CA',travelmode:'transit'});
 return 'https://www.google.com/maps/dir/?'+params;
}
function legFor(a,b){
 if(a.filmStop && b.filmStop?.order===a.filmStop.order+1){
  const s=a.filmStop;
  return {title:a.short+' → '+b.short,text:s.leg,kind:'transit',url:filmDirections(s),label:'查看本段公交换乘'};
 }
if((a.custom||b.custom)&&a.hub===b.hub)return {title:a.short+" → "+b.short,text:"自选景点交通尚未核实。按所选基地查询往返交通；自行填写的额外交通预算另计，不代表景点间有直达公交。",kind:"transit",url:"https://www.google.com/maps/dir/?api=1&origin="+a.lat+","+a.lng+"&destination="+b.lat+","+b.lng+"&travelmode=transit",label:"查询实际公交路线"};
if(isSD(a)&&isSD(b))return {title:a.short+' → '+b.short,text:'到达下一站：'+b.transit+' '+(a.zone===b.zone?'同一区域可结合步行。':'跨区通常预留45-90分钟，海岸远端可能更久。')+' MTS普通公交与Trolley按日汇总；普通区域日票涵盖BREEZE/SPRINTER，渡轮和COASTER另票。',kind:'transit',url:'https://www.google.com/maps/dir/?api=1&origin='+a.lat+','+a.lng+'&destination='+b.lat+','+b.lng+'&travelmode=transit',label:'查看本段公交换乘'};
if((isSD(a)&&isLA(b))||(isLA(a)&&isSD(b)))return {title:a.hub+' → '+b.hub,text:'可乘Amtrak Pacific Surfliner连接Los Angeles Union Station与San Diego Santa Fe Depot，通常约3小时，另留两端市内换乘时间；也可比较直达长途巴士。出行前查铁路施工与替代巴士公告，票价按所选日期确认。',kind:'transit',url:'https://www.pacificsurfliner.com/plan-your-trip/alerts/travel-advisories/',label:'查海岸列车及施工公告'};
if((isSD(a)||isSD(b))&&!(isSF(a)||isSF(b)))return {title:a.hub+' → '+b.hub,text:'经SAN圣地亚哥机场与目的地门户机场转场，随后接住宿基地或当地团；不假设直飞，也不假设机场直达公园。至少预留一个交通日，MTS城市费用不包含这段。',kind:'flight',url:'https://www.google.com/travel/flights',label:'比较门户机场航班'};

if(isSF(a)&&isSF(b))return {title:a.short+' → '+b.short,text:'到达下一站：'+b.transit+' '+(a.zone===b.zone?'同一区域可结合步行，注意坡道。':'跨区通常预留30-60分钟，按班次与步行坡度调整。')+' 市区Muni交通已按日汇总；BART、缆车及渡轮按各自规则。',kind:'transit',url:'https://www.google.com/maps/dir/?api=1&origin='+a.lat+','+a.lng+'&destination='+b.lat+','+b.lng+'&travelmode=transit',label:'查看本段公交换乘'};
if(isSF(a)||isSF(b))return {title:a.hub+' → '+b.hub,text:(isCity(a)&&isCity(b)?'旧金山与南加州城市可比较SFO/OAK与LAX/BUR或SAN航班，或直达长途巴士；本方案按航班与两端机场接送预留。':'经SFO/OAK与目的地门户机场转场，再接住宿基地或当地团，不假设直飞或机场直达公园。')+' 至少预留一个转场日；机票、行李和集合点按日期确认，城市票不包含这段。',kind:'flight',url:'https://www.google.com/travel/flights',label:'比较日期与门户机场'};
if(isLA(a)&&isLA(b))return {title:a.short+' → '+b.short,text:'公共交通：'+b.transit+' '+(a.zone===b.zone?'同一区域可结合步行；':'跨区通常预留45–90分钟，具体按出发时间查询。')+' 城市交通在预算中按日汇总，不逐段重复加价。',kind:'transit',url:'https://www.google.com/maps/dir/?api=1&origin='+a.lat+','+a.lng+'&destination='+b.lat+','+b.lng+'&travelmode=transit',label:'查看本段公交换乘'};
if(isLA(a)||isLA(b)){let park=isLA(a)?b:a;return {title:a.hub+' → '+b.hub,text:park.code==='jotr'?'洛杉矶乘城际巴士至棕榈泉，车站到住宿点另衔接；下一天参加约书亚树当地团。':park.code==='deva'?'洛杉矶乘城际巴士或航班至拉斯维加斯，再参加死亡谷往返团，预留交通日。':'经洛杉矶门户机场与目的地机场转场，接当地团或接送；不假设存在直飞或公园间公交。预留至少一个交通日并核对集合点。',kind:'transit',url:park.code==='jotr'||park.code==='deva'?'https://www.flixbus.com/':'https://www.google.com/travel/flights',label:'查询城际交通'};}
const key=a.code+'|'+b.code;if(LEG[key])return {...LEG[key]};if(a.hub===b.hub)return {title:'同一住宿基地：'+a.hub,text:'可住同一家酒店，分日参加含往返接送的当地团；具体集合点和行李要求以订单为准。',kind:'tour',url:a.official,label:'查看景点官方交通'};if(a.group==='utah'&&b.group==='utah')return {title:a.short+'至'+b.short,text:'建议预约含司机的犹他公园单程线路。所选点之间可能经过其他公园，但不默认包含游览或门票。',kind:'custom',url:UTAH,label:'询价犹他公园转场'};return {title:a.hub+' 至 '+b.hub,text:'这两个基地之间尚未核实可直接衔接的固定班车。按日期比较门户机场航班或预约私人接送；请先落实这段交通，再订不可退酒店。',kind:'custom',url:UTAH,label:'询价定制衔接'}}
function matches(parks,sharedOnly=false){let ids=new Set(parks.map(p=>p.code));return TOURS.map(t=>({...t,matched:t.covers.filter(x=>ids.has(x)),extras:t.covers.filter(x=>!ids.has(x))})).filter(t=>t.matched.length&&(!sharedOnly||t.kind==='shared'||t.kind==='transit')).sort((a,b)=>b.matched.length-a.matched.length||a.extras.length-b.extras.length||a.days-b.days)}
function estimate(parks){if(!parks.length)return {min:0,max:0};if(parks.some(isSD)){let city=cityDays(parks.filter(isSD)),other=parks.filter(p=>!isSD(p));if(!other.length)return {min:city,max:city+1};let n=estimate(other);return {min:city+n.min+1,max:city+n.max+2}}if(parks.some(isSF)){let city=cityDays(parks.filter(isSF)),other=parks.filter(p=>!isSF(p));if(!other.length)return {min:city,max:city+1};let n=estimate(other);return {min:city+n.min+1,max:city+n.max+2}}let all=matches(parks).find(t=>t.matched.length===parks.length&&t.kind==='shared');let local=parks.reduce((n,p)=>n+p.days,0);if(all&&all.days<=3)return {min:all.days,max:all.days+1,shortTour:all};if(parks.every(isLA)){let n=cityDays(parks);return {min:n,max:n+1}}if(parks.some(isLA)){let n=estimate(parks.filter(p=>!isLA(p))),c=cityDays(parks.filter(isLA));return {min:n.min+c+1,max:n.max+c+2}}if(parks.length===16)return {min:28,max:30};if(parks.length===1)return {min:Math.max(1,Math.ceil(local)),max:Math.max(2,Math.ceil(local)+1)};let stops=sortStops(parks),changes=stops.slice(1).filter((p,i)=>p.hub!==stops[i].hub).length;let min=Math.ceil(local+changes*.6+1);return {min,max:min+2}}
if(root.PARKS)ORDER.push(...root.PARKS.filter(p=>p.custom).map(p=>p.code));
root.Trip={setCityOrder,isSD,isSF,isCity,isLA,cityDays,ORDER,TOURS,sortStops,legFor,filmDirections,matches,estimate};if(typeof module!=='undefined')module.exports=root.Trip;
})(typeof window==='undefined'?globalThis:window);
