
/* ===== Giao diện: nền thời tiết động ===== */
//#SKY
const SKYS={'clear-day':['#1c6fc4','#3c97e6','#8cc8f4'],'clear-night':['#060b1f','#14234f','#2b4580'],'cloud-day':['#47698f','#7593b6','#b0c4d8'],'cloud-night':['#121a2b','#222e46','#384868'],
 'rain-day':['#374a60','#52697f','#7a8ea4'],'rain-night':['#0a111f','#172339','#293954'],'storm':['#1b1e32','#313555','#4a4f77'],
 'snow-day':['#7a91ab','#acbdd0','#dae4ee'],'snow-night':['#192336','#33435d','#586a87'],'fog-day':['#7b8691','#a0abb5','#cbd2d8'],'fog-night':['#191e26','#2a313c','#424b58']};
function skyKind(code,day){const d=day?'day':'night';if(code==null)return 'clear-'+d;
 if(code>=95)return 'storm';if(code>=85)return 'snow-'+d;if(code>=80)return 'rain-'+d;if(code>=71)return 'snow-'+d;if(code>=51)return 'rain-'+d;if(code>=45)return 'fog-'+d;if(code>=2)return 'cloud-'+d;return 'clear-'+d}
const rn=(a,b)=>(a+Math.random()*(b-a)).toFixed(2);
function skyFx(k){const night=k.endsWith('night'),ty=k.split('-')[0];let h='';
 const clouds=(n,c,a)=>{for(let i=0;i<n;i++)h+=`<i class="cl" style="--y:${rn(2,46)}%;--s:${rn(.7,1.5)};--d:${rn(70,130)}s;--o:-${rn(0,120)}s;--c:${c};--a:${a}"></i>`};
 const drops=n=>{for(let i=0;i<n;i++)h+=`<i class="dr" style="--x:${rn(0,108)}%;--h:${rn(14,30)}px;--t:${rn(.7,1.3)}s;--o:-${rn(0,2)}s"></i>`};
 const flakes=n=>{for(let i=0;i<n;i++)h+=`<i class="fk" style="--x:${rn(0,100)}%;--z:${rn(3,6)}px;--t:${rn(8,15)}s;--o:-${rn(0,15)}s"></i>`};
 const stars=n=>{for(let i=0;i<n;i++)h+=`<i class="sr" style="--x:${rn(0,100)}%;--y:${rn(0,60)}%;--z:${rn(1,2.6)}px;--t:${rn(2,5)}s;--o:-${rn(0,5)}s"></i>`};
 if(ty=='clear'){if(night){stars(36);h+='<i class="moon"></i>'}else{h+='<i class="sun"></i>';clouds(3,'255,255,255',.55)}}
 else if(ty=='cloud'){if(night){stars(18);h+='<i class="moon dim"></i>';clouds(5,'110,125,152',.6)}else{h+='<i class="sun dim"></i>';clouds(6,'255,255,255',.8)}}
 else if(ty=='rain'){clouds(6,night?'62,76,100':'88,104,124',.88);drops(40)}
 else if(ty=='storm'){clouds(7,'52,57,82',.92);drops(44);h+='<i class="bolt"></i>'}
 else if(ty=='snow'){clouds(5,night?'115,130,156':'236,241,248',.82);flakes(32)}
 else{for(let i=0;i<4;i++)h+=`<i class="fg" style="--y:${rn(8,78)}%;--d:${rn(18,34)}s;--o:-${rn(0,20)}s"></i>`;clouds(3,night?'90,100,115':'230,235,240',.55)}
 return h}
let SKYK='';
function skyUpdate(){const c=wsel(),d=c&&getD(c);let code=null,day;
 if(d&&d.fc&&d.fc.current){code=d.fc.current.weather_code;day=!!d.fc.current.is_day}else{const hr=new Date().getHours();day=hr>=6&&hr<18}
 const k=skyKind(code,day);if(k==SKYK)return;SKYK=k;
 const col=SKYS[k],el=$('#sky');document.documentElement.style.setProperty('--sk',`linear-gradient(180deg,${col[0]} 0%,${col[1]} 55%,${col[2]} 100%)`);
 el.className=k;el.innerHTML=localStorage.fx=='0'?'':skyFx(k);el.classList.remove('chg');void el.offsetWidth;el.classList.add('chg');
 const m=document.querySelector('meta[name=theme-color]');if(m)m.content=col[0]}
//#/SKY
let HID=0;
document.addEventListener('visibilitychange',()=>{const h=document.documentElement.classList;
 if(document.hidden){HID=Date.now();h.add('bgp');return}
 h.remove('bgp');if(HID&&Date.now()-HID>6e5&&!LST.length){location.reload();return}
 SKYK='';skyUpdate();renderHome()});
addEventListener('pageshow',e=>{if(e.persisted&&!LST.length)location.reload()});
document.addEventListener('resume',()=>{SKYK='';skyUpdate();renderHome()});
