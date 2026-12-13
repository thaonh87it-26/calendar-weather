/* ===== Bước 3: giọng nói, thông báo ===== */
//#VOICE
const WDN={'hai':1,'ba':2,'tư':3,'năm':4,'sáu':5,'bảy':6,'bẩy':6};
const NWV={'không':0,'một':1,'mốt':1,'hai':2,'ba':3,'bốn':4,'tư':4,'năm':5,'lăm':5,'sáu':6,'bảy':7,'bẩy':7,'tám':8,'chín':9,'mười':10,'mươi':10};
function numWords(s){
 const a=s.split(/\s+/),o=[],pv=['ngày','tháng','lúc','vào'],nx=['giờ','phút','ngày','tháng','tuần','rưỡi'];
 for(let i=0;i<a.length;){
  if(a[i].toLowerCase() in NWV){let j=i,v=0;
   while(j<a.length&&a[j].toLowerCase() in NWV){const w=a[j].toLowerCase();if(w=='mười')v=10;else if(w=='mươi')v=(v||1)*10;else v+=NWV[w];j++}
   const p=(a[i-1]||'').toLowerCase(),n=(a[j]||'').toLowerCase();
   if(pv.includes(p)||nx.includes(n))o.push(String(v));else o.push(...a.slice(i,j));
   i=j}
  else o.push(a[i++])}
 return o.join(' ')}
