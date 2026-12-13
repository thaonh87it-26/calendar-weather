//#QR
const QEC=[10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28];
const QNB=[1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49];
const QM=[(x,y)=>(x+y)%2==0,(x,y)=>y%2==0,(x,y)=>x%3==0,(x,y)=>(x+y)%3==0,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2==0,(x,y)=>x*y%2+x*y%3==0,(x,y)=>(x*y%2+x*y%3)%2==0,(x,y)=>((x+y)%2+x*y%3)%2==0];
const EXP=new Uint8Array(512),LOG=new Uint8Array(256);
{let x=1;for(let i=0;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&256)x^=285}for(let i=255;i<512;i++)EXP[i]=EXP[i-255]}
const gm=(a,b)=>a&&b?EXP[LOG[a]+LOG[b]]:0,gd=(a,b)=>a?EXP[LOG[a]+255-LOG[b]]:0;
const qrRaw=v=>{let r=(16*v+128)*v+64;if(v>=2){const k=Math.floor(v/7)+2;r-=(25*k-10)*k-55;if(v>=7)r-=36}return r};
const qrData=v=>Math.floor(qrRaw(v)/8)-QEC[v-1]*QNB[v-1];
const fmtBits=m=>{let r=m;for(let i=0;i<10;i++)r=(r<<1)^((r>>9)*0x537);return(m<<10|r)^0x5412};
function drawFmt(set,n,mask){const b=fmtBits(mask),g=i=>((b>>i)&1)==1;
 for(let i=0;i<6;i++)set(8,i,g(i));set(8,7,g(6));set(8,8,g(7));set(7,8,g(8));for(let i=9;i<15;i++)set(14-i,8,g(i));
 for(let i=0;i<8;i++)set(n-1-i,8,g(i));for(let i=8;i<15;i++)set(8,n-15+i,g(i));set(8,n-8,true)}
function qrBase(v){const n=v*4+17,m=[],f=[];for(let i=0;i<n;i++){m.push(new Array(n).fill(false));f.push(new Array(n).fill(false))}
 const set=(x,y,b)=>{m[y][x]=b;f[y][x]=true};
 for(let i=0;i<n;i++){set(6,i,i%2==0);set(i,6,i%2==0)}
 const fd=(cx,cy)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy)),x=cx+dx,y=cy+dy;if(x>=0&&x<n&&y>=0&&y<n)set(x,y,d!=2&&d!=4)}};
 fd(3,3);fd(n-4,3);fd(3,n-4);
 const al=v==1?[]:(()=>{const k=Math.floor(v/7)+2,st=v==32?26:Math.ceil((v*4+4)/(k*2-2))*2,r=[6];for(let p=n-7;r.length<k;p-=st)r.splice(1,0,p);return r})();
 al.forEach((cy,i)=>al.forEach((cx,j)=>{if((i==0&&j==0)||(i==0&&j==al.length-1)||(i==al.length-1&&j==0))return;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(cx+dx,cy+dy,Math.max(Math.abs(dx),Math.abs(dy))!=1)}));
 drawFmt(set,n,0);
 if(v>=7){let r=v;for(let i=0;i<12;i++)r=(r<<1)^((r>>11)*0x1F25);const b=v<<12|r;for(let i=0;i<18;i++){const bit=((b>>i)&1)==1,a=n-11+i%3,c=Math.floor(i/3);set(a,c,bit);set(c,a,bit)}}
 return{n,m,f}}
function rsDiv(d){const r=new Array(d).fill(0);r[d-1]=1;let root=1;for(let i=0;i<d;i++){for(let j=0;j<d;j++){r[j]=gm(r[j],root);if(j+1<d)r[j]^=r[j+1]}root=gm(root,2)}return r}
function rsRem(data,div){const r=div.map(()=>0);for(const b of data){const f=b^r.shift();r.push(0);div.forEach((c,i)=>r[i]^=gm(c,f))}return r}
function qrInter(data,v){const nb=QNB[v-1],el=QEC[v-1],raw=Math.floor(qrRaw(v)/8),ns=nb-raw%nb,sl=Math.floor(raw/nb),div=rsDiv(el),bl=[];
 for(let i=0,k=0;i<nb;i++){const dat=data.slice(k,k+sl-el+(i<ns?0:1));k+=dat.length;const ec=rsRem(dat,div);if(i<ns)dat.push(0);bl.push(dat.concat(ec))}
 const out=[];for(let i=0;i<bl[0].length;i++)bl.forEach((b,j)=>{if(i!=sl-el||j>=ns)out.push(b[i])});return out}
