
//#LUNAR
const PI=Math.PI;
function jdFromDate(dd,mm,yy){const a=Math.floor((14-mm)/12),y=yy+4800-a,m=mm+12*a-3;let jd=dd+Math.floor((153*m+2)/5)+365*y+Math.floor(y/4)-Math.floor(y/100)+Math.floor(y/400)-32045;if(jd<2299161)jd=dd+Math.floor((153*m+2)/5)+365*y+Math.floor(y/4)-32083;return jd}
function NewMoon(k){const T=k/1236.85,T2=T*T,T3=T2*T,dr=PI/180;let J=2415020.75933+29.53058868*k+0.0001178*T2-0.000000155*T3;J+=0.00033*Math.sin((166.56+132.87*T-0.009173*T2)*dr);const M=359.2242+29.10535608*k-0.0000333*T2-0.00000347*T3,Mp=306.0253+385.81691806*k+0.0107306*T2+0.00001236*T3,F=21.2964+390.67050646*k-0.0016528*T2-0.00000239*T3;let C=(0.1734-0.000393*T)*Math.sin(M*dr)+0.0021*Math.sin(2*dr*M);C-=0.4068*Math.sin(Mp*dr);C+=0.0161*Math.sin(dr*2*Mp);C-=0.0004*Math.sin(dr*3*Mp);C+=0.0104*Math.sin(dr*2*F);C-=0.0051*Math.sin(dr*(M+Mp));C-=0.0074*Math.sin(dr*(M-Mp));C+=0.0004*Math.sin(dr*(2*F+M));C-=0.0004*Math.sin(dr*(2*F-M));C-=0.0006*Math.sin(dr*(2*F+Mp));C+=0.0010*Math.sin(dr*(2*F-Mp));C+=0.0005*Math.sin(dr*(2*Mp+M));const dt=T<-11?0.001+0.000839*T+0.0002261*T2-0.00000845*T3-0.000000081*T*T3:-0.000278+0.000265*T+0.000262*T2;return J+C-dt}
function SunLongitude(j){const T=(j-2451545.5)/36525,T2=T*T,dr=PI/180,M=357.52910+35999.05030*T-0.0001559*T2-0.00000048*T*T2,L0=280.46645+36000.76983*T+0.0003032*T2;let DL=(1.914600-0.004817*T-0.000014*T2)*Math.sin(dr*M);DL+=(0.019993-0.000101*T)*Math.sin(dr*2*M)+0.000290*Math.sin(dr*3*M);let L=(L0+DL)*dr;L-=PI*2*Math.floor(L/(PI*2));return L}
const sunLong=(d,tz)=>Math.floor(SunLongitude(d-0.5-tz/24)/PI*6);
const newMoonDay=(k,tz)=>Math.floor(NewMoon(k)+0.5+tz/24);
function lunarMonth11(yy,tz){const off=jdFromDate(31,12,yy)-2415021,k=Math.floor(off/29.530588853);let nm=newMoonDay(k,tz);if(sunLong(nm,tz)>=9)nm=newMoonDay(k-1,tz);return nm}
function leapOffset(a11,tz){const k=Math.floor((a11-2415021.076998695)/29.530588853+0.5);let last=0,i=1,arc=sunLong(newMoonDay(k+i,tz),tz);do{last=arc;i++;arc=sunLong(newMoonDay(k+i,tz),tz)}while(arc!=last&&i<14);return i-1}
function solar2lunar(dd,mm,yy,tz){const dn=jdFromDate(dd,mm,yy),k=Math.floor((dn-2415021.076998695)/29.530588853);let ms=newMoonDay(k+1,tz);if(ms>dn)ms=newMoonDay(k,tz);let a11=lunarMonth11(yy,tz),b11=a11,ly;if(a11>=ms){ly=yy;a11=lunarMonth11(yy-1,tz)}else{ly=yy+1;b11=lunarMonth11(yy+1,tz)}const ld=dn-ms+1,diff=Math.floor((ms-a11)/29);let lp=0,lm=diff+11;if(b11-a11>365){const lo=leapOffset(a11,tz);if(diff>=lo){lm=diff+10;if(diff==lo)lp=1}}if(lm>12)lm-=12;if(lm>=11&&diff<4)ly-=1;return[ld,lm,ly,lp]}
//#/LUNAR

