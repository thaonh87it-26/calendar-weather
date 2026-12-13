const lc={};
const lunar=(d,m,y)=>lc[d+'/'+m+'/'+y]||(lc[d+'/'+m+'/'+y]=solar2lunar(d,m,y,7));
function info(d,m,y){const[ld,lm,ly,lp]=lunar(d,m,y),j=jdFromDate(d,m,y),chi=(j+1)%12;return{ld,lm,ly,lp,chi,tr:(chi-(lm+1)%12+12)%12,day:CAN[(j+9)%10]+' '+CHI[chi],month:CAN[(ly*12+lm+3)%10]+' '+CHI[(lm+1)%12],year:CAN[(ly+6)%10]+' '+CHI[(ly+8)%12]}}
function hols(d,m,y){const[ld,lm,,lp]=lunar(d,m,y),r=[];if(SOL[d+'-'+m])r.push(SOL[d+'-'+m]);if(!lp&&LUN[ld+'-'+lm])r.push(LUN[ld+'-'+lm]);
 if(lm==12&&ld>=29){const n=new Date(y,m-1,d+1);if(lunar(n.getDate(),n.getMonth()+1,n.getFullYear())[0]==1)r.push(['Giao thừa','Lunar New Year’s Eve',1])}return r}
const yc={};
function yearHols(y){return yc[y]||(yc[y]=(()=>{const r=[];for(let m=1;m<=12;m++)for(let d=1,n=new Date(y,m,0).getDate();d<=n;d++)hols(d,m,y).forEach(h=>r.push([d,m,h]));return r})())}
const today=()=>{const n=new Date();return{d:n.getDate(),m:n.getMonth()+1,y:n.getFullYear()}};

function detail(d,m,y){
 const I=info(d,m,y),dt=new Date(y,m-1,d),H=hols(d,m,y),r=TR[I.tr],i=li(lang);
 const chips=a=>a.map(c=>`<span class="chip">${ACT[c][i]}</span>`).join('')||'<span class="mut">–</span>';
 const hrs=HD[I.chi%6].map(h=>`<span class="chip">${CHI[h]} <small>${(23+2*h)%24}–${(25+2*h)%24}h</small></span>`).join('');
 return `<h3>${L().wl[dt.getDay()]}, ${p2(d)}/${p2(m)}/${y}</h3>
 <p class="ln"><b>${t('lunar')}: ${I.ld}/${I.lm}${I.lp?' ('+t('leap')+')':''}</b> · ${I.year}</p>
 <p class="mut sm">${t('day')} ${I.day} · ${t('month')} ${I.month}</p>
 ${H.map(h=>`<p class="hol${h[2]?' off':''}">${h[2]?'★':'•'} ${h[i]}${h[2]?' · '+t('off'):''}</p>`).join('')}
 <h4>${ic('clock')}${t('hd')}</h4><div class="chips">${hrs}</div>
 <h4 class="g">${ic('ok')}${t('good')}</h4><div class="chips">${chips(r.g)}</div>
 <h4 class="b">${ic('x')}${t('bad')}</h4><div class="chips">${chips(r.b)}</div>
 <p class="mut xs">${t('ref')} ${TRN[I.tr]}</p>`}

