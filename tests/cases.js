const id='2026121912345600000';
function brake(c,settings={}){
 const r=calculate(c,{...DEFAULTS,sim:'AC',customName:'Bremse Ä',...settings});
 const bytes=exportProfile(r,id);
 save(bytes,{mode:2,id,name:r.name,points:r.points.map(p=>[p.x,p.y]),force:r.force,deadzone:r.deadzone,min:r.s.xMin85||0,max:(r.s.xMin85||0)+r.xmax,feel:r.vals,effects:r.effects,fx:r.fx});
 return r;
}
for(const c of DATA.classes)for(const gOn of [true,false])brake(c,{gOn});
const feel={damping:'On',pressDamp:7,releaseDamp:13,friction:'On',pressFriction:3,releaseFriction:9,beforeStop:'Soft',afterStop:'Firm'};
for(const side of [0,1]){
 const fx=FX_SPEC.map(row=>Object.fromEntries(row.map(p=>[p.key,p.values.map(()=>p.kind==='bool'?!!side:side?p.max:p.min)])));
 const r=brake(DATA.classes[0],{...feel,beforeStop85:'Soft',afterStop85:'Firm',fx,effects:Array(7).fill(side?'On':'Off'),xMin85:25,stroke:60,cap:8});
 assert.equal(r.travel,45);assert.equal(r.force,8);assert.equal(r.xmax,75);assert.equal(r.limited,true);
}
for(const mode of [1,3]){
 for(const row of E[mode===1?'Clutch models':'Throttle profiles'].slice(1)){
  for(const min of [0,20]){
   const stroke=60,travel=boundedShared(mode===1?row[8]:row[1],stroke,min),settings={tStroke:stroke,cStroke:stroke,cPeakPos:row[3],cFixedF:Math.max(20,row[11]),cFixedA:row[12],cSmooth:row[10]};
   const state={settings,preset:row[0],points:mode===1?[[0,1.5],[travel*row[3]/100,row[1]],[travel,row[2]]]:Array.from({length:101},(_,i)=>[travel*i/100,(row[2]+(row[3]-row[2])*(i/100)**row[5])/N]),bitePercent:row.slice(6,8)};
   const opts={id,name:row[0],xmin:min,feel,bite:min>0,fade:min===0};
   const out=candidate76(mode,state,opts);
   save(out.bytes,{mode,id,name:out.name,points:out.points,force:out.force,min,max:min+100*travel/stroke,feel,settings,opts,bite:state.bitePercent});
   assert.throws(()=>candidate76(mode,state,{...opts,name:'bad\nname'}));
   assert.throws(()=>candidate76(mode,state,{...opts,xmin:100}));
   if(mode===1){assert.equal(out.force,row[1]);assert.equal(out.points[4][1],100);assert.equal(out.points[7][1],row[2]/row[1]*100);assert.throws(()=>candidate76(1,{...state,bitePercent:[80,20]},opts))}
  }
 }
}
for(const val of [NaN,-1,60])assert.ok(calculate(DATA.classes[0],{...DEFAULTS,deadzoneKg:val}).errors.length);
// Same field order as a SimPro export with a deadzone. SimPro omits a zero.
for(const [cap,kg,percent] of [[180,2.7,8],[20,2.7,14],[20,0,0],[20,.05,0]]){
 const r=calculate(DATA.classes[0],{...DEFAULTS,cap,deadzoneKg:kg,gOn:false});
 assert.equal(r.deadzone,percent);assert.ok(Math.abs(deadzoneForce(r.force,r.deadzone)-kg)<=r.force/200+1e-9);
}
for(const deadzone of [0,3]){
 const r=calculate(DATA.classes[0],{...DEFAULTS,deadzoneKg:deadzone}),m=pbFields(exportProfile(r,id).slice(0,-1)).filter(f=>f.f===41).map(f=>pbFields(f.v)).find(f=>pbGet(f,1)===3);
 assert.equal(pbFields(pbGet(m,2)).map(f=>f.f).join(),deadzone?'3,4,5,7,8,9':'3,4,5,7,9');
}
assert.ok(Math.abs(deadzoneForce(34.4,3)-1)<=.1);
for(const val of [NaN,-1,100,101])assert.ok(calculate(DATA.classes[0],{...DEFAULTS,xMin85:val}).errors.length);
assert.throws(()=>brake(DATA.classes[0],{cap:181}));
assert.throws(()=>nativePosition85(20,49,60));
assert.throws(()=>exportProfile(calculate(DATA.classes[0],DEFAULTS),"bad"));
assert.equal(parseMeasurement77('time_ms;travel_mm;force_n\n0;0;0\n10;10;9.80665')[1][1],1);
for(const input of ['travel_mm,force_n,force_n\n0,0,0\n1,1,1','time_s,travel_mm,force_n\n2,0,0\n1,1,1','v9,v15\n0,0\n1,1','travel_mm,force_n\n0,0\n1,1,1'])assert.throws(()=>parseMeasurement77(input));
