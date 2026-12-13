const REM=()=>{try{return{on:true,min:5,...JSON.parse(localStorage.rem||'{}')}}catch(e){return{on:true,min:5}}};
function askPerm(){if('Notification' in window&&Notification.permission=='default')Notification.requestPermission()}
function notify(ti,body){
 toast(ti+': '+body,5000);
 if(!('Notification' in window)||Notification.permission!='granted')return;
 const o={body,icon:'icon-192.png',vibrate:[200,100,200]};
 (navigator.serviceWorker?navigator.serviceWorker.getRegistration():Promise.resolve()).then(r=>r&&r.showNotification?r.showNotification(ti,o):new Notification(ti,o)).catch(()=>{})}
function once(k){let f=[];try{f=JSON.parse(localStorage.fired||'[]')}catch(e){}if(f.includes(k))return false;f.push(k);localStorage.fired=JSON.stringify(f.slice(-300));return true}
function tick(){const n=Date.now(),k=tk(),r=REM();
 evOn(k).forEach(e=>{if(e.type!='lich'||!e.time)return;const[h,m]=e.time.split(':').map(Number),d=pk(k);d.setHours(h,m,0,0);const at=d.getTime();
  if(r.on&&r.min>0&&n>=at-r.min*60000&&n<at&&once(e.id+k+'r'))notify(t('upcoming'),e.time+' · '+e.text);
  if(e.alarm&&n>=at&&n<at+120000&&once(e.id+k+'a'))ring(e)})}
let AE=null,AC=null,AI=0;
function beep(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=880;g.gain.value=.25;o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+.25)}catch(x){}if(navigator.vibrate)navigator.vibrate([200,100,200])}
function ring(e){AE=e;notify(t('alarm'),e.time+' · '+e.text);clearInterval(AI);beep();AI=setInterval(beep,900);
 $('#al').innerHTML=`<div class="sheet" style="border-radius:0 0 20px 20px;margin:0 auto;padding:18px;text-align:center"><div style="font-size:2.6em;color:var(--acc)">${ic('bell')}</div><h3>${e.time}</h3><p>${esc(e.text)}</p><div class="mf" style="justify-content:center;border:0"><button data-a="snz">${ic('clock')}<span>${t('snz')}</span></button><button class="on" data-a="astop">${ic('x')}<span>${t('stop')}</span></button></div></div>`;$('#al').hidden=false}
function stopAlarm(){clearInterval(AI);$('#al').hidden=true}
setInterval(tick,15000);
