/* ===== Bước 2: lịch & nhật ký ===== */
let EV=[],tab='today',F=null,AL={type:'all'},mmode='lunar';
//#OCC
const dkey=(d,m,y)=>y+'-'+p2(m)+'-'+p2(d);
const pk=k=>{const a=k.split('-').map(Number);return new Date(a[0],a[1]-1,a[2])};
const dk=x=>dkey(x.getDate(),x.getMonth()+1,x.getFullYear());
const addD=(k,n)=>{const x=pk(k);x.setDate(x.getDate()+n);return dk(x)};
function occ(e,k){
 if(e.type=='lich'&&((e.from&&k<e.from)||(e.to&&k>e.to)))return false;
 if(e.type=='nk'||!e.rep||e.rep=='none')return e.date==k;
 if(k<e.date)return false;
 const a=e.date.split('-'),b=k.split('-');
 return e.rep=='day'||(e.rep=='week'&&pk(e.date).getDay()==pk(k).getDay())||(e.rep=='month'&&a[2]==b[2])||(e.rep=='year'&&a[1]==b[1]&&a[2]==b[2])}
//#/OCC
const tk=()=>{const T=today();return dkey(T.d,T.m,T.y)};
const nowT=()=>{const n=new Date();return p2(n.getHours())+':'+p2(n.getMinutes())};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const DBP=new Promise((res,rej)=>{const r=indexedDB.open('tt',1);r.onupgradeneeded=()=>r.result.createObjectStore('ev',{keyPath:'id'});r.onsuccess=()=>res(r.result);r.onerror=rej});
const tx=(m,f)=>DBP.then(db=>new Promise((res,rej)=>{const q=f(db.transaction('ev',m).objectStore('ev'));q.onsuccess=()=>res(q.result);q.onerror=rej}));
const loadEv=()=>tx('readonly',s=>s.getAll()).then(a=>{EV=a});
const putEv=e=>tx('readwrite',s=>s.put(e)).then(loadEv);
const delEv=id=>tx('readwrite',s=>s.delete(id)).then(loadEv);
const evOn=k=>EV.filter(e=>occ(e,k)).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
function rowH(e){const nk=e.type=='nk';return `<div class="ev ${nk?'kn':'kl'}" data-id="${e.id}"><span class="tm">${e.time||t('allday')}</span><span class="ki">${ic(nk?'book':'cal')}</span><span class="tx">${esc(e.text)}</span>${e.imgs&&e.imgs.length?ic('img'):''}${e.type=='lich'&&e.rep&&e.rep!='none'?ic('rep'):''}<button class="dl" data-del="${e.id}">${ic('trash')}</button></div>`}
function dayBlock(k,v){const[y,m,d]=k.split('-').map(Number),I=info(d,m,y),n=Math.min(3,v.filter(e=>e.type=='nk').length),td=k==tk();
 return `<div class="dh${td?' td':''}"><span>${L().ws[new Date(y,m-1,d).getDay()]}, ${p2(d)}/${p2(m)} · ${t('lunar')} ${I.ld}/${I.lm}${td?' · '+t('today'):''}</span><span class="stars">${'★'.repeat(n)}</span></div>`+v.map(rowH).join('')}
function listHtml(a,b,type){let h='',n=0;for(let k=a;k<=b&&n<400;k=addD(k,1),n++){const v=evOn(k).filter(e=>type=='all'||e.type==type);if(v.length)h+=dayBlock(k,v)}return h||`<p class="mut sm" style="padding:8px 2px">${t('empty')}</p>`}
function evSection(k){const v=evOn(k),[y,m,d]=k.split('-');
 return `<h4>${ic('book')}${t('cal')} ${d}/${m}<button class="mini" data-a="add" data-k="${k}">${ic('plus')}</button></h4>`+(v.length?v.map(rowH).join(''):`<p class="mut sm">${t('empty')}</p>`)}
