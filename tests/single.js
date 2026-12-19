// The first 100 cases are checked separately. All comparisons below refer to case 101.
const baseShared={...feel,beforeStop85:'Normal',afterStop85:'Normal',effects:Array(7).fill('Off'),xMin85:0,stroke:60,travelScale:60,cap:8};
brake(DATA.classes[0],baseShared);
for(const [i,spec] of FX_SPEC.entries())for(const item of spec)for(const k of item.values.keys()){
 const fx=FX_SPEC.map(s=>Object.fromEntries(s.map(p=>[p.key,p.values.slice()])));
 const v=fx[i][item.key];
 v[k]=item.kind==='bool'?!v[k]:v[k]+(v[k]===item.max||v.length===2&&k===0&&v[k]===v[1]?-1:1);
 brake(DATA.classes[0],{...baseShared,fx});
}
for(const [k,v] of Object.entries({damping:'Off',friction:'Off',pressDamp:8,releaseDamp:14,pressFriction:4,releaseFriction:10,beforeStop85:'Soft',afterStop85:'Firm',cap:7,stroke:61})){
 brake(DATA.classes[0],{...baseShared,[k]:v});
}
for(let i=0;i<7;i++)brake(DATA.classes[0],{...baseShared,effects:EFFECTS.map((_,k)=>k===i?'On':'Off')});
