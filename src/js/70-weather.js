/* ===== Bước 5: thời tiết ===== */
//#WX
let WS={sel:'gps',city:[],gps:null,day:0,tab:'t',data:{},busy:{}};
try{WS.city=JSON.parse(localStorage.wcities||'[]');WS.gps=JSON.parse(localStorage.wgps||'null')}catch(e){}
const tu=c=>localStorage.unit=='F'?c*9/5+32:c,tdeg=c=>Math.round(tu(c))+'°';
const wkey=c=>(+c.lat).toFixed(2)+','+(+c.lon).toFixed(2);
const wlist=()=>(WS.gps?[WS.gps]:[]).concat(WS.city);
const wsel=()=>wlist().find(c=>c.id==WS.sel)||wlist()[0];
const wSave=()=>{localStorage.wcities=JSON.stringify(WS.city)};
function getD(c){const k=wkey(c);if(!WS.data[k]){try{const x=JSON.parse(localStorage['wc'+k]||'null');if(x)WS.data[k]=x}catch(e){}}return WS.data[k]}
function wInfo(c,day){const i=lang=='vi'?1:2;let r;
 if(c==0)r=['☀️','Nắng đẹp','Clear'];else if(c==1)r=['🌤️','Ít mây','Mostly clear'];else if(c==2)r=['⛅','Có mây','Partly cloudy'];else if(c==3)r=['☁️','Nhiều mây','Overcast'];
 else if(c<50)r=['🌫️','Sương mù','Fog'];else if(c<60)r=['🌦️','Mưa phùn','Drizzle'];
 else if(c<70)r=['🌧️',c>=65?'Mưa to':c>=63?'Mưa vừa':'Mưa nhỏ',c>=65?'Heavy rain':c>=63?'Rain':'Light rain'];
 else if(c<80)r=['❄️','Tuyết','Snow'];else if(c<85)r=['🌦️','Mưa rào','Showers'];else if(c<90)r=['🌨️','Tuyết rơi','Snow showers'];else r=['⛈️','Dông','Thunderstorm'];
 return[(c<=1&&day===0)?'🌙':r[0],r[i]]}
const AQ=[[50,'Tốt','Good','#2e9b4f'],[100,'Trung bình','Moderate','#b8860b'],[150,'Kém','Unhealthy for some','#d9731a'],[200,'Xấu','Unhealthy','#c62828'],[300,'Rất xấu','Very unhealthy','#7b2d8e'],[1e9,'Nguy hại','Hazardous','#6d1b2b']];
const aqTxt=c=>({'#b8860b':'#ffd34d','#2e9b4f':'#6be08f','#d9731a':'#ffae5c','#c62828':'#ff8a8a','#7b2d8e':'#d9a0f0','#6d1b2b':'#ff9aa8'}[c]||c);
const aqiInfo=v=>{const a=AQ.find(x=>v<=x[0]);return[a[lang=='vi'?1:2],a[3]]};
function chart(o){const W=360,H=o.H||84,pl=18,pr=18,pt=22,n=o.lab.length,bh=o.bh||28,bot=o.bars?H-28-bh-14:H-22,X=i=>n>1?pl+i*(W-pl-pr)/(n-1):W/2,
 L2=o.lines,all=L2.flatMap(l=>l.v),mn=o.min!=null?o.min:Math.min(...all),mx=o.max!=null?o.max:Math.max(...all),rg=(mx-mn)||1,Y=x=>pt+(mx-x)*(bot-pt)/rg,
 sm=p=>{let d='M'+p[0][0].toFixed(1)+','+p[0][1].toFixed(1);for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c,lo=Math.min(b[1],c[1]),hi=Math.max(b[1],c[1]),
  y1=Math.min(Math.max(b[1]+(c[1]-a[1])/6,lo),hi),y2=Math.min(Math.max(c[1]-(e[1]-b[1])/6,lo),hi);
  d+=` C${(b[0]+(c[0]-a[0])/6).toFixed(1)},${y1.toFixed(1)} ${(c[0]-(e[0]-b[0])/6).toFixed(1)},${y2.toFixed(1)} ${c[0].toFixed(1)},${c[1].toFixed(1)}`}return d};
 let s=`<svg viewBox="0 0 ${W} ${H}" class="chart">`;
 if(o.bars){const bw=Math.min(14,(W-pl-pr)/n*.6);o.bars.forEach((x,i)=>{const hh=Math.max(1.5,x/100*bh);s+=`<rect x="${(X(i)-bw/2).toFixed(1)}" y="${(H-28-hh).toFixed(1)}" width="${bw.toFixed(1)}" height="${hh.toFixed(1)}" rx="2" fill="#6bb6e8"/><text x="${X(i).toFixed(1)}" y="${H-17}" class="cl">${x}%</text>`})}
 L2.forEach(l=>{const p=l.v.map((x,i)=>[X(i),Y(x)]),d=sm(p);
  if(l.fill)s+=`<path d="${d} L${X(n-1).toFixed(1)},${bot} L${X(0).toFixed(1)},${bot}Z" fill="${l.c}" opacity=".2"/>`;
  s+=`<path d="${d}" fill="none" stroke="${l.c}" stroke-width="2.2" stroke-linecap="round"/>`;
  l.v.forEach((x,i)=>{if(i%o.every==0)s+=`<circle cx="${X(i).toFixed(1)}" cy="${Y(x).toFixed(1)}" r="2.8" fill="${l.c}"/><text x="${X(i).toFixed(1)}" y="${(Y(x)+(l.low?15:-7)).toFixed(1)}" class="cl">${l.f?l.f(x):x}</text>`})});
 o.lab.forEach((x,i)=>{if(i%o.every==0)s+=`<text x="${X(i).toFixed(1)}" y="${H-4}" class="cx${o.small?' s':''}">${x}</text>`});return s+'</svg>'}
