function act(a,v,el){switch(a){
 case'cal':openModal(today(),'diary');break;case'qr':openScan();break;case'scx':stopScan();break;case'qimg':$('#fQr').click();break;case'qx':$('#qm').hidden=true;break;case'qsh':shareQR();break;case'qdl':saveQR();break;
 case'share':read();if(!F.text.trim())toast(t('need'));else openQR(F);break;case'list':openList();break;
 case'add':openForm(null,el.dataset.k);break;case'tab':tab=v;renderAg();break;
 case'fx':$('#fm').hidden=true;break;case'lx':$('#lm').hidden=true;break;
 case'ltype':AL.type=v;document.querySelectorAll('#lm .seg button').forEach(b=>b.classList.toggle('on',b.dataset.v==v));renderList();break;
 case'type':case'tonk':setType(a=='tonk'?'nk':v);break;
 case'rmimg':read();F.imgs.splice(+v,1);renderForm();break;
 case'pick':$('#fGal').click();break;case'cam':$('#fCam').click();break;
 case'fdel':if(confirm(t('delq')))delEv(F.id).then(()=>{$('#fm').hidden=true;refresh()});break;
 case'wsel':if(Date.now()-(WS.dragged||0)<500)break;WS.sel=el.dataset.id;WS.day=0;renderW();{const c=wsel();if(c)loadW(c,el.dataset.id=='gps');if(el.dataset.id=='gps')wGps()}break;
 case'wdel':WS.city=WS.city.filter(c=>c.id!=el.dataset.id);wSave();if(WS.sel==el.dataset.id)WS.sel=WS.gps?'gps':(WS.city[0]||{}).id;renderW();{const c=wsel();if(c)loadW(c)}break;
 case'wadd':openCity();break;case'cx':$('#cm').hidden=true;break;
 case'wtab':WS.tab=v;renderW();break;case'wday':WS.day=+v;renderW();break;
 case'wopen':$('#wv').hidden=false;renderW();break;case'wback':$('#wv').hidden=true;WS.day=0;renderW();break;
 case'cpre':{const x=PRE[+el.dataset.i];addCity({name:x[0],full:x[0],lat:x[1],lon:x[2]});break}
 case'cpick':{const x=CR[+el.dataset.i];addCity({name:x.name,full:[x.name,x.admin1,x.country].filter(Boolean).join(', '),lat:x.latitude,lon:x.longitude});break}
 case'lang':setLang(v);break;case'pn':localStorage.pn=v=='l'?'l':'g';applyLook();document.querySelectorAll('#sm [data-a=pn]').forEach(b=>b.classList.toggle('on',b.dataset.v==v));break;
 case'unit':localStorage.unit=v=='F'?'F':'C';document.querySelectorAll('#sm [data-a=unit]').forEach(b=>b.classList.toggle('on',b.dataset.v==v));renderW();break;
 case'fsr':localStorage.removeItem('fs');applyLook();{const r=$('#fsr');if(r)r.value=100;const l=$('#fsv');if(l)l.textContent='100%'}break;
 case'bk':exportBk();break;case'rs':$('#fBk').click();break;case'chg':openInfo('chg');break;case'abt':openInfo('abt');break;case'xx':$('#xm').hidden=true;break;case'iv':openIV(+v);break;case'ivx':$('#iv').hidden=true;break;
 case'save':save();break;
 case'mic':mic();break;case'sx':saveSet();$('#sm').hidden=true;break;case'ntest':askPerm();notify(t('test'),'OK');break;
 case'astop':stopAlarm();break;case'snz':{const x=AE;stopAlarm();setTimeout(()=>ring(x),300000);break}}}
document.addEventListener('click',e=>{
 const d=e.target.closest('[data-del]');if(d){if(confirm(t('delq')))delEv(d.dataset.del).then(refresh);return}
 const a=e.target.closest('[data-a]');if(a){act(a.dataset.a,a.dataset.v,a);return}
 const r=e.target.closest('.ev');if(r){const x=EV.find(v=>v.id==r.dataset.id);if(x)openForm(x)}});
document.addEventListener('change',e=>{const a=e.target.dataset.a;
 if(a=='has'){read();F.hasT=e.target.checked;F.time=F.hasT?(F.time||(F.type=='nk'?nowT():'08:00')):'';renderForm()}
 if(a=='rep'){read();renderForm()}
 if(e.target.id=='sOn'||e.target.id=='sMin')saveSet()});
$('#fGal').onchange=e=>{addImgs(e.target.files);e.target.value=''};
$('#fCam').onchange=e=>{addImgs(e.target.files);e.target.value=''};
document.querySelectorAll('[data-ic]').forEach(b=>b.innerHTML=ic(b.dataset.ic));
$('#dateBtn').onclick=()=>openModal(today(),'lunar');

$('#menu').onclick=()=>openSet();
$('#prev').onclick=()=>shift(-1);$('#next').onclick=()=>shift(1);
$('#cls').onclick=()=>$('#modal').hidden=true;
$('#modal').onclick=e=>{if(e.target.id=='modal')e.target.hidden=true};
$('#tdy').onclick=()=>{sel=today();vm={m:sel.m,y:sel.y};view='day';renderModal()};
$('#yr').onclick=()=>{view=view=='year'?'day':'year';renderDet()};
$('#grid').onclick=e=>{const c=e.target.closest('.cell');if(c)pick(c)};
$('#det').onclick=e=>{const c=e.target.closest('.row');if(c)pick(c)};
let sx=0;
$('#grid').ontouchstart=e=>sx=e.touches[0].clientX;
$('#grid').ontouchend=e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)shift(dx<0?1:-1)};
document.onkeydown=e=>{if(e.key=='Escape'&&LST.length)closeLayer(LST[LST.length-1]);
 if(!$('#iv').hidden&&(e.key=='ArrowRight'||e.key=='ArrowLeft'))$('#ivs').scrollBy({left:(e.key=='ArrowRight'?1:-1)*$('#ivs').clientWidth,behavior:'smooth'})};
setInterval(()=>{const T=today();if(T.d!=lastD){lastD=T.d;renderHome()}},60000);
renderHome();loadEv().then(refresh).catch(()=>{});
{const q=new URLSearchParams(location.search).get('add');if(q=='lich'||q=='nk')setTimeout(()=>{openForm(null);if(q=='nk')setType('nk')},500)}
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');