function qrPen(m,n){let p=0,d=0;
 for(let a=0;a<n;a++){for(let row=0;row<2;row++){let run=1,pv=null;for(let b=0;b<n;b++){const c=row?m[b][a]:m[a][b];if(c===pv){run++;if(run==5)p+=3;else if(run>5)p++}else{run=1;pv=c}}}
  for(let row=0;row<2;row++)for(let b=0;b+10<n;b++){let x=0,y=0;for(let i=0;i<11;i++){const c=(row?m[b+i][a]:m[a][b+i])?1:0;x=x<<1|c;y|=c<<i}if(x==0x5D0||x==0x05D||y==0x5D0||y==0x05D)p+=40}
  for(let b=0;b<n;b++){if(m[a][b])d++;if(a<n-1&&b<n-1&&m[a][b]==m[a+1][b]&&m[a][b]==m[a][b+1]&&m[a][b]==m[a+1][b+1])p+=3}}
 return p+Math.floor(Math.abs(d*20-n*n*10)/(n*n))*10}
function qrMake(text){
 const by=[...new TextEncoder().encode(text)];let v=1;
 for(;v<=40;v++)if(4+(v<=9?8:16)+by.length*8<=qrData(v)*8)break;if(v>40)return null;
 const bits=[],put=(x,l)=>{for(let i=l-1;i>=0;i--)bits.push((x>>i)&1)};
 put(4,4);put(by.length,v<=9?8:16);by.forEach(b=>put(b,8));
 const cap=qrData(v)*8;put(0,Math.min(4,cap-bits.length));put(0,(8-bits.length%8)%8);
 for(let p=0xEC;bits.length<cap;p^=0xFD)put(p,8);
 const data=[];for(let i=0;i<bits.length;i+=8){let x=0;for(let j=0;j<8;j++)x=x<<1|bits[i+j];data.push(x)}
 const cw=qrInter(data,v),base=qrBase(v),n=base.n;let k=0;
 for(let r=n-1;r>=1;r-=2){if(r==6)r=5;for(let vt=0;vt<n;vt++)for(let j=0;j<2;j++){const x=r-j,y=((r+1)&2)==0?n-1-vt:vt;if(!base.f[y][x]&&k<cw.length*8){base.m[y][x]=((cw[k>>3]>>(7-(k&7)))&1)==1;k++}}}
 let best=null,bp=1e9;
 for(let mk=0;mk<8;mk++){const m=base.m.map(r=>r.slice());for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(!base.f[y][x]&&QM[mk](x,y))m[y][x]=!m[y][x];
  drawFmt((x,y,b)=>{m[y][x]=b},n,mk);const p=qrPen(m,n);if(p<bp){bp=p;best=m}}
 return{n,m:best}}
