/* ===== Bước 4: chia sẻ QR, quét QR ===== */
//#PAY
const payload=e=>'TTL1'+JSON.stringify({t:e.type,x:e.text,d:e.date,h:e.time||undefined,r:e.type=='lich'&&e.rep&&e.rep!='none'?e.rep:undefined,f:e.from||undefined,e:e.to||undefined,a:e.alarm?1:undefined});
function parsePayload(s){if(typeof s!='string'||!s.startsWith('TTL1'))return null;
 try{const o=JSON.parse(s.slice(4)),nk=o.t=='nk',D=/^\d{4}-\d\d-\d\d$/;if(!o.x||typeof o.x!='string')return null;
  const rep=!nk&&['day','week','month','year'].includes(o.r)?o.r:'none',time=/^\d\d:\d\d$/.test(o.h||'')?o.h:'';
  return{type:nk?'nk':'lich',text:o.x.slice(0,2000),date:D.test(o.d||'')?o.d:tk(),time,hasT:!!time,rep,from:!nk&&D.test(o.f||'')?o.f:'',to:!nk&&D.test(o.e||'')?o.e:'',alarm:!nk&&!!time&&!!o.a}}catch(e){return null}}
//#/PAY
let QB=null,QT='',SS=null,BD=null;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function openQR(e){const q=qrMake(payload(e));if(!q)return toast(t('toolong'),3000);
 const sc=Math.max(4,Math.ceil(360/(q.n+8))),c=document.createElement('canvas');c.width=c.height=(q.n+8)*sc;
 const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.fillStyle='#000';
 for(let y=0;y<q.n;y++)for(let i=0;i<q.n;i++)if(q.m[y][i])x.fillRect((i+4)*sc,(y+4)*sc,sc,sc);
 $('#qm').innerHTML=`<div class="sheet"><div class="mh"><span>${ic('qr')}${t('share')}</span><button data-a="qx">${ic('x')}</button></div><div class="fb" id="qb"><b>${esc(e.text.slice(0,80))}</b></div><div class="mf"><button data-a="qdl">${ic('dl')}</button><button class="on" data-a="qsh">${ic('share')}<span>${t('share')}</span></button></div></div>`;
 $('#qb').appendChild(c);$('#qb').insertAdjacentHTML('beforeend',`<p class="mut sm">${t('qnote')}</p>`);
 QB=null;QT=e.text;c.toBlob(b=>{QB=b});$('#qm').hidden=false}
async function shareQR(){if(!QB)return;const f=new File([QB],'lich-qr.png',{type:'image/png'});
 try{if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:QT});else saveQR()}catch(e){}}
function saveQR(){if(!QB)return;const a=document.createElement('a');a.href=URL.createObjectURL(QB);a.download='lich-qr.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
async function decCanvas(cv){let tx=null;
 try{if(!BD&&'BarcodeDetector' in window)BD=new BarcodeDetector({formats:['qr_code']});if(BD){const r=await BD.detect(cv);if(r[0])tx=r[0].rawValue}}catch(e){}
 return tx||qrDecode(cv.getContext('2d').getImageData(0,0,cv.width,cv.height))}
function gotCode(tx){const p=parsePayload(tx);if(!p){toast(t('badqr'),2500);return false}stopScan();openForm(null,null,p);toast(t('imported'),3000);return true}
async function openScan(){
 $('#sc').innerHTML=`<div class="sheet"><div class="mh"><span>${ic('qr')}${t('scan')}</span><button data-a="scx">${ic('x')}</button></div><div class="fb" style="align-items:center"><div style="position:relative;width:100%;max-width:270px"><video id="scv" playsinline muted style="width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px;background:#000"></video><div style="position:absolute;inset:12%;border:3px solid var(--acc);border-radius:12px;pointer-events:none"></div></div><p class="mut sm">${t('scanhint')}</p></div><div class="mf"><button data-a="qimg">${ic('img')}<span>${t('gal')}</span></button><button data-a="scx">${ic('x')}</button></div></div>`;
 $('#sc').hidden=false;
 try{const st=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});if($('#sc').hidden){st.getTracks().forEach(k=>k.stop());return}
  SS={st,on:true};const v=$('#scv');v.muted=true;v.srcObject=st;await v.play();scanLoop(SS)}catch(e){toast(t('nocam'),3500)}}
function stopScan(){if(SS){SS.on=false;SS.st.getTracks().forEach(k=>k.stop());SS=null}$('#sc').hidden=true}
async function scanLoop(me){const v=$('#scv'),cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true});
 while(me.on){await sleep(150);if(!me.on||!v.videoWidth)continue;
  const s=Math.min(1,640/v.videoWidth);cv.width=Math.round(v.videoWidth*s);cv.height=Math.round(v.videoHeight*s);cx.drawImage(v,0,0,cv.width,cv.height);
  const tx=await decCanvas(cv);if(tx){if(gotCode(tx))return;await sleep(1500)}}}
$('#fQr').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const im=new Image();
 im.onload=async()=>{const s=Math.min(1,1000/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.round(im.width*s);cv.height=Math.round(im.height*s);
  cv.getContext('2d',{willReadFrequently:true}).drawImage(im,0,0,cv.width,cv.height);URL.revokeObjectURL(im.src);
  const tx=await decCanvas(cv);if(!tx)toast(t('nofind'),3000);else gotCode(tx)};im.src=URL.createObjectURL(f)};