const gmt=o=>{const m=Math.abs(o/60),h=Math.floor(m/60),mm=m%60;return 'GMT'+(o<0?'-':'+')+h+(mm?':'+p2(mm):'')};
function wclock(o){const n=new Date(Date.now()+o*1000);return p2(n.getUTCHours())+':'+p2(n.getUTCMinutes())+':'+p2(n.getUTCSeconds())+' · '+L().wl[n.getUTCDay()]+', '+p2(n.getUTCDate())+'/'+p2(n.getUTCMonth()+1)+'/'+n.getUTCFullYear()+' · '+gmt(o)}
function wDaily(d){const F=d.fc,H=F.hourly,D=F.daily,Q=d.aq&&d.aq.hourly;
 return D.time.map((k,i)=>{const hs=[];H.time.forEach((s,j)=>{if(s.startsWith(k)&&H.relative_humidity_2m[j]!=null)hs.push(H.relative_humidity_2m[j])});
  let aq=null;if(Q)Q.time.forEach((s,j)=>{if(s.startsWith(k)&&Q.us_aqi[j]!=null)aq=Math.max(aq||0,Q.us_aqi[j])});
  return{k,code:D.weather_code[i],hi:D.temperature_2m_max[i],lo:D.temperature_2m_min[i],rain:D.precipitation_probability_max[i]||0,wind:D.wind_speed_10m_max[i]||0,hum:hs.length?Math.round(hs.reduce((a,b)=>a+b,0)/hs.length):null,aq:aq==null?null:Math.round(aq),sr:D.sunrise[i],ss:D.sunset[i]}})}
function wHours(d,day){const F=d.fc,H=F.hourly,n=new Date(Date.now()+F.utc_offset_seconds*1000);let i,from;
 if(day>0){i=H.time.indexOf(F.daily.time[day]+'T00:00');from='00:00'}else{i=H.time.indexOf(n.toISOString().slice(0,11)+p2(n.getUTCHours())+':00');from=p2(n.getUTCHours())+':00'}
 i=Math.max(0,Math.min(i<0?0:i,H.time.length-24));const z=a=>a.slice(i,i+24).map(v=>v==null?0:v);
 return{from,t:H.time.slice(i,i+24),temp:z(H.temperature_2m),rain:z(H.precipitation_probability),wind:z(H.wind_speed_10m)}}