function rsFix(b,ne){const n=b.length,S=[];let bad=false;
 for(let i=0;i<ne;i++){let s=0;for(let j=0;j<n;j++)s=gm(s,EXP[i])^b[j];S.push(s);if(s)bad=true}
 if(!bad)return true;
 let C=[1],Bp=[1],L=0,m=1,bb=1;
 for(let i=0;i<ne;i++){let d=S[i];for(let j=1;j<=L;j++)d^=gm(C[j]||0,S[i-j]);
  if(!d){m++;continue}
  const T=C.slice(),co=gd(d,bb);while(C.length<Bp.length+m)C.push(0);
  for(let j=0;j<Bp.length;j++)C[j+m]^=gm(co,Bp[j]);
  if(2*L<=i){L=i+1-L;Bp=T;bb=d;m=1}else m++}
 if(L*2>ne)return false;
 const pos=[];for(let k=0;k<n;k++){let v=0;for(let j=0;j<C.length;j++)v^=gm(C[j],EXP[((255-k)%255*j)%255]);if(!v)pos.push(k)}
 if(pos.length!=L)return false;
 const O=[];for(let i=0;i<L;i++){let v=0;for(let j=0;j<=i;j++)v^=gm(C[j]||0,S[i-j]);O.push(v)}
 for(const k of pos){const lx=(255-k)%255;let o=0,dl=0;
  for(let j=0;j<O.length;j++)o^=gm(O[j],EXP[(lx*j)%255]);
  for(let j=1;j<C.length;j+=2)dl^=gm(C[j],EXP[(lx*(j-1))%255]);
  if(!dl)return false;b[n-1-k]^=gm(EXP[k%255],gd(o,dl))}
 return true}
function qrRead(M,v){const n=v*4+17,f=qrBase(v).f,g=(x,y)=>M[y][x]?1:0,pa=[],pb=[];
 for(let i=0;i<15;i++){pa.push(i<6?[8,i]:i==6?[8,7]:i==7?[8,8]:i==8?[7,8]:[14-i,8]);pb.push(i<8?[n-1-i,8]:[8,n-15+i])}
 const rd=P=>P.reduce((a,p,i)=>a|g(p[0],p[1])<<i,0),pc=x=>{let c=0;for(;x;x&=x-1)c++;return c},A=rd(pa),B=rd(pb);
 let mk=-1,bd=4;for(let k=0;k<8;k++){const c=fmtBits(k),d=Math.min(pc(c^A),pc(c^B));if(d<bd){bd=d;mk=k}}
 if(mk<0)return null;
 const raw=Math.floor(qrRaw(v)/8),cw=new Array(raw).fill(0);let k=0;
 for(let r=n-1;r>=1;r-=2){if(r==6)r=5;for(let vt=0;vt<n;vt++)for(let j=0;j<2;j++){const x=r-j,y=((r+1)&2)==0?n-1-vt:vt;if(!f[y][x]&&k<raw*8){cw[k>>3]|=(g(x,y)^(QM[mk](x,y)?1:0))<<(7-(k&7));k++}}}
 const nb=QNB[v-1],el=QEC[v-1],ns=nb-raw%nb,sl=Math.floor(raw/nb),bl=[];for(let j=0;j<nb;j++)bl.push([]);
 let p=0;for(let i=0;i<=sl;i++)for(let j=0;j<nb;j++)if(i!=sl-el||j>=ns)bl[j].push(cw[p++]);
 const out=[];for(const b of bl){if(!rsFix(b,el))return null;out.push(...b.slice(0,b.length-el))}
 let bi=0;const rb=l=>{let x=0;for(let i=0;i<l;i++){x=x<<1|((out[bi>>3]>>(7-(bi&7)))&1);bi++}return x};
 if(rb(4)!=4)return null;const len=rb(v<=9?8:16);if(bi+len*8>out.length*8)return null;
 const by=[];for(let i=0;i<len;i++)by.push(rb(8));try{return new TextDecoder('utf-8',{fatal:true}).decode(new Uint8Array(by))}catch(e){return null}}
function qrBin(img){const w=img.width,h=img.height,d=img.data,g=new Float32Array(w*h),I=new Float64Array((w+1)*(h+1));
 for(let i=0;i<w*h;i++)g[i]=.299*d[i*4]+.587*d[i*4+1]+.114*d[i*4+2];
 for(let y=0;y<h;y++){let s=0;for(let x=0;x<w;x++){s+=g[y*w+x];I[(y+1)*(w+1)+x+1]=I[y*(w+1)+x+1]+s}}
 const r=Math.max(12,Math.round(Math.min(w,h)/8)),B=new Uint8Array(w*h);
 for(let y=0;y<h;y++){const y0=Math.max(0,y-r),y1=Math.min(h,y+r+1);for(let x=0;x<w;x++){const x0=Math.max(0,x-r),x1=Math.min(w,x+r+1),a=(y1-y0)*(x1-x0),s=I[y1*(w+1)+x1]-I[y0*(w+1)+x1]-I[y1*(w+1)+x0]+I[y0*(w+1)+x0];B[y*w+x]=g[y*w+x]*a<s*.9+2*a?1:0}}
 return B}
