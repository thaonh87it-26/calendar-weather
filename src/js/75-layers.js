/* ===== v11: popup, nút Back, xem ảnh ===== */
//#LAYERS
let LST=[],LHD=0,LSK=0;
function lyApply(id,hidden){const i=LST.indexOf(id);if(!hidden&&i<0)LST.push(id);else if(hidden&&i>=0)LST.splice(i,1)}
function lySync(){if(LST.length>LHD){while(LHD<LST.length)history.pushState({u:++LHD},'')}else if(LST.length<LHD){const n=LHD-LST.length;LHD=LST.length;LSK=1;history.go(-n)}}
function lyPop(){if(LSK){LSK=0;return null}if(!LST.length){LHD=0;return null}LHD=Math.max(0,LHD-1);return LST.pop()}
//#/LAYERS
function closeLayer(id){if(id=='sc')return stopScan();if(id=='wv'){$('#wv').hidden=true;WS.day=0;renderW();return}$('#'+id).hidden=true}
// Popup mở sau luôn nằm trên popup mở trước (không phụ thuộc thứ tự trong HTML)
const OVS=['modal','fm','lm','sm','xm','qm','sc','cm','wv','iv'];
function lyZ(){OVS.forEach(id=>{const e=$('#'+id);if(e)e.style.zIndex=''});LST.forEach((id,i)=>{const e=$('#'+id);if(e)e.style.zIndex=10+i})}
const mo=new MutationObserver(rs=>{rs.forEach(r=>lyApply(r.target.id,r.target.hidden));lySync();lyZ()});
OVS.forEach(id=>mo.observe($('#'+id),{attributes:true,attributeFilter:['hidden']}));
addEventListener('popstate',()=>{const id=lyPop();if(id)closeLayer(id)});
document.addEventListener('click',e=>{const o=e.target;if(o.classList&&o.classList.contains('ov')&&o.id!='al'&&!o.hidden)closeLayer(o.id)});
