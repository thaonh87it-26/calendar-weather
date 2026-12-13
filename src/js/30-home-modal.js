let sel=today(),vm={m:sel.m,y:sel.y},view='day',lastD=sel.d;
function renderHome(){
 const T=today(),I=info(T.d,T.m,T.y),dt=new Date(T.y,T.m-1,T.d);
 $('#dateBtn').innerHTML='<img class="lg" src="icon-48.png" alt="">'+`<span>${L().wl[dt.getDay()]} ${p2(T.d)}/${p2(T.m)} · ${t('lunar')} ${I.ld}/${I.lm}</span>`;
 $('#home').innerHTML=`<section class="card" id="ag"></section><div id="wh"></div>
  <div id="wx"></div>`;
 renderAg();renderW();
 $('#tdy').innerHTML=ic('target')+`<span>${t('today')}</span>`;
 $('#yr').title=t('yr');document.documentElement.lang=lang;
}
function renderGrid(){
 const{m,y}=vm,off=(new Date(y,m-1,1).getDay()+6)%7,T=today();
 let h=[1,2,3,4,5,6,0].map(i=>`<div class="wh${i==0?' cn':i==6?' t7':''}">${L().ws[i]}</div>`).join('');
 for(let i=0;i<42;i++){
  const x=new Date(y,m-1,1-off+i),d=x.getDate(),mm=x.getMonth()+1,yy=x.getFullYear(),I=info(d,mm,yy),H=hols(d,mm,yy),w=x.getDay();
  const c=['cell',mm!=m?'out':'',w==0?'cn':w==6?'t7':'',d==T.d&&mm==T.m&&yy==T.y?'today':'',d==sel.d&&mm==sel.m&&yy==sel.y?'sel':'',mmode=='diary'&&evOn(dkey(d,mm,yy)).length?'hasev':''].join(' ');
  h+=`<button class="${c}" data-d="${d}" data-m="${mm}" data-y="${yy}"><b>${d}</b><small>${I.ld==1?I.ld+'/'+I.lm:I.ld}</small>${H.some(a=>a[2])?'<i class="st">★</i>':H.length?'<i class="dot"></i>':''}</button>`}
 $('#grid').innerHTML=h;$('#mt').textContent=p2(m)+'/'+y;
}
function renderDet(){
 $('#yr').classList.toggle('on',view=='year');$('#yr').style.display=mmode=='diary'?'none':'';
 if(view=='day'){if(mmode=='diary'){const I=info(sel.d,sel.m,sel.y);$('#det').innerHTML=evSection(dkey(sel.d,sel.m,sel.y))+`<p class="mut xs">${t('lunar')}: ${I.ld}/${I.lm}${I.lp?' ('+t('leap')+')':''} · ${I.year}</p>`}else $('#det').innerHTML=detail(sel.d,sel.m,sel.y);return}
 const i=li(lang);
 $('#det').innerHTML=`<h3>${t('yr')} ${vm.y}</h3>`+yearHols(vm.y).map(([d,m,h])=>`<button class="row" data-d="${d}" data-m="${m}" data-y="${vm.y}"><b>${p2(d)}/${p2(m)}</b><span>${h[i]}</span>${h[2]?'<i class="st" style="position:static">★</i>':''}</button>`).join('');
}
function renderModal(){renderGrid();renderDet()}
function openModal(d,md){mmode=md||'lunar';if(d){sel=d;vm={m:d.m,y:d.y}}view='day';renderModal();$('#modal').hidden=false;$('#det').scrollTop=0}
function shift(n){vm.m+=n;if(vm.m>12){vm.m=1;vm.y++}if(vm.m<1){vm.m=12;vm.y--}renderGrid();if(view=='year')renderDet()}
function pick(el){sel={d:+el.dataset.d,m:+el.dataset.m,y:+el.dataset.y};vm={m:sel.m,y:sel.y};view='day';renderModal()}
function toast(s,ms){const e=$('#toast');e.textContent=s;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,ms||1600)}
function setLang(l){lang=l;localStorage.lang=l;renderHome();if(!$('#modal').hidden)renderModal();if(!$('#sm').hidden)openSet()}