function renderAg(){const el=$('#ag');if(!el)return;const k=tk(),R={yest:[addD(k,-1),addD(k,-1)],today:[k,k],tom:[addD(k,1),addD(k,1)],week:[k,addD(k,6)]}[tab];
 el.innerHTML=`<div class="ch"><b>${ic('book')}${t('cal')}</b><div class="cb"><button data-a="cal">${ic('cal')}</button><button data-a="qr">${ic('qr')}</button><button data-a="list">${ic('list')}</button><button class="fab" data-a="add">${ic('plus')}</button></div></div>
 <div class="tabs">${['yest','today','tom','week'].map(v=>`<button data-a="tab" data-v="${v}" class="${tab==v?'on':''}">${t(v)}</button>`).join('')}</div><div id="agl">${listHtml(R[0],R[1],'all')}</div>`}
function openList(){
 $('#lm').innerHTML=`<div class="sheet"><div class="mh"><span>${ic('list')}${t('cal')}</span><button data-a="lx">${ic('x')}</button></div><div class="fb"><div class="two"><input type="date" id="lf" oninput="renderList()"><input type="date" id="lt" oninput="renderList()"></div>
 <div class="seg">${[['all','list'],['lich','cal'],['nk','book']].map(([v,i])=>`<button data-a="ltype" data-v="${v}" class="${v=='all'?'on':''}">${ic(i)}${t(v)}</button>`).join('')}</div><div id="lst"></div></div>
 <div class="mf"><button data-a="lx">${ic('x')}</button></div></div>`;
 $('#lf').value=addD(tk(),-7);$('#lt').value=addD(tk(),30);AL.type='all';$('#lm').hidden=false;renderList()}
function renderList(){const a=$('#lf').value,b=$('#lt').value;$('#lst').innerHTML=a&&b?listHtml(a,b,AL.type):''}
function refresh(){renderAg();renderW();if(!$('#modal').hidden)renderModal();if(!$('#lm').hidden)renderList()}

function openForm(e,k,pre){
 F=e?{...e,imgs:[...(e.imgs||[])],hasT:!!e.time,edit:1}:{alarm:false,id:Date.now()+Math.random().toString(36).slice(2,6),type:'lich',text:'',date:k||tk(),time:'',hasT:false,rep:'none',from:'',to:'',imgs:[]};
 if(pre)Object.assign(F,pre);renderForm();$('#fm').hidden=false}
