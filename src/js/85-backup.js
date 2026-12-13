//#BK
const RP=['day','week','month','year'],DRX=/^\d{4}-\d\d-\d\d$/;
function cleanEv(x){if(!x||typeof x!='object'||typeof x.id!='string'||!/^[\w.-]{1,60}$/.test(x.id)||typeof x.text!='string'||!DRX.test(x.date||'')||(x.type!='lich'&&x.type!='nk'))return null;
 const nk=x.type=='nk',time=/^\d\d:\d\d$/.test(x.time||'')?x.time:'',rep=!nk&&RP.includes(x.rep)?x.rep:'none';
 return{id:x.id,type:x.type,text:x.text.slice(0,2000),date:x.date,time,rep,from:!nk&&DRX.test(x.from||'')?x.from:'',to:!nk&&DRX.test(x.to||'')?x.to:'',alarm:!nk&&!!time&&!!x.alarm,imgs:Array.isArray(x.imgs)?x.imgs.filter(m=>typeof m=='string'&&m.startsWith('data:image/')).slice(0,24):[]}}
//#/BK
function exportBk(){const d=new Date(),o={app:'thoitiet',v:1,date:d.toISOString(),events:EV,cities:WS.city,settings:{lang,fs:localStorage.fs,ff:localStorage.ff,unit:localStorage.unit,rem:localStorage.rem}},
 a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'}));a.download=`thoitiet-${d.getFullYear()}${p2(d.getMonth()+1)}${p2(d.getDate())}.json`;
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast(t('bkok')+': '+EV.length)}
async function putMany(a){const db=await DBP;await new Promise((res,rej)=>{const tr=db.transaction('ev','readwrite'),st=tr.objectStore('ev');a.forEach(x=>st.put(x));tr.oncomplete=res;tr.onerror=rej});await loadEv()}
$('#fBk').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
 try{const o=JSON.parse(await f.text());if(o.app!='thoitiet'||!Array.isArray(o.events))throw 0;const ok=o.events.map(cleanEv).filter(Boolean);
  if(!confirm(t('rsq').replace('{n}',ok.length)))return;
  await putMany(ok);
  (Array.isArray(o.cities)?o.cities:[]).forEach(c=>{if(c&&typeof c.name=='string'&&isFinite(c.lat)&&isFinite(c.lon)&&!wlist().some(x=>wkey(x)==wkey(c)))WS.city.push({id:'c'+Date.now()+Math.random().toString(36).slice(2,5),name:c.name.slice(0,80),full:String(c.full||c.name).slice(0,160),lat:+c.lat,lon:+c.lon})});
  wSave();refresh();renderW();toast(t('rsok')+': '+ok.length)}catch(x){toast(t('rsbad'),3000)}};
