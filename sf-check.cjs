const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
global.window=global;for(const f of ['data.js','la-data.js','sf-data.js'])vm.runInThisContext(fs.readFileSync('dist/'+f,'utf8'));
global.Trip=require('./dist/routes.js');const B=require('./dist/budget.js'),M=require('./dist/group-model.js');
const sf=PARKS.filter(p=>p.group==='sf'),pick=(...codes)=>PARKS.filter(p=>codes.includes(p.code));
assert.equal(PARKS.length,65);assert.equal(sf.length,31);assert.equal(sf.filter(p=>p.core).length,8);assert.equal(new Set(PARKS.map(p=>p.code)).size,65);
for(const p of sf){assert(fs.existsSync('dist/'+p.image));for(const field of ['hours','fee','transit','duration','intro','official'])assert(p[field]);assert(p.lat>37.7&&p.lat<37.9&&p.lng > -122.55&&p.lng < -122.3);assert(p.photoCredit.author&&p.photoCredit.license&&p.photoCredit.source.startsWith('https://commons.wikimedia.org/wiki/File:'))}
const preset=pick('sf-bridge','sf-presidio','sf-palace','sf-lombard','sf-wharf','sf-alcatraz','sf-ferry','sf-chinatown','sf-union');
assert.equal(Trip.estimate(preset).min,3);let s={...B.defaults,people:2,days:3,cap:3000,year:2026},p=B.independent(preset,s);
assert.equal(p.days,3);assert(!p.privateNeeded);assert.equal(p.rows.filter(r=>r.id==='sf-transit').length,1);assert(Math.abs(p.rows.find(r=>r.id==='sf-transit').hi-34.2)<1e-9);assert(!p.rows.some(r=>r.id==='entry-nonresident'));
assert.equal(p.rows.find(r=>r.id==='local-sf-alcatraz').hi,130);assert(!p.rows.some(r=>r.id==='sf-cable'));
let cable=B.independent(preset,{...s,sfCable:true});assert.equal(cable.rows.find(r=>r.id==='sf-cable').hi,18);assert.equal(B.independent(preset,{...s,year:2027,sfCable:true}).rows.find(r=>r.id==='sf-cable').hi,30);
assert.equal(B.legPrice(preset[0],preset[1],s).hi,0);assert.equal(Trip.legFor(preset[0],preset[1]).kind,'transit');
let mixed=B.independent(pick('sf-bridge','la-griffith'),s);assert.equal(mixed.days,3);assert(mixed.rows.some(r=>r.id==='sf-transit'));assert(mixed.rows.some(r=>r.id==='la-transit'));assert(mixed.rows.some(r=>r.id.startsWith('leg-')&&r.hi===600));
assert.equal(B.independent(PARKS.slice(0,16),s).days,28);assert.equal(Trip.sortStops(preset)[0].code,'sf-bridge');
assert(!B.fits({...p,full:true},{...s,cap:1}));assert(!B.fits({...p,full:true},{...s,days:2}));assert(B.fits({...p,full:true},s));
let tight={...s,days:1,cap:300,allowPartial:true};assert(B.candidates(preset,tight).some(p=>B.fits(p,tight)&&!p.full&&p.missing.length));
assert.equal(M.summary({members:[{user_id:'a'}],ratings:[{user_id:'a',park_code:'sf-bridge',score:5}]},'sf-bridge').average,5);
const migration=fs.readFileSync('backend/008_sf_film.sql','utf8');for(const p of PARKS)assert.equal(migration.split("'"+p.code+"'").length-1,2);
const alca=Trip.TOURS.find(t=>t.id==='sf-alcatraz');let fixed=B.fixed(alca,pick('sf-alcatraz'),s);assert(fixed.rows.some(r=>r.id==='tour-sf-alcatraz'));assert(!fixed.rows.some(r=>r.id==='local-sf-alcatraz'));assert(fixed.rows.some(r=>r.id==='sf-transit'));
console.log('PASS: 65 destinations, 31 SF photos/credits, 8 core landmarks, 3-day itinerary, no duplicated ferry/Muni costs, optional cable car, mixed-city transfers, score summaries and strict budget/day filters.');
const museum=pick('sf-asian');assert.equal(museum.length,1);assert.equal(museum[0].visitHours,3);
const mb=B.independent(museum,s);assert.equal(mb.rows.find(r=>r.id==='local-sf-asian').hi,40);assert.equal(mb.rows.filter(r=>r.id==='sf-transit').length,1);assert(!mb.privateNeeded);
assert.equal(M.summary({members:[{user_id:'a'},{user_id:'b'}],ratings:[{user_id:'a',park_code:'sf-asian',score:5},{user_id:'b',park_code:'sf-asian',score:3}]},'sf-asian').average,4);

const film=Trip.sortStops(sf.filter(p=>p.filmStop));
assert.deepEqual(film.map(p=>p.code),['sf-oldmission','sf-union','sf-legion','sf-fortpoint']);
assert.equal(Trip.cityDays(film),1);
for(const [i,p] of film.entries()){
 assert.equal(p.filmStop.order,i+1);
 assert(p.filmStop.scene && p.filmStop.film && p.filmStop.leg);
 if(i<3)assert.equal(Trip.legFor(p,film[i+1]).text,p.filmStop.leg);
}
assert.equal(B.independent(film,s).rows.filter(r=>r.id==='sf-film-bart').length,1);
