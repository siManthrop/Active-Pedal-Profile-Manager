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
const s=scripts[4];
run(s.slice(s.indexOf('const enc76='),s.indexOf('function readFeel85')));
run('const N=9.80665;'+s.slice(s.indexOf('function parseMeasurement77'),s.indexOf("$('measurement77').addEventListener")));
const dir=process.argv[3];
if(dir)fs.mkdirSync(dir,{recursive:true});
const golden=JSON.parse(fs.readFileSync('tests/expected.json','utf8'));
let count=0;
ctx.save=(bytes,expected)=>{
 const file=String(++count);
 assert.equal(bytes.at(-1),10);
 const digest=crypto.createHash('sha256').update(bytes).digest('hex');
 assert.equal(digest,golden[count-1],'Changed native bytes for case '+count);
 if(dir){fs.writeFileSync(dir+'/'+file+'.bin',bytes);fs.writeFileSync(dir+'/'+file+'.json',JSON.stringify(expected))}
};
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