function qrFind(B,w,h){const C=[],ok=(c,ms)=>[1,1,3,1,1].every((e,i)=>Math.abs(c[i]-e*ms)<(e==3?1.2:.65)*ms);
 const add=(x,y,ms)=>{for(const c of C)if(Math.hypot(c.x-x,c.y-y)<Math.max(c.ms,ms)*5){c.x=(c.x*c.n+x)/(c.n+1);c.y=(c.y*c.n+y)/(c.n+1);c.ms=(c.ms*c.n+ms)/(c.n+1);c.n++;return}C.push({x,y,ms,n:1})};
 const vc=(x,y,ms)=>{x=Math.round(x);const P=yy=>B[yy*w+x],c=[0,0,0,0,0];let i=y;
  while(i>=0&&P(i)){c[2]++;i--}if(i<0)return 0;while(i>=0&&!P(i)){c[1]++;i--}if(i<0)return 0;while(i>=0&&P(i)){c[0]++;i--}
  const up=c[2];i=y+1;while(i<h&&P(i)){c[2]++;i++}if(i>=h)return 0;while(i<h&&!P(i)){c[3]++;i++}if(i>=h)return 0;while(i<h&&P(i)){c[4]++;i++}
  const t=c[0]+c[1]+c[2]+c[3]+c[4];if(!ok(c,t/7)||Math.abs(t-7*ms)>ms*2.5)return 0;return{cy:y-up+1+c[2]/2,ms:t/7}};
 for(let y=0;y<h;y++){const rn=[];let s=0,cur=B[y*w];
  for(let x=1;x<=w;x++){const v=x<w?B[y*w+x]:1-cur;if(v!=cur){rn.push([s,x-s,cur]);s=x;cur=v}}
  for(let i=0;i+4<rn.length;i++){if(!rn[i][2])continue;const c=rn.slice(i,i+5).map(r=>r[1]),ms=(c[0]+c[1]+c[2]+c[3]+c[4])/7;
   if(ok(c,ms)){const cx=rn[i+2][0]+rn[i+2][1]/2,r=vc(cx,y,ms);if(r)add(cx,r.cy,(ms+r.ms)/2)}}}
 return C}
function qrTriple(C){C=C.filter(c=>c.n>=2).sort((a,b)=>b.n-a.n).slice(0,7);let best=null,bs=9;
 for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)for(let k=j+1;k<C.length;k++){const T=[C[i],C[j],C[k]];
  for(let a=0;a<3;a++){const A=T[a],B=T[(a+1)%3],D=T[(a+2)%3],d1=Math.hypot(B.x-A.x,B.y-A.y),d2=Math.hypot(D.x-A.x,D.y-A.y),d3=Math.hypot(B.x-D.x,B.y-D.y);
   const sc=Math.abs(d1-d2)/Math.max(d1,d2)+Math.abs(d3-Math.hypot(d1,d2))/d3,mr=Math.max(A.ms,B.ms,D.ms)/Math.min(A.ms,B.ms,D.ms);
   if(sc<bs&&sc<.3&&mr<1.6){bs=sc;best=[A,B,D]}}}
 if(!best)return null;let[A,B,D]=best;if((B.x-A.x)*(D.y-A.y)-(B.y-A.y)*(D.x-A.x)<0)[B,D]=[D,B];return[A,B,D]}
const run5=(B,w,h,x,y,dx,dy)=>{const at=i=>{const a=x+dx*i,b=y+dy*i;return a>=0&&b>=0&&a<w&&b<h?B[b*w+a]:-1},c0=at(0),sd=s=>{let i=0,hf=0,r1=0,r2=0;while(at(s*i)===c0){hf++;i++}if(at(s*i)<0)return 0;while(at(s*i)===1-c0){r1++;i++}if(at(s*i)<0)return 0;while(at(s*i)===c0){r2++;i++}return[hf,r1,r2]},p=sd(1),m=sd(-1);
 return p&&m?{c:[m[2],m[1],p[0]+m[0]-1,p[1],p[2]],o:(p[0]-m[0])/2}:null};