function read(){if(!$('#fText'))return;F.text=$('#fText').value;F.date=$('#fDate').value;F.time=$('#fTime')?$('#fTime').value:'';F.rep=$('#fRep')?$('#fRep').value:'none';F.from=$('#fFrom')?$('#fFrom').value:'';F.to=$('#fTo')?$('#fTo').value:'';F.alarm=$('#fAl')?$('#fAl').checked:false}
function setType(v){read();F.type=v;if(v=='nk'){F.rep='none';if(F.date>tk())F.date=tk();if(!F.hasT){F.hasT=true;F.time=nowT()}}renderForm()}
function renderForm(){const nk=F.type=='nk';
 $('#fm').innerHTML=`<div class="sheet"><div class="mh${nk?' nk':''}"><span>${ic(F.edit?'edit':'plus')}${t(nk?'nk':'lich')}</span><button data-a="fx">${ic('x')}</button></div><div class="fb">
 ${F.edit?'':`<div class="seg"><button data-a="type" data-v="lich" class="${nk?'':'on'}">${ic('cal')}${t('lich')}</button><button data-a="type" data-v="nk" class="${nk?'on':''}">${ic('book')}${t('nk')}</button></div>`}
 <div class="vr"><button class="btn mic" data-a="mic">${ic('mic')}<span>${t('speak')}</span></button><small>${t(nk?'hint_n':'hint_l')}</small></div>
 <textarea id="fText" rows="3" placeholder="${t('ph')}">${esc(F.text)}</textarea>
 <label>${t('date')}<input type="date" id="fDate" value="${F.date}"${nk?` max="${tk()}"`:''}></label>
 <label class="chk"><input type="checkbox" data-a="has"${F.hasT?' checked':''}>${ic('clock')}${t('time')}</label>${F.hasT?`<input type="time" id="fTime" value="${F.time||'08:00'}">`:''}${F.hasT&&!nk?`<label class="chk"><input type="checkbox" id="fAl"${F.alarm?' checked':''}>${ic('bell')}${t('alarm')}</label>`:''}
 ${nk?'':`<label>${t('r_none').slice(0,0)}<select id="fRep" data-a="rep">${['none','day','week','month','year'].map(r=>`<option value="${r}"${F.rep==r?' selected':''}>${t('r_'+r)}</option>`).join('')}</select></label>
 <div class="sh">${ic('cal')}${t('apply')}<small class="mut" style="font-weight:400;margin-left:4px">${t('unl')}</small></div>
 <div class="two"><label>${t('from')}<input type="date" id="fFrom" value="${F.from}"></label><label>${t('to')}<input type="date" id="fTo" value="${F.to}"></label></div>`}
 <div class="ph">${F.imgs.map((s,j)=>`<span class="th"><img src="${s}" alt="" data-a="iv" data-v="${j}"><button data-a="rmimg" data-v="${j}">${ic('x')}</button></span>`).join('')}</div>
 <div class="two"><button class="btn" data-a="pick">${ic('img')}${t('gal')}</button><button class="btn" data-a="cam">${ic('camera')}${t('cam')}</button></div></div>
 <div class="mf">${F.edit&&!nk?`<button data-a="tonk" title="${t('nk')}">${ic('book')}<span>${t('nk')}</span></button>`:''}${F.edit?`<button data-a="share">${ic('share')}</button>`:''}${F.edit?`<button data-a="fdel">${ic('trash')}</button>`:''}<button data-a="fx">${ic('x')}</button><button class="on" data-a="save">${ic('ok')}<span>${t('save')}</span></button></div></div>`}
function save(){read();const e={...F};e.alarm=!!(e.hasT&&e.type=='lich'&&e.alarm);delete e.edit;delete e.hasT;e.text=e.text.trim();
 if(!e.text||!e.date)return toast(t('need'));
 if(EV.some(x=>x.id!=e.id&&x.date==e.date&&(x.time||'')==(e.time||'')&&x.text.trim().toLowerCase()==e.text.toLowerCase())&&!confirm(t('dup')))return;
 if(e.type=='nk'){e.rep='none';e.from=e.to=''}
 if(e.from&&e.to&&e.from>e.to)[e.from,e.to]=[e.to,e.from];
 if(e.type=='lich'&&e.rep=='none'&&((e.from&&e.date<e.from)||(e.to&&e.date>e.to)))return toast(t('outr'),3000);
 if(e.time&&e.type=='lich')askPerm();
 putEv(e).then(()=>{$('#fm').hidden=true;refresh()}).catch(()=>toast('Lỗi lưu / Save error'))}
function addImgs(files){[...files].slice(0,24-F.imgs.length).forEach(f=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);read();F.imgs.push(c.toDataURL('image/jpeg',.72));renderForm()};im.src=r.result};r.readAsDataURL(f)})}
function openIV(i){read();const im=F.imgs;if(!im.length)return;const el=$('#ivs');
 el.innerHTML=im.map(x=>`<img src="${x}" alt="">`).join('');$('#ivn').textContent=(i+1)+'/'+im.length;$('#iv').hidden=false;
 el.scrollLeft=i*el.clientWidth;requestAnimationFrame(()=>{el.scrollLeft=i*el.clientWidth})}
$('#ivs').onscroll=e=>{const el=e.target;$('#ivn').textContent=(Math.round(el.scrollLeft/(el.clientWidth||1))+1)+'/'+el.children.length};
