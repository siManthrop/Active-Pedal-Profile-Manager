'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const html=fs.readFileSync(process.argv[2]||'Active-Pedal-Profile-Manager.html','utf8');
const scripts=Array.from(html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g),m=>m[1]);
assert.equal(scripts.length,5);
assert.doesNotMatch(html,/\bREG7[67]\b|native76Table|factory(?:Table|Profile|CSV|Filters)77|PActive_factory_comparison|\d{4}_[^"\s]+_set\.bin/i);
assert.ok(html.includes('id="evidencePage"'));
assert.ok(scripts[4].includes('const enc76='));
assert.ok(scripts[4].includes('function readFeel85'));
for(const i of [1,2,4])new vm.Script(scripts[i]);
const E=JSON.parse(scripts[3]),DATA=JSON.parse(scripts[0]);
const ctx=vm.createContext({TextEncoder,TextDecoder,crypto:crypto.webcrypto,DATA,E,assert});
const run=s=>vm.runInContext(s,ctx);
run(scripts[1]);
assert.equal(run('nativeMinFromMmShared(15,60)'),25);
assert.equal(run('nativeMinFromMmShared(15,50)'),30);
assert.equal(run('boundedShared(60,60,nativeMinFromMmShared(15,60))'),45);
for(const val of [-1,60,61,NaN,Infinity])assert(Number.isNaN(run('nativeMinFromMmShared('+val+',60)')));
assert.ok(html.includes("strokeInput.addEventListener('input',syncFromMm,true)"));
assert.ok(html.includes('id="confirmDialog"'));
assert.equal((html.match(/id="confirmDialog"/g)||[]).length,1);
assert.doesNotMatch(html,/tnAck|cnAck|TestBench|v15 raw/i);
console.log('PASS X-Min conversion and limits, shared dialog and distribution checks.');
// Update check: version comparison, one allowed address, version shown everywhere.
for(const [tag,current,newer] of [['v1.1.0','1.1.0',false],['v1.0.3','1.1.0',false],['v1.1.1','1.1.0',true],['v1.10.0','1.9.9',true],['v2.0','1.9.9',true],['v1.1','1.1.0',false]])assert.equal(run(`isNewerRelease('${tag}','${current}')`),newer);
for(const bad of ['','latest','v1','v1.1.0-beta','1.1.0/../x'])assert.throws(()=>run(`isNewerRelease('${bad}')`));
assert.ok(html.includes('<title>Active Pedal Profile Manager '+run('APP_VERSION')+' '));
assert.deepEqual(html.match(/connect-src [^;]*/g),['connect-src https://api.github.com/repos/siManthrop/Active-Pedal-Profile-Manager/releases/latest']);
assert.doesNotMatch(html,/tone\s*\/\s*pulse/i);
console.log('PASS update check.');
// Friction model against rounded recordings: [maximum force, curve force, setting, measured change or force].
assert.equal(run("frictionBranches(40,{friction:'Off',pressFriction:50,releaseFriction:50},90).loop"),0);
for(const [max,force,setting,add] of [[90,17.4,50,36],[90,17.4,100,71],[90,59,50,36],[90,59,100,71],[101,31.2,10,8.3],[101,35.2,10,8.6],[101,17.4,25,19.8],[101,31.2,25,19.3],[101,12.1,50,39],[35,10.3,10,2.9],[35,17.5,10,3.1]]){
 assert.ok(Math.abs(run(`frictionBranches(${force},{friction:'On',pressFriction:${setting},releaseFriction:0},${max}).press`)-force-add)<=Math.max(1,.05*add));
}
for(const [max,force,setting,release] of [[90,10.5,10,5.3],[90,43.1,10,36.3],[90,81.9,10,74.6],[90,10.5,100,5.2],[90,43.1,100,21.6],[90,81.9,100,40.7],[101,31.2,10,22.4],[101,35.2,10,27.8],[101,17.4,25,7.9],[101,31.2,25,15.1],[35,10.3,10,7.3],[35,17.5,10,14.5]]){
 assert.ok(Math.abs(run(`frictionBranches(${force},{friction:'On',pressFriction:0,releaseFriction:${setting}},${max}).release`)-release)<=1);
}
// High settings, pressing only: [maximum force, setting, measured change].
for(const [max,setting,add] of [[64,20,10.23],[35,20,5.6],[64,30,15.22],[64,40,20.37],[64,50,25.49],[35,30,8.4],[35,40,11.17],[35,50,13.91]])assert.ok(Math.abs(run(`frictionBranches(20,{friction:'On',pressFriction:${setting},releaseFriction:${setting}},${max}).press`)-20-add)<=.2);
// Repeat series, three slow presses per setting: [maximum force, press, release, press change, release change].
for(const [max,press,release,add,cut] of [[35,3,3,1.01,.84],[35,5,5,1.38,1.36],[35,10,10,2.8,2.8],[64,1,1,.55,.71],[64,2,2,.95,1.01],[64,3,3,1.53,1.61],[64,5,5,2.57,2.77],[64,10,10,5.16,5.09],[64,5,0,2.55,.03],[64,0,5,.1,2.69],[101,1,1,.98,.84],[101,2,2,1.53,1.64],[101,3,3,2.5,2.3],[101,5,5,4.02,3.98]]){
 const b=run(`frictionBranches(25,{friction:'On',pressFriction:${press},releaseFriction:${release}},${max})`);
 assert.ok(Math.abs(b.press-25-add)<=.25&&Math.abs(25-b.release-cut)<=.25);
}
for(const force of [35,80,170])for(const mode of ['Release only','Even split','Press only'])for(const target of [0,2,4,12]){
 const h=run(`frictionForLoop(${target},${force},'${mode}')`);
 assert.ok(h.reached&&Math.abs(h.loop-target)<=.008*force+1e-9);
 assert.equal(h.friction,h.pressFriction||h.releaseFriction?'On':'Off');
 if(mode==='Release only')assert.equal(h.pressFriction,0);
 if(mode==='Press only')assert.equal(h.releaseFriction,0);
}
const capped=run("frictionForLoop(60,40,'Release only')");
assert.equal(capped.reached,false);assert.equal(capped.releaseFriction,run('releaseCeiling'));assert.equal(capped.loop,20);
for(const bad of ["NaN,40,'Release only'","-1,40,'Release only'","4,0,'Release only'","4,40,'Other'"])assert.throws(()=>run('frictionForLoop('+bad+')'));
// Press friction included in Y-Max: pressing to full travel takes the requested force, control points stay the same.
for(const pressFriction of ['Auto',0,3,10,100])for(const friction of ['Auto','On','Off'])for(const cap of [180,40]){
 ctx.fitSettings={friction,pressFriction,cap};
 const q=run(`(()=>{const c=DATA.classes.find(c=>c.name==='GT3 / LMGT3'),a=calculate(c,{...DEFAULTS,...fitSettings}),b=calculate(c,{...DEFAULTS,...fitSettings,fitPress:true});
  return {force:a.force,low:b.force,target:b.target,limited:a.limited===b.limited,press:frictionBranches(b.force,b.vals,b.force).press,same:a.points.every((p,i)=>p.x===b.points[i].x&&p.y===b.points[i].y),start:deadzoneForce(b.force,b.deadzone),errors:b.errors.length,on:b.vals.friction==='On'&&b.vals.pressFriction>0};})()`);
 assert.ok(!q.errors&&q.limited&&q.same&&q.target===q.force&&Math.abs(q.press-q.force)<1e-9&&Math.abs(q.start-2.7)<=.005*q.low+1e-9);
 assert.equal(q.low<q.force,q.on);
}
// ABS: measured strengths are returned unchanged, others are interpolated.
assert.deepEqual(JSON.parse(run('JSON.stringify([absEffect(10,20),absEffect(50,10),absEffect(20,50),absEffect(80,30).above,absEffect(5,20).estimated])')),[{swing:[1.1,1.8],rise:[2,5],above:false,estimated:false},{swing:[5.6,11.6],rise:[8,16],above:false,estimated:false},{swing:[2.1500000000000004,3.7],rise:[3,7.5],above:false,estimated:false},true,true]);
console.log('PASS friction model, release limit and hysteresis targets.');
// Damping model against recorded resistance in kgf per mechanical stroke per second: [setting, measured].
for(const [max,setting,measured] of [[90,0,1.2],[101,0,1.4],[101,5,1.36],[101,10,2.7],[101,15,3.9],[90,25,5.8],[90,50,11.1],[90,50,13.9],[90,75,16.5],[90,100,21.9],[90,100,27.7]]){
 assert.ok(Math.abs(run(`dampingForce(${setting},73.67,${max})`)/measured-1)<=.2,'Damping '+setting);
}
// Series with high settings, released without foot contact: resistance and free return from 30 to 5% in ms.
for(const [max,setting,measured,ms] of [[64,20,4.2,137],[64,30,6.4,222],[64,40,8.5,303],[64,50,10.6,383],[64,60,12.6,462],[64,70,14.7,540],[64,80,16.9,618],[64,90,19,696],[64,100,21,774],[101,50,13.2,321],[101,100,26.4,650]]){
 assert.ok(Math.abs(run(`dampingForce(${setting},73.67,${max})`)/measured-1)<=.03,'High damping '+setting);
 assert.ok(Math.abs(run(`returnTime(${setting},${max})`)/ms-1)<=.13,'Return '+setting);
}
for(const max of [35,64,101])for(const speed of [50,200,500])for(const target of [2,7,15]){
 const h=run(`dampingForForce(${target},${speed},${max})`);
 assert.ok(h.setting===0||h.setting>=5);
 assert.equal(h.force,run(`dampingForce(${h.setting},${speed},${max})`));
 assert.equal(h.reached,Math.abs(h.force-target)<=run(`dampingStep(${max})`)*speed/73.67);
}
assert.equal(run('dampingForForce(7,200,101)').setting,10);assert.equal(run('dampingForForce(7,200,64)').setting,12);
assert.equal(run('dampingForForce(0,200,90)').setting,0);assert.equal(run('dampingForForce(0,200,90)').reached,false);
assert.equal(run('dampingForForce(250,200,90)').setting,100);assert.equal(run('dampingForForce(250,200,90)').reached,false);
for(const bad of ['NaN,200,90','-1,200,90','7,0,90','7,NaN,90','7,200,NaN'])assert.throws(()=>run('dampingForForce('+bad+')'));
// Damping example: same end position for every setting, later with more damping. Free return matches the recordings.
const at=(s,t)=>run(`exampleTravel(${s})`).find(p=>p[0]>=t-1e-9)[1];
for(const s of [0,10,20,50])assert.ok(Math.abs(at(s,.99)-40/64)<.01);
assert.ok(at(0,.2)>at(10,.2)&&at(10,.2)>at(20,.2)&&at(20,.2)>at(50,.2)&&at(50,1.3)>at(20,1.3));
for(const [s,ms] of [[20,137],[30,222],[50,383],[60,462],[100,774]]){
 const p=run(`exampleTravel(${s},()=>0,2,.3,3)`);const i=p.findIndex(q=>q[1]<=.05),[a,b]=[p[i-1],p[i]],time=a[0]+(b[0]-a[0])*(a[1]-.05)/(a[1]-b[1]);assert.ok(Math.abs(time*1000/ms-1)<=.16,'Example return '+s);
}
// Friction example: easing off by 8 kgf moves the pedal only if the loop is narrower. It always returns fully.
for(const [s,moves] of [[0,true],[3,true],[10,false],[30,false]]){
 const p=run(`exampleTravel(0,frictionFoot,3.2,0,${s})`),x=t=>p.find(q=>q[0]>=t-1e-9)[1];
 assert.equal(x(.79)-x(1.79)>.005,moves,'Ease off '+s);assert.ok(Math.abs(x(.79)-(40-.512*s)/64)<.01);assert.ok(x(3.2)<.001);
}
// Time to the end position: the same for 50 and 80 kgf, longer with damping. Friction changes the position instead.
for(const [s,time] of [[0,.0103],[10,.0427],[20,.1145],[50,.3452],[100,.7356]])for(const f of [50,80])assert.ok(Math.abs(run(`timeToEnd(${s},${f}).time`)-time)<=.0002,'Time '+s);
for(const [s,a,b] of [[0,.495,.792],[3,.471,.768],[10,.415,.712],[30,.255,.552]])for(const [f,end] of [[50,a],[80,b]]){const r=run(`timeToEnd(0,${f},${s})`);assert.ok(Math.abs(r.end-end)<.001&&r.time<=.02);}
for(const [set,press,release] of [[[10,0],35.12,30],[[0,10],30,24.88],[[10,10],35.12,24.88]]){const r=run(`exampleBranches(30,${JSON.stringify(set)})`);assert.ok(Math.abs(r.press-press)<1e-9&&Math.abs(r.release-release)<1e-9);}
// Fast press of a real profile: ends on the press curve at constant force, sinks further with more damping, and matches the example model on a straight curve.
{const q=s=>run(`fastPress(calculate(DATA.classes.find(c=>c.name==='GT3 / LMGT3'),{...DEFAULTS,damping:'On',pressDamp:'${s}'}))`),a=q(10),b=q(20),c=q(50);
 assert.ok(a.sink>0&&b.sink>a.sink&&c.sink>b.sink&&a.time<b.time&&b.time<c.time&&Math.abs(a.end-c.end)<1e-9&&a.points.at(-1)[1]===a.hold);
 const s=run(`fastPress({errors:[],vals:{damping:'On',pressDamp:50,friction:'Off'},force:101,travel:DAMP.stroke,sample:u=>({profileX:u*DAMP.stroke,final:101*u})})`);assert.ok(Math.abs(s.time-.3452)<.002,'Fast press time '+s.time);
 assert.equal(run("fastPress(calculate(DATA.classes[0],{...DEFAULTS,damping:'Off'}))"),null);}
console.log('PASS damping model and damping targets.');
const s=scripts[4];
run(s.slice(s.indexOf('const enc76='),s.indexOf('function readFeel85')));
run('const N=9.80665;'+s.slice(s.indexOf('function parseMeasurement77'),s.indexOf("$('measurement77').addEventListener")));
const dir=process.argv[3];
if(dir)fs.mkdirSync(dir,{recursive:true});
const golden=JSON.parse(fs.readFileSync('tests/expected.json','utf8'));
let count=0;
// Brake files differ from 1.0.3 only in the output mapping. Check it, then restore the old mapping before hashing.
function legacyMapping(bytes,expected){
 ctx.mapBytes=bytes;ctx.mapExpected=expected;
 return run(`(()=>{
  const top=pbFields(mapBytes.slice(0,-1)),key=f=>pbGet(pbFields(f.v),1),num=v=>v?new DataView(v.buffer,v.byteOffset,8).getFloat64(0,true):0;
  const old=pbFields(nativeBase(2,mapExpected.id).slice(0,-1)).filter(f=>f.f===41);
  for(const f of top.filter(f=>f.f===41&&[2,3].includes(key(f)))){
   const m=pbFields(pbGet(pbFields(f.v),2)),axis=pbFields(pbGet(pbFields(pbGet(m,3)),7));
   if(num(pbGet(axis,13))!==mapExpected.force||num(pbGet(m,8))!==(key(f)===3?mapExpected.deadzone:0))throw Error('Wrong output mapping');
  }
  return concat(...top.map(f=>f.f===41?old.find(o=>key(o)===key(f)).raw:f.raw),new Uint8Array([10]));
 })()`);
}
ctx.save=(bytes,expected)=>{
 const file=String(++count);
 assert.equal(bytes.at(-1),10);
 bytes=expected.mode===2?legacyMapping(bytes,expected):bytes;
 const digest=crypto.createHash('sha256').update(bytes).digest('hex');
 assert.equal(digest,golden[count-1],'Changed native bytes for case '+count);
 if(dir){fs.writeFileSync(dir+'/'+file+'.bin',bytes);fs.writeFileSync(dir+'/'+file+'.json',JSON.stringify(expected))}
};
for(const [settings,check] of [
 [{friction:'Off'},o=>o.press===o.release&&o.press>0&&o.full>27.9],
 [{friction:'On',pressFriction:2,releaseFriction:5},o=>o.press>0&&o.release>o.press&&o.full<28],
 [{friction:'On',pressFriction:20,releaseFriction:0},o=>o.press===0&&o.release>0],
 [{friction:'Off',deadzoneKg:0},o=>o.start===0&&o.press===0&&o.release===0]
]){
 ctx.outputSettings=settings;
 const o=run("outputRange(calculate(DATA.classes.find(c=>c.name==='GT3 / LMGT3'),{...DEFAULTS,...outputSettings}))");
 assert.ok(check(o),JSON.stringify([settings,o]));
}
// Output mapping: Position selects group 2 instead of 3 and changes nothing else. checkShared verifies the exported selection.
{const files=run(`(()=>{const c=DATA.classes.find(c=>c.name==='GT3 / LMGT3'),id='1234567890123456789';return ['Force','Position'].map(mapping=>exportProfile(calculate(c,{...DEFAULTS,mapping}),id));})()`);ctx.files=files;
 const r=run(`(()=>{const chosen=g=>pbGet(pbFields(pbGet(pbFields(g.v),2)),5)??0,key=g=>pbGet(pbFields(g.v),1),top=files.map(b=>pbFields(b.slice(0,-1)));return {selected:top.map(t=>t.filter(f=>f.f===41&&chosen(f)).map(key)),other:top.map(t=>t.filter(f=>f.f!==41||![2,3].includes(key(f))).map(f=>hex(f.raw)).join()),rest:top.map(t=>t.filter(f=>f.f===41&&[2,3].includes(key(f))).map(f=>pbFields(pbGet(pbFields(f.v),2)).filter(h=>h.f!==5).map(h=>hex(h.raw)).join()).join())};})()`);
 assert.equal(JSON.stringify(r.selected),'[[3],[2]]');assert.equal(r.other[0],r.other[1]);assert.equal(r.rest[0],r.rest[1]);
 const o=run("(()=>{const r=calculate(DATA.classes.find(c=>c.name==='GT3 / LMGT3'),{...DEFAULTS,mapping:'Position'});return {...outputRange(r),travel:r.travel}})()");assert.ok(o.press===0&&o.release===0&&o.full===o.travel);
 assert.ok(run("calculate(DATA.classes[0],{...DEFAULTS,mapping:'Other'}).errors.length")>0);
 for(const [s,f,m] of [[10,10,1],[30,10,3.2],[50,10,5.3],[10,20,.28],[30,20,.81],[50,20,1.4],[10,30,.11],[30,30,.34],[50,30,.59],[30,40,.2],[50,40,.34],[30,50,.13],[50,50,.22]]){const a=run(`absEffect(${s},${f},true)`);assert.ok(a.swing[0]<=m*1.05&&a.swing[1]>=m*.95,'Position swing '+[s,f,a.swing]);}}
console.log('PASS output deadzone, empty travel and output mapping.');
run(fs.readFileSync('tests/cases.js','utf8'));
assert.equal(count,100);
run(fs.readFileSync('tests/single.js','utf8'));
assert.equal(count,157);
console.log('PASS 157 exports across brake, clutch and throttle. Checked caps, X-Min, names and measurement input.');
// Exercise the same selection and CSV handlers used in the Evidence tab.
assert.ok(html.includes(fs.readFileSync('LICENSE','utf8').trim()));
assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'));
assert.ok(html.includes('https://doi.org/10.3390/machines12020135'));
assert.ok(html.includes('https://doi.org/10.3390/wevj17020109'));
const elements={evidenceType:{addEventListener(name,fn){this[name]=fn}},datasetRights:{}};
let clickCSV,downloaded;
const evidenceCtx=vm.createContext({
 E:JSON.parse(scripts[3]), $:id=>elements[id],choice(){elements.evidenceType.value='Throttle points'},
 table(){},resetButton(id,fn){assert.equal(id,'evidenceCSV');clickCSV=fn},
 dl(name,content,type){assert.equal(type,'text/csv');downloaded=content}
});
const start=s.indexOf("// Rights are assigned by dataset.");
const end=s.indexOf('// Native pedal role controls',start);
assert.ok(start>0&&end>start);
vm.runInContext('const rows=k=>E[k].slice(1);\n'+s.match(/^function csv\(.*$/m)[0]+'\n'+s.slice(start,end),evidenceCtx);
assert.equal(Object.keys(evidenceCtx.E).length,15);
for(const [key,dataset] of Object.entries(evidenceCtx.E)){
 const own=key==='Validation';
 elements.evidenceType.value=key;elements.evidenceType.change();downloaded=null;clickCSV();
 assert.equal(elements.datasetRights.textContent.includes('CC BY-SA 4.0'),own,key);
 const lines=downloaded.split('\r\n');
 assert.equal(lines.length,dataset.length,key);
 for(const [i,row] of dataset.entries()){
  const prefix=row.map(x=>'"'+String(x??'').replaceAll('"','""')+'"').join(',')+',';
  assert.ok(lines[i].startsWith(prefix),key);
  const suffix=lines[i].slice(prefix.length);
  assert.match(suffix,/^"(?:[^"]|"")*","(?:[^"]|"")*","(?:[^"]|"")*"$/);
  if(!i)continue;
  assert.equal(suffix.includes('CC BY-SA 4.0'),own,key);
  if(own)assert.ok(suffix.includes('siManthrop'));
  if(suffix.includes('E-E12'))assert.ok(suffix.includes('CC BY 4.0')&&suffix.includes('Chunrong He'));
  if(key==='Clutch points')assert.ok(suffix.includes('E-T01'));
  if(key==='Brake low load')assert.ok(suffix.includes('E-T02'));
  if(key==='Throttle points')assert.ok(suffix.includes('E-'+({M:'T01',N:'T02',R:'T03'})[row[1]]));
 }
}
console.log('PASS license scope, selection and CSV credits across all 15 Evidence tables.');