function parseVoice(src,type){
 let s=' '+src.normalize('NFC').replace(/[.,!?;]/g,' ')+' ',R={},T=today(),base=pk(tk()),fut=type=='lich';
 let off=null,per='',wd=null,wk=null,ab=null,mo=0,h=null,mi=0;
 const cut=(re,fn)=>{const m=s.match(re);if(m){s=s.replace(re,' ');fn(m)}};
 cut(/ (hàng |hằng |mỗi )?(?:thứ (hai|ba|tư|năm|sáu|bảy|bẩy)|(chủ nhật))(?: tuần (sau|tới|này|trước|rồi|vừa rồi))?(?= )/i,m=>{
  if(m[1])R.rep='week';wd=m[3]?0:WDN[m[2].toLowerCase()];const k=(m[4]||'').toLowerCase();wk=!k?null:/sau|tới/.test(k)?1:/này/.test(k)?0:-1});
 cut(/ (?:lặp lại )?(?:hàng|hằng|mỗi) (ngày|tuần|tháng|năm)(?= )/i,m=>R.rep={'ngày':'day','tuần':'week','tháng':'month','năm':'year'}[m[1].toLowerCase()]);
 s=numWords(s.trim());s=' '+s+' ';
 cut(/ (sáng|trưa|chiều|tối|đêm)(?: (nay|mai|qua|kia|mốt))?(?= )/i,m=>{per=m[1].toLowerCase();const r=(m[2]||'').toLowerCase();if(r)off={nay:0,mai:1,qua:-1,kia:2,'mốt':2}[r]});
 cut(/ (hôm kia|hôm kìa|hôm qua|hôm nay|bữa nay|ngày mai|ngày mốt|ngày kia|mai|tomorrow|today|yesterday)(?= )/i,m=>off={'hôm kia':-2,'hôm kìa':-2,'hôm qua':-1,yesterday:-1,'hôm nay':0,'bữa nay':0,today:0,'ngày mai':1,mai:1,tomorrow:1,'ngày mốt':2,'ngày kia':2}[m[1].toLowerCase()]);
 cut(/ (\d+) (ngày|tuần|tháng) (sau|nữa|tới|trước|rồi)(?= )/i,m=>{const n=+m[1]*(/trước|rồi/i.test(m[3])?-1:1),u=m[2].toLowerCase();if(u=='tháng')mo=n;else off=n*(u=='tuần'?7:1)});
 cut(/ (tuần sau|tuần tới|tuần trước|tuần rồi|tháng sau|tháng tới|tháng trước|tháng rồi)(?= )/i,m=>{const k=m[1].toLowerCase(),sg=/sau|tới/.test(k)?1:-1;if(k.startsWith('tuần'))off=7*sg;else mo=sg});
 cut(/ (\d{1,2})(?::(\d{2}))?\s*(am|pm|a\.m|p\.m)(?= )/i,m=>{h=+m[1]%12+(/p/i.test(m[3])?12:0);mi=+(m[2]||0);per='x'});
 if(h===null)cut(/ (?:lúc )?(\d{1,2})\s*(?::|giờ|h)\s*(rưỡi|\d{1,2})?(?: phút)?(?= )/i,m=>{h=+m[1];mi=/rưỡi/i.test(m[2]||'')?30:+(m[2]||0)});
 if(h!==null&&h<24){if(/chiều|tối/.test(per)&&h<12)h+=12;else if(per=='trưa'&&h<=5)h+=12;else if(per=='đêm'&&h>=6&&h<12)h+=12}
 cut(/ (?:ngày )?(\d{1,2})\s*[\/-]\s*(\d{1,2})(?:\s*[\/-]\s*(\d{2,4}))?(?= )/,m=>ab={d:+m[1],m:+m[2],y:m[3]?+m[3]:0});
 if(!ab)cut(/ (?:ngày )?(\d{1,2}) tháng (\d{1,2})(?: năm (\d{4}))?(?= )/i,m=>ab={d:+m[1],m:+m[2],y:+(m[3]||0)});
 if(!ab)cut(/ ngày (\d{1,2})(?= )/i,m=>ab={d:+m[1],m:0,y:0});
 let d=new Date(base),has=false;
 if(ab){has=true;const m=ab.m||T.m;let y=ab.y?(ab.y<100?2000+ab.y:ab.y):T.y;d=new Date(y,m-1,ab.d);
  if(!ab.y){if(!ab.m){if(fut&&d<base)d=new Date(T.y,T.m,ab.d);if(!fut&&d>base)d=new Date(T.y,T.m-2,ab.d)}else{if(fut&&d<base)d=new Date(T.y+1,m-1,ab.d);if(!fut&&d>base)d=new Date(T.y-1,m-1,ab.d)}}}
 else if(wd!==null){has=true;const mon=new Date(base);mon.setDate(base.getDate()-((base.getDay()+6)%7));d=new Date(mon);d.setDate(mon.getDate()+(wd==0?6:wd-1)+7*(wk||0));
  if(wk===null){if(fut&&d<base)d.setDate(d.getDate()+7);if(!fut&&d>base)d.setDate(d.getDate()-7)}}
 else if(off!==null||mo){has=true;d.setDate(d.getDate()+(off||0));if(mo)d.setMonth(d.getMonth()+mo)}
 if(has){let k=dk(d);if(!fut&&k>tk())k=tk();R.date=k}
 if(h!==null&&h<24&&mi<60)R.time=p2(h)+':'+p2(mi);
 if(!fut)delete R.rep;
 let x=s.replace(/\s+/g,' ').trim();
 for(let i=0;i<3;i++)x=x.replace(/^(vào lúc|vào|lúc|nhắc tôi|nhắc|tạo lịch|thêm lịch|ghi nhật ký|tôi)\s+/i,'').replace(/\s+(vào lúc|vào|lúc|nhé|nha|nhá|ạ|ngày|và)$/i,'');
 x=x||src.trim();R.text=x.charAt(0).toUpperCase()+x.slice(1);return R}
//#/VOICE

let rec=null;
function mic(){
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return toast(t('nomic'));
 if(rec){rec.stop();return}
 rec=new SR();rec.lang=lang=='vi'?'vi-VN':'en-US';rec.interimResults=false;
 const b=document.querySelector('[data-a=mic]');if(b)b.classList.add('rec');
 rec.onresult=e=>{read();const r=parseVoice(e.results[0][0].transcript,F.type);
  F.text=F.text.trim()?F.text.trim()+' '+r.text:r.text;
  if(r.date)F.date=r.date;if(r.time){F.hasT=true;F.time=r.time}if(r.rep)F.rep=r.rep;renderForm()};
 rec.onerror=()=>toast(t('micerr'),3000);
 rec.onend=()=>{rec=null;const b=document.querySelector('[data-a=mic]');if(b)b.classList.remove('rec')};
 try{rec.start()}catch(x){rec=null}}