function chipsInner(){
 return (WS.gps?`<span class="wc${WS.sel=='gps'?' on':''}"><button data-a="wsel" data-id="gps">${ic('pin')}${t('yourloc')}</button></span>`:'')+
 WS.city.map((c,i)=>`<span class="wc${WS.sel==c.id?' on':''}${typeof DR!='undefined'&&DR&&DR.on&&DR.i==i?' drag':''}" data-i="${i}"><button data-a="wsel" data-id="${c.id}">${esc(c.name)}</button><button data-a="wdel" data-id="${c.id}">${ic('x')}</button></span>`).join('')+
 `<span class="wc add"><button data-a="wadd">${ic('plus')}${t('add')}</button></span>`}
const dayName=dt=>lang=='vi'?(dt.getDay()==0?'CN':'Thứ '+(dt.getDay()+1)):L().ws[dt.getDay()];
const tdegU=c=>tdeg(c)+(localStorage.unit=='F'?'F':'C'),nz=(v,u)=>v==null?'–':Math.round(v)+u;
function curHtml(c,d){const F=d.fc,u=F.current,dy=wDaily(d)[0],[em,tx]=wInfo(u.weather_code,u.is_day),a=d.aq&&d.aq.current&&d.aq.current.us_aqi!=null?Math.round(d.aq.current.us_aqi):null,ai=a!=null?aqiInfo(a):null,hm=x=>x.slice(11,16),tm=new Date(d.t),stl=Date.now()-d.t>18e5;
 const cell=(l,v,w)=>`<div class="wst${w?' wide':''}"><small>${l}</small><b>${v}</b></div>`;
 return `<div class="card wcur"><div class="mut sm">${c.id=='gps'?t('yourloc'):esc(c.name)} · ${t('updated')} ${p2(tm.getHours())}:${p2(tm.getMinutes())}${stl?' · '+t('stale'):''}</div>
 <div class="sm" style="display:flex;align-items:center;gap:4px">${ic('clock')}<b class="wclk" data-o="${F.utc_offset_seconds}">${wclock(F.utc_offset_seconds)}</b></div>
 <div class="wmain" data-a="wopen"><span class="wico">${em}</span><span class="wtemp">${tdegU(u.temperature_2m)}</span></div>
 <div class="wd1">${tx} · ${t('feels')} ${tdeg(u.apparent_temperature)}</div>
 <div class="wgrid">${cell(t('hum'),nz(u.relative_humidity_2m,'%'))}${cell(t('wind'),nz(u.wind_speed_10m,' km/h'))}${cell(t('cloud'),nz(u.cloud_cover,'%'))}${cell(t('rainmm'),(u.precipitation==null?'–':u.precipitation)+' mm')}${cell(t('aqi'),ai?`<span class="aqc" style="--aqd:${ai[1]};color:${aqTxt(ai[1])}">${a} – ${ai[0]}</span>`:'–',1)}${cell('🌅',hm(dy.sr))}${cell('🌇',hm(dy.ss))}</div></div>`}
function hourHtml(d){const h=wHours(d,WS.day),dy=wDaily(d)[WS.day]||wDaily(d)[0],lab=h.t.map(x=>x.slice(11,16)),dt=new Date(dy.k+'T00:00'),
 ttl=WS.day?`${dayName(dt)} ${p2(dt.getDate())}/${p2(dt.getMonth()+1)}`:t('h24')+h.from+')';
 const svg=WS.tab=='r'?chart({lab,small:1,every:3,min:0,max:Math.max(5,...h.rain),lines:[{v:h.rain,c:'#5fb0ff',fill:1,f:x=>x+'%'}]}):chart({lab,small:1,every:3,lines:[{v:h.temp.map(tu),c:'#e8a000',fill:1,f:x=>Math.round(x)+'°'}]});
 return `<div class="card"><div class="mut sm">${ttl}</div><div class="wtabs">${[['t','tabt'],['r','tabr']].map(([v,k])=>`<button data-a="wtab" data-v="${v}" class="${WS.tab==v?'on':''}">${t(k)}</button>`).join('')}</div>${svg}</div>`}
