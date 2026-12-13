/* ===== v11: popup, nút Back, xem ảnh ===== */
//#LAYERS
let LST=[];
// Mỗi popup mở thì thêm 1 mục lịch sử {u: độ sâu}. Đóng popup bằng mã thì KHÔNG đụng lịch sử (không gọi go/back bất đồng bộ).
// Độ sâu hiện tại luôn đọc từ history.state, nên vẫn đúng sau khi tải lại trang hoặc khôi phục từ bộ nhớ.
const lyDepth=()=>(history.state&&history.state.u)||0;
function lyApply(id,hidden){const i=LST.indexOf(id);if(!hidden&&i<0){LST.push(id);return 1}if(hidden&&i>=0)LST.splice(i,1);return 0}
function lyPush(n){while(n-->0)history.pushState({u:lyDepth()+1},'')}
// Vuốt Back: còn popup thì đóng popup trên cùng; hết popup thì thoát app (nhảy về mục gốc rồi lùi thêm một bước)
function lyBack(){if(LST.length)return LST.pop();const u=lyDepth();if(u>0)history.go(-u);else history.back();return null}
//#/LAYERS
function closeLayer(id){if(id=='sc')return stopScan();if(id=='wv'){$('#wv').hidden=true;WS.day=0;renderW();return}$('#'+id).hidden=true}
// Popup mở sau luôn nằm trên popup mở trước (không phụ thuộc thứ tự trong HTML)
const OVS=['modal','fm','lm','sm','xm','qm','sc','cm','wv','iv'];
function lyZ(){OVS.forEach(id=>{const e=$('#'+id);if(e)e.style.zIndex=''});LST.forEach((id,i)=>{const e=$('#'+id);if(e)e.style.zIndex=10+i})}
const mo=new MutationObserver(rs=>{let n=0;rs.forEach(r=>{n+=lyApply(r.target.id,r.target.hidden)});lyPush(n);lyZ()});
OVS.forEach(id=>mo.observe($('#'+id),{attributes:true,attributeFilter:['hidden']}));
addEventListener('popstate',()=>{const id=lyBack();if(id)closeLayer(id)});
document.addEventListener('click',e=>{const o=e.target;if(o.classList&&o.classList.contains('ov')&&o.id!='al'&&!o.hidden)closeLayer(o.id)});
