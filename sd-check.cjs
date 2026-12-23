const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
global.window=global;for(const f of ['data.js','la-data.js','sf-data.js','sd-data.js'])vm.runInThisContext(fs.readFileSync('dist/'+f,'utf8'));
global.Trip=require('./dist/routes.js');const B=require('./dist/budget.js'),M=require('./dist/group-model.js');
const sd=PARKS.filter(p=>p.group==='sd'),pick=(...codes)=>PARKS.filter(p=>codes.includes(p.code));
assert.equal(PARKS.length,68);assert.equal(sd.length,16);assert.equal(sd.filter(p=>p.core).length,8);assert.equal(new Set(PARKS.map(p=>p.code)).size,68);
for(const p of sd){assert(fs.existsSync('dist/'+p.image));for(const field of ['hours','fee','transit','duration','intro','official'])assert(p[field]);assert(p.lat>32.6&&p.lat<33&&p.lng>-117.4&&p.lng<-117);assert(p.photoCredit.author&&p.photoCredit.license&&p.photoCredit.source.startsWith('https://commons.wikimedia.org/wiki/File:'))}
const preset=pick('sd-zoo','sd-balboa','sd-midway','sd-seaport','sd-gaslamp','sd-oldtown','sd-lajolla','sd-coronado','sd-littleitaly');
assert.equal(Trip.estimate(preset).min,4);let s={...B.defaults,people:2,days:4,cap:4000,year:2026},p=B.independent(preset,s);
assert.equal(p.days,4);assert(!p.privateNeeded);assert.equal(p.rows.filter(r=>r.id==='sd-transit').length,1);assert.equal(p.rows.find(r=>r.id==='sd-transit').hi,56);assert(!p.rows.some(r=>r.id==='entry-nonresident'));assert(!p.rows.some(r=>r.id==='sd-ferry'));
assert.equal(p.rows.find(r=>r.id==='local-sd-zoo').hi,156);assert.equal(p.rows.find(r=>r.id==='local-sd-midway').hi,82);
let ferry=B.independent(preset,{...s,sdFerry:true});assert.equal(ferry.rows.find(r=>r.id==='sd-ferry').hi,36);
let cab=B.independent(pick('sd-cabrillo'),s);assert(cab.privateNeeded);assert.equal(cab.rows.find(r=>r.id==='sd-cabrillo-transfer').hi,120);cab=B.independent(pick('sd-cabrillo'),{...s,sdCabrilloBus:true});assert(!cab.privateNeeded);assert(!cab.rows.some(r=>r.id==='sd-cabrillo-transfer'));
assert.equal(B.legPrice(sd[0],sd[1],s).hi,0);let mixed=B.independent(pick('la-griffith','sd-balboa'),s);assert.equal(mixed.days,3);assert(mixed.rows.some(r=>r.id==='la-transit'));assert(mixed.rows.some(r=>r.id==='sd-transit'));assert(mixed.rows.some(r=>r.id.startsWith('leg-')&&r.hi===160));
let allcity=B.independent(pick('sf-bridge','la-griffith','sd-balboa'),s);assert.equal(allcity.days,5);assert.equal(Trip.sortStops(pick('sf-bridge','la-griffith','sd-balboa')).map(x=>x.group).join(','),'sf,la,sd');
assert.equal(B.independent(PARKS.slice(0,16),s).days,28);assert(!B.fits({...p,full:true},{...s,cap:1}));assert(!B.fits({...p,full:true},{...s,days:3}));assert(B.fits({...p,full:true},s));
let tight={...s,days:1,cap:300,allowPartial:true};assert(B.candidates(preset,tight).some(p=>B.fits(p,tight)&&!p.full&&p.missing.length));
assert.equal(M.summary({members:[{user_id:'a'}],ratings:[{user_id:'a',park_code:'sd-balboa',score:5}]},'sd-balboa').average,5);
const migration=fs.readFileSync('backend/005_asian_art_museum.sql','utf8');for(const p of PARKS)assert.equal(migration.split("'"+p.code+"'").length-1,2);
console.log('PASS: 68 destinations; SD16/core8, local photos/credits, 4-day itinerary, fare deduplication, optional ferry, weekday Cabrillo fallback, cross-city routes, scores and budget/day filters.');