function daysHtml(d){const D=wDaily(d);
 return `<div class="card"><div class="mut sm">${t('d10')}</div><div class="days">${D.map((x,i)=>{const[em,tx]=wInfo(x.code,1),a=x.aq!=null?aqiInfo(x.aq):null,dt=new Date(x.k+'T00:00');
  return `<button class="dc${WS.day==i?' on':''}" data-a="wday" data-v="${i}"><b>${i?dayName(dt):t('today')} ${dt.getDate()}/${dt.getMonth()+1}</b><span class="wico">${em}</span><small>${tx}</small><span><b class="hi">${tdeg(x.hi)}</b> <b class="lo">${tdeg(x.lo)}</b></span><small>💧 ${x.rain}%</small><small>💨 ${Math.round(x.wind)} km/h</small><small>${x.hum!=null?'💦 '+x.hum+'%':'💦 –'}</small><span class="aq" style="background:${a?a[1]:'#7f8c9a'}">${a?'AQI '+x.aq:t('na')}</span></button>`}).join('')}</div>
 <div class="mut leg">💧 ${t('l1')} · 💨 ${t('l2')} · 💦 ${t('l3')} · AQI: ${t('l4')}</div></div>`}
function dayChartHtml(d){const D=wDaily(d);
 return `<div class="card"><div class="mut sm">${t('c10')}</div>${chart({H:116,bh:18,small:1,every:1,lab:D.map((x,i)=>i?dayName(new Date(x.k+'T00:00')):t('todayS')),lines:[{v:D.map(x=>tu(x.hi)),c:'#e8a000',f:x=>Math.round(x)+'°'},{v:D.map(x=>tu(x.lo)),c:'#7cc4ff',low:1,f:x=>Math.round(x)+'°'}],bars:D.map(x=>x.rain)})}
 <div class="wleg"><span class="lh">● ${t('hi')}</span><span class="ll">● ${t('lo')}</span><span style="color:#4a9fd6">▮ ${t('rainp')}</span></div></div>`}
function wHtml(full){const c=wsel(),chips=`<div class="wchips">${chipsInner()}</div>`;if(!c)return chips+`<div class="card"><p class="mut sm">${t('nodata')}</p></div>`;
 const d=getD(c),loc=`<p class="wloc">${ic('pin')}${esc(c.full||c.name)}</p>`;
 if(!d)return chips+loc+`<div class="card"><p class="mut sm">${t(WS.busy[wkey(c)]?'loading':'nodata')}</p></div>`;
 return chips+loc+curHtml(c,d)+hourHtml(d)+(full?daysHtml(d)+dayChartHtml(d):'')}
//#/WX
let DR=null,CR=[],CT=0;
const PRE=[['Hà Nội',21.0285,105.8542],['TP. Hồ Chí Minh',10.8231,106.6297],['Đà Nẵng',16.0544,108.2022],['Hải Phòng',20.8449,106.6881],['Huế',16.4637,107.5909],['London',51.5072,-0.1276],['Tokyo',35.6762,139.6503],['New York',40.7128,-74.006]];
function heroHtml(c,d){const F=d.fc,u=F.current,dy=wDaily(d)[0],[em,tx]=wInfo(u.weather_code,u.is_day),a=d.aq&&d.aq.current&&d.aq.current.us_aqi!=null?Math.round(d.aq.current.us_aqi):null,ai=a!=null?aqiInfo(a):null,hm=x=>x.slice(11,16),tm=new Date(d.t),stl=Date.now()-d.t>18e5,U=localStorage.unit=='F'?'F':'C';
 const cell=(l,v,w)=>`<div class="hc${w?' wide':''}"><small>${l}</small><b>${v}</b></div>`;
 return `<div class="hero" data-a="wopen"><div class="hrow"><span class="hico">${em}</span><span class="htemp">${Math.round(tu(u.temperature_2m))}<small>°${U}</small></span>
 <div class="hside"><b>${tx}</b><span>↑${tdeg(dy.hi)} ↓${tdeg(dy.lo)}</span><span>${t('feels')} ${tdeg(u.apparent_temperature)}</span></div></div>
 <div class="hmeta">${c.id=='gps'?t('yourloc'):esc(c.name)} · ${t('updated')} ${p2(tm.getHours())}:${p2(tm.getMinutes())}${stl?' · '+t('stale'):''} · ${ic('clock')}<b class="wclk" data-o="${F.utc_offset_seconds}">${wclock(F.utc_offset_seconds)}</b></div>
 <div class="hgrid">${cell(t('hum'),nz(u.relative_humidity_2m,'%'))}${cell(t('wind'),nz(u.wind_speed_10m,' km/h'))}${cell(t('cloud'),nz(u.cloud_cover,'%'))}${cell(t('rainmm'),(u.precipitation==null?'–':u.precipitation)+' mm')}${cell(t('aqi'),ai?`<span class="aqc" style="--aqd:${ai[1]};color:${aqTxt(ai[1])}">${a} – ${ai[0]}</span>`:'–',1)}${cell('🌅',hm(dy.sr))}${cell('🌇',hm(dy.ss))}</div></div>`}