function qrAlign(B,w,h,px,py,ms){const r=Math.round(ms*5);let best=null,bd=1e9;
 const ok=c=>[1,2,3].every(i=>Math.abs(c[i]-ms)<ms*.5)&&c[0]>ms*.5&&c[4]>ms*.5;
 for(let y=Math.round(py-r);y<=py+r;y++)for(let x=Math.round(px-r);x<=px+r;x++){if(x<0||y<0||x>=w||y>=h||!B[y*w+x])continue;
  const a=run5(B,w,h,x,y,1,0);if(!a||!ok(a.c))continue;const b=run5(B,w,h,x,y,0,1);if(!b||!ok(b.c))continue;
  const cx=x+a.o+.5,cy=y+b.o+.5,d=Math.hypot(cx-px,cy-py);if(d<bd){bd=d;best=[cx,cy]}}
 return best}
function homog(src,dst){const A=[],b=[];for(let i=0;i<4;i++){const[x,y]=src[i],[u,v]=dst[i];A.push([x,y,1,0,0,0,-u*x,-u*y]);b.push(u);A.push([0,0,0,x,y,1,-v*x,-v*y]);b.push(v)}
 for(let i=0;i<8;i++){let p=i;for(let r=i+1;r<8;r++)if(Math.abs(A[r][i])>Math.abs(A[p][i]))p=r;[A[i],A[p]]=[A[p],A[i]];[b[i],b[p]]=[b[p],b[i]];
  for(let r=0;r<8;r++)if(r!=i){const f=A[r][i]/A[i][i];for(let c=i;c<8;c++)A[r][c]-=f*A[i][c];b[r]-=f*b[i]}}
 const q=b.map((x,i)=>x/A[i][i]);return(x,y)=>{const k=q[6]*x+q[7]*y+1;return[(q[0]*x+q[1]*y+q[2])/k,(q[3]*x+q[4]*y+q[5])/k]}}
function qrDecode(img){const w=img.width,h=img.height,B=qrBin(img),T=qrTriple(qrFind(B,w,h));if(!T)return null;
 const[A,P,Q]=T,ms=(A.ms+P.ms+Q.ms)/3,dd=(Math.hypot(P.x-A.x,P.y-A.y)+Math.hypot(Q.x-A.x,Q.y-A.y))/2,v0=Math.round((dd/ms-10)/4);
 for(const dv of[0,1,-1,2,-2]){const v=v0+dv;if(v<1||v>40)continue;const n=v*4+17,s=n-7,ux=(P.x-A.x)/s,uy=(P.y-A.y)/s,vx=(Q.x-A.x)/s,vy=(Q.y-A.y)/s;
  let map=(c,r)=>[A.x+(c-3.5)*ux+(r-3.5)*vx,A.y+(c-3.5)*uy+(r-3.5)*vy];
  if(v>=2){const g=map(n-6.5,n-6.5),al=qrAlign(B,w,h,g[0],g[1],dd/s);if(al)map=homog([[3.5,3.5],[n-3.5,3.5],[3.5,n-3.5],[n-6.5,n-6.5]],[[A.x,A.y],[P.x,P.y],[Q.x,Q.y],al])}
  const at=(c,r)=>{const p=map(c,r),x=Math.floor(p[0]),y=Math.floor(p[1]);return x>=0&&y>=0&&x<w&&y<h?B[y*w+x]:0},M=[];
  for(let r=0;r<n;r++){M.push([]);for(let c=0;c<n;c++)M[r].push(at(c+.5,r+.5)*2+at(c+.3,r+.5)+at(c+.7,r+.5)+at(c+.5,r+.3)+at(c+.5,r+.7)>=4)}
  const o=qrRead(M,v);if(o!=null)return o}
 return null}
//#/QR