function wHero(){const c=wsel(),chips=`<div class="wchips">${chipsInner()}</div>`;
 if(!c)return chips+`<div class="hero"><p style="margin:0">${t('nodata')}</p></div>`;
 const d=getD(c),loc=`<p class="wloc">${ic('pin')}${esc(c.full||c.name)}</p>`;
 if(!d)return chips+loc+`<div class="hero"><p style="margin:0">${t(WS.busy[wkey(c)]?'loading':'nodata')}</p></div>`;
 return chips+loc+heroHtml(c,d)}
function wChart(){const c=wsel(),d=c&&getD(c);return d?hourHtml(d):''}
function renderW(){const Q=['#wv .days'],sv={};
 Q.forEach(q=>{const e=document.querySelector(q);if(e)sv[q]=e.scrollLeft});
 const a=$('#wx'),h=$('#wh');if(h)h.innerHTML=wHero();if(a)a.innerHTML=wChart();$('#wvt').textContent=t('wview');skyUpdate();
 if(!$('#wv').hidden)$('#wvb').innerHTML=wHtml(1);
 Q.forEach(q=>{const e=document.querySelector(q);if(e&&sv[q])e.scrollLeft=sv[q]})}
function reChips(){document.querySelectorAll('.wchips').forEach(e=>e.innerHTML=chipsInner())}
async function loadW(c,force){if(!c)return;const k=wkey(c),d=getD(c);if(!force&&d&&Date.now()-d.t<9e5)return;if(WS.busy[k])return;WS.busy[k]=1;renderW();
 const q=`latitude=${c.lat}&longitude=${c.lon}&timezone=auto`;
 try{const[a,b]=await Promise.all([
   fetch('https://api.open-meteo.com/v1/forecast?'+q+'&forecast_days=10&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,sunrise,sunset').then(r=>r.ok?r.json():Promise.reject()),
   fetch('https://air-quality-api.open-meteo.com/v1/air-quality?'+q+'&current=us_aqi&hourly=us_aqi&forecast_days=7').then(r=>r.ok?r.json():null).catch(()=>null)]);
  if(!a||!a.hourly)throw 0;WS.data[k]={t:Date.now(),fc:a,aq:b};try{localStorage['wc'+k]=JSON.stringify(WS.data[k])}catch(e){}}
 catch(e){}finally{WS.busy[k]=0}renderW()}
async function revName(lat,lon){try{const r=await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=${lang}`).then(r=>r.json());return[r.locality||r.city,r.principalSubdivision,r.countryName].filter((x,i,a)=>x&&a.indexOf(x)==i).join(', ')||null}catch(e){return null}}
function wGps(){if(!navigator.geolocation)return;
 navigator.geolocation.getCurrentPosition(async p=>{const lat=p.coords.latitude,lon=p.coords.longitude,o=WS.gps;
  if(!o||!o.name||Math.abs(o.lat-lat)>.02||Math.abs(o.lon-lon)>.02){const n=await revName(lat,lon);WS.gps={id:'gps',lat,lon,name:n||lat.toFixed(2)+', '+lon.toFixed(2)}}else WS.gps={...o,lat,lon};
  WS.gps.full=WS.gps.name;localStorage.wgps=JSON.stringify(WS.gps);renderW();if(WS.sel=='gps')loadW(WS.gps)},()=>{if(!WS.gps)toast(t('nogps'))},{timeout:10000,maximumAge:600000})}
function openCity(){$('#cm').innerHTML=`<div class="sheet"><div class="mh"><span>${ic('pin')}${t('add')}</span><button data-a="cx">${ic('x')}</button></div><div class="fb"><input id="cq" placeholder="${t('searchc')}" autocomplete="off"><div class="chips">${PRE.map((x,i)=>`<button class="chip" data-a="cpre" data-i="${i}">${x[0]}</button>`).join('')}</div><div id="cr"></div></div></div>`;$('#cm').hidden=false;$('#cq').focus()}
async function searchC(q){try{const r=await fetch('https://geocoding-api.open-meteo.com/v1/search?name='+encodeURIComponent(q)+'&count=8&language='+lang+'&format=json').then(r=>r.json());CR=r.results||[];
 $('#cr').innerHTML=CR.length?CR.map((x,i)=>`<button class="row" data-a="cpick" data-i="${i}"><span>${esc(x.name)} <small class="mut">${esc([x.admin1,x.country].filter(Boolean).join(', '))}</small></span></button>`).join(''):`<p class="mut sm">${t('nores')}</p>`}catch(e){$('#cr').innerHTML=`<p class="mut sm">${t('neednet')}</p>`}}
function addCity(o){const k=wkey(o),ex=wlist().find(c=>wkey(c)==k);let c=ex;if(!c){c={id:'c'+Date.now(),...o};WS.city.push(c);wSave()}WS.sel=c.id;WS.day=0;$('#cm').hidden=true;renderW();loadW(c)}
document.addEventListener('input',e=>{if(e.target.id!='cq')return;clearTimeout(CT);const q=e.target.value.trim();if(q.length<2){$('#cr').innerHTML='';return}CT=setTimeout(()=>searchC(q),400)});
document.addEventListener('pointerdown',e=>{const c=e.target.closest('.wc[data-i]');if(!c||e.target.closest('[data-a=wdel]'))return;
 DR={i:+c.dataset.i,x:e.clientX,y:e.clientY,on:false,tm:setTimeout(()=>{if(DR){DR.on=true;c.classList.add('drag');if(navigator.vibrate)navigator.vibrate(15)}},300)}});
document.addEventListener('pointermove',e=>{if(!DR)return;
 if(!DR.on){if(Math.hypot(e.clientX-DR.x,e.clientY-DR.y)>10){clearTimeout(DR.tm);DR=null}return}
 const el=document.elementFromPoint(e.clientX,e.clientY),c=el&&el.closest('.wc[data-i]');
 if(c&&+c.dataset.i!=DR.i){const j=+c.dataset.i;WS.city.splice(j,0,WS.city.splice(DR.i,1)[0]);DR.i=j;DR.moved=1;reChips()}});
const dEnd=()=>{if(!DR)return;clearTimeout(DR.tm);const on=DR.on,mv=DR.moved;DR=null;if(on){if(mv){wSave();WS.dragged=Date.now();reChips()}else document.querySelectorAll('.wc.drag').forEach(e=>e.classList.remove('drag'))}};
document.addEventListener('pointerup',dEnd);document.addEventListener('pointercancel',dEnd);
setInterval(()=>document.querySelectorAll('.wclk').forEach(e=>{e.textContent=wclock(+e.dataset.o)}),1000);
setInterval(()=>loadW(wsel()),60000);
addEventListener('online',()=>loadW(wsel(),1));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)loadW(wsel())});
setTimeout(()=>{loadW(wsel());wGps()},300);

