// 모니터 속 2D 캐드. draw(ctx, 폰인지, p): 0→1 선과 원, 1→2 편집, 2→3 단면도, 3→4 치수와 완성. 화면은 1590×900, 치수는 mm.
const Cad=(()=>{
const lin=(p,a,b)=>Math.min(1,Math.max(0,(p-a)/(b-a))),ease=(p,a,b)=>{const t=lin(p,a,b);return t*t*(3-2*t)},out=(p,a,b)=>1-(1-lin(p,a,b))**3,mix=(a,b,t)=>a+(b-a)*t;
const P='Pretendard, "Apple SD Gothic Neo", sans-serif',PJ='#66727f';
// 화면 색과 출력한 종이 색
const DARK=['#0a0d12','#f3f6fa','#ff5a3c','#5f9dc4','#8fd6ff','#aab4bf','#ffffff','#9aa5b1'],PAPER=['#f4f2ee','#14171c','#d8452c','#59636e','#2b4258','#14171c','#14171c','#59636e'];
let BG,LN,CT,HT,DM,FR,TX,TS;const ink=a=>[BG,LN,CT,HT,DM,FR,TX,TS]=a;ink(DARK);
const load=()=>Promise.resolve();
let c,U=1; // U: 선 굵기 배율
const A=(a,f)=>{if(a>.003){c.save();c.globalAlpha*=Math.min(1,a);f();c.restore()}};
const T=(t,x,y,s,col,w=500,al='left',ls=0)=>{c.font=`${w} ${s}px ${P}`;c.letterSpacing=ls+'px';c.fillStyle=col;c.textAlign=al;c.textBaseline='middle';c.fillText(t,x,y+s*.045);c.letterSpacing='0px'};
const R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
const clip=(x,y,w,h,f)=>{c.save();c.beginPath();c.rect(x,y,w,h);c.clip();f();c.restore()};
// ---------- 자리: 정면도 중심, 단면도 왼쪽 끝, 1mm의 크기
// 앞의 두 단계는 정면도를 가운데에 크게 두고, 단면도를 그릴 때 화면을 옆으로 옮긴다
const L=(ph,p)=>{const k=ease(p,1.88,2.04),b=ph?{h:92,tl:104,cb:96,s:5.55,x:476,y:436,sx:1040,fs:34,w:1.7}:{h:60,tl:64,cb:58,s:6.05,x:470,y:410,sx:908,fs:24,w:1},q=ph?[6.5,847,448]:[7.1,827,451];
 b.s=mix(q[0],b.s,k);b.x=mix(q[1],b.x,k);b.y=mix(q[2],b.y,k);b.sx=mix(1700,b.sx,k);return b};
let g;const X=x=>g.x+x*g.s,Y=y=>g.y-y*g.s,SX=x=>g.sx+x*g.s;
const line=(pts,t,col,w,dash)=>{if(t<=0)return;let D=0;const d=pts.slice(1).map((q,i)=>{const l=Math.hypot(q[0]-pts[i][0],q[1]-pts[i][1]);D+=l;return l});let r=D*t;c.beginPath();c.moveTo(...pts[0]);
 for(let i=0;i<d.length&&r>0;i++){const u=Math.min(1,r/(d[i]||1));c.lineTo(mix(pts[i][0],pts[i+1][0],u),mix(pts[i][1],pts[i+1][1],u));r-=d[i]}
 c.strokeStyle=col;c.lineWidth=w*U;c.lineCap='butt';c.lineJoin='round';c.setLineDash((dash||[]).map(v=>v*U));c.stroke();c.setLineDash([])};
const ring=(x,y,r,col,w,dash,a=0,b=7)=>{if(r<=0)return;c.beginPath();c.arc(X(x),Y(y),r*g.s,a,b);c.strokeStyle=col;c.lineWidth=w*U;c.setLineDash((dash||[]).map(v=>v*U));c.stroke();c.setLineDash([])};
const DD=[22,6,4,6],OW=2.6,TW=1.5;
// 도구 그림
const ICO={
 line:()=>{c.moveTo(-10,10);c.lineTo(10,-10);c.moveTo(-10,10);c.arc(-10,10,.8,0,7);c.moveTo(10,-10);c.arc(10,-10,.8,0,7)},
 circle:()=>{c.arc(0,0,11,0,7);c.moveTo(0,0);c.lineTo(8,-7.5)},
 array:()=>{for(let i=0;i<6;i++){const a=i*Math.PI/3;c.moveTo(9.5*Math.cos(a)+2.6,9.5*Math.sin(a));c.arc(9.5*Math.cos(a),9.5*Math.sin(a),2.6,0,7)}},
 trim:()=>{c.moveTo(-11,4);c.lineTo(11,4);c.moveTo(0,4);c.lineTo(0,-11);c.moveTo(-3,9);c.lineTo(3,14);c.moveTo(3,9);c.lineTo(-3,14)},
 fillet:()=>{c.moveTo(-10,-10);c.lineTo(-10,0);c.arc(0,0,10,Math.PI,Math.PI/2,true);c.lineTo(10,10)},
 hatch:()=>{c.rect(-11,-9,22,18);for(const k of [-8,0,8]){c.moveTo(k-7,9);c.lineTo(k+7,-9)}},
 dim:()=>{c.moveTo(-11,-9);c.lineTo(-11,9);c.moveTo(11,-9);c.lineTo(11,9);c.moveTo(-11,0);c.lineTo(11,0);c.moveTo(-7,-3.5);c.lineTo(-11,0);c.lineTo(-7,3.5);c.moveTo(7,-3.5);c.lineTo(11,0);c.lineTo(7,3.5)},
 text:()=>{c.moveTo(-9,-10);c.lineTo(9,-10);c.moveTo(0,-10);c.lineTo(0,11)}};
const LAY=[['중심선','#ff5a3c',1],['외형선','#f3f6fa',0],['해칭','#5f9dc4',0],['치수선','#8fd6ff',0]];
function frame(ph,tool,name,cmd,val,lay){
 R(0,0,1590,900,BG);const{h,tl,cb}=g;
 c.fillStyle='#161c24';const st=g.s*10;for(let x=X(0)%st;x<1590;x+=st)for(let y=Y(0)%st;y<900;y+=st)c.fillRect(x-1*g.w,y-1*g.w,2*g.w,2*g.w);
 return()=>{R(0,h,tl,900-h,'#12171e');R(tl-1.5,h,1.5,900-h-cb,'#252e39');const n=Object.keys(ICO),step=(900-h-cb)/n.length;
  n.forEach((k,i)=>{const y=h+step*(i+.5),on=k===tool,q=ph?38:23;if(on){c.fillStyle='#2c3947';c.beginPath();c.roundRect(tl/2-q,y-q,q*2,q*2,ph?10:6);c.fill()}c.save();c.translate(tl/2,y);const z=ph?1.7:1;c.scale(z,z);c.strokeStyle=on?DM:'#8a96a3';c.lineWidth=2.1;c.lineCap=c.lineJoin='round';c.beginPath();ICO[k]();c.stroke();c.restore()});
  R(0,0,1590,h,'#070a0e');R(0,h-1.5,1590,1.5,'#252e39');T('플랜지 도면',ph?34:26,h/2,ph?36:23,'#e3eaf2',600);T(name,1590-(ph?34:26),h/2,ph?36:23,DM,600,'right');
  R(0,900-cb,1590,cb,'#070a0e');R(0,900-cb,1590,1.5,'#252e39');const fs=ph?42:25,y=900-cb/2;T(cmd,ph?34:26,y,fs,'#fff',600);const w=c.measureText(cmd).width;if(val){T(val,(ph?34:26)+w+fs*.9,y,fs,DM,600)}
  if(!ph){let x=1564;[...LAY].reverse().forEach(([t,col,d])=>{const on=t===lay;T(t,x,y,21,on?'#fff':'#7d8995',on?600:500,'right');x-=c.measureText(t).width+12;c.strokeStyle=col;c.globalAlpha=on?1:.55;c.lineWidth=3;c.setLineDash(d?[11,4,3,4]:[]);c.beginPath();c.moveTo(x-34,y);c.lineTo(x,y);c.stroke();c.setLineDash([]);c.globalAlpha=1;x-=66})}}}
const cursor=(x,y)=>{c.strokeStyle='#4a5968';c.lineWidth=1.4*g.w;c.beginPath();c.moveTo(g.tl,y);c.lineTo(1590,y);c.moveTo(x,g.h);c.lineTo(x,900-g.cb);c.stroke();const s=7*g.w;c.strokeStyle='#fff';c.lineWidth=2*g.w;c.strokeRect(x-s,y-s,s*2,s*2)};
// ---------- 정면도
const HOLE=[0,1,2,3,4,5].map(i=>Math.PI/2+i*Math.PI/3),KA=Math.asin(4/12.5);
function front(p){
 const m=[[-53,0],[53,0]].map(q=>[X(q[0]),Y(q[1])]),n=[[0,53],[0,-53]].map(q=>[X(q[0]),Y(q[1])]);
 line(m,1,CT,TW,DD);line(n,ease(p,-.08,.09),CT,TW,DD);
 const grow=(r,a,b,col=LN,w=OW,d)=>{const t=ease(p,a,b);if(t<=0)return;ring(0,0,r*t,col,w,d);if(t<1){const an=-.72,x=X(r*t*Math.cos(an)),y=Y(-r*t*Math.sin(an));line([[X(0),Y(0)],[x,y]],1,DM,1.4,[6,5]);front.cur=[x,y]}};
 front.cur=null;grow(46,.12,.32);grow(22.5,.38,.48);grow(20.5,.5,.57);grow(35,.59,.69,CT,TW,DD);
 // 구멍: 키 홈이 생기면 그 안쪽 호를 잘라 낸다
 const cut=ease(p,1.74,1.84);if(p<1.6)grow(12.5,.72,.84);else{ring(0,0,12.5,LN,OW,0,-Math.PI/2+KA,Math.PI*1.5-KA);if(cut<1)A(1-cut,()=>ring(0,0,12.5,cut>0||p>1.68?CT:LN,OW,p>1.68?[7,6]:0,-Math.PI/2-KA,-Math.PI/2+KA));
  const y0=Math.sqrt(12.5*12.5-16);line([[-4,y0],[-4,15.8],[4,15.8],[4,y0]].map(q=>[X(q[0]),Y(q[1])]),ease(p,1.6,1.7),LN,OW)}
 // 볼트 구멍 하나를 그리고 원형으로 배열
 const a=ease(p,1.04,1.13),b=ease(p,1.14,1.2);if(a>0)HOLE.forEach((h,i)=>{const t=i?ease(p,1.24,1.56):1;if(i&&p<1.24)return;const an=mix(HOLE[0],h,t),x=35*Math.cos(an),y=35*Math.sin(an),mv=i&&t<1;ring(x,y,7*a,mv?DM:LN,OW);ring(x,y,4*b,mv?DM:LN,OW);
  if(b>0){const u=[Math.cos(an),Math.sin(an)];line([[X(x-u[0]*9.5),Y(y-u[1]*9.5)],[X(x+u[0]*9.5),Y(y+u[1]*9.5)]],b,CT,TW,[12,4,3,4])}});
 if(p>1.24&&p<1.56){c.save();c.globalAlpha=.9*(1-ease(p,1.5,1.56));const e=mix(HOLE[0],HOLE[5],ease(p,1.32,1.58));c.beginPath();c.arc(X(0),Y(0),28.5*g.s,-HOLE[0],-e,true);c.strokeStyle=DM;c.lineWidth=2*U;c.setLineDash([9*U,7*U]);c.stroke();c.restore()}
}
// ---------- 단면도 (x: 앞면에서 뒤로, y: 중심에서)
const F=Array.from({length:13},(_,k)=>{const t=Math.PI/24*k;return[22+4*Math.sin(t),26.5-4*Math.cos(t)]});
const half=(s,b)=>[[[0,b],[0,20.5],[2,22.5],...F,[26,28],[31,28],[31,31],[40,31],[40,b],[0,b]].map(q=>[q[0],q[1]*s]),[[26,42],[26,46],[40,46],[40,39],[31,39],[31,42],[26,42]].map(q=>[q[0],q[1]*s])];
const SEC=[...half(1,15.8),...half(-1,12.5)],V=q=>[SX(q[0]),Y(q[1])],YK=Math.sqrt(12.5*12.5-16);
function section(p){
 line([V([-6,0]),V([46,0])],ease(p,2.02,2.1),CT,TW,DD);for(const s of [1,-1])line([V([22,35*s]),V([45,35*s])],ease(p,2.44,2.5),CT,TW,[12,4,3,4]);
 // 정면도에서 이어 온 선
 const k=1-ease(p,2.86,2.95);A(k,()=>[46,22.5,15.8,-12.5,-22.5,-46].forEach((y,i)=>{const r=Math.abs(y),x=r===15.8?4:0;line([[X(x),Y(y)],[SX(48),Y(y)]],ease(p,2.06+i*.025,2.22+i*.025),PJ,1.5,[8,7])}));
 // 해칭
 const h=ease(p,2.62,2.86);if(h>0){c.save();c.beginPath();SEC.forEach(P=>P.forEach((q,i)=>i?c.lineTo(...V(q)):c.moveTo(...V(q))));c.clip('evenodd');c.strokeStyle=HT;c.lineWidth=1.5*U;c.beginPath();const w=40*g.s,H=92*g.s,st=2.5*g.s*(g.w>1?1.25:1),n=Math.floor((w+H)/st*h);for(let i=0;i<=n;i++){const d=i*st;c.moveTo(SX(0)+d,Y(46));c.lineTo(SX(0)+d-H,Y(-46))}c.stroke();c.restore()}
 SEC.forEach((P,i)=>line(P.map(V),ease(p,2.24+i*.05,2.42+i*.05),LN,OW));
 const e=ease(p,2.5,2.6);[[[26,28],[26,42]],[[31,28],[31,42]],[[40,31],[40,39]],[[26,-28],[26,-42]],[[31,-28],[31,-42]],[[40,-31],[40,-39]],[[0,-12.5],[0,15.8]],[[40,-12.5],[40,15.8]]].forEach(q=>line(q.map(V),e,LN,OW));line([V([0,YK]),V([40,YK])],e,LN,OW*.7);
 // 자른 자리 표시
 A(ease(p,2.0,2.05),()=>{const f=g.fs*1.1;for(const s of [1,-1]){const y=Y(50.5*s);c.strokeStyle=LN;c.lineWidth=4*U;c.beginPath();c.moveTo(X(0),y);c.lineTo(X(0),y+s*14*g.w);c.stroke();arrow(X(0)-26*g.w,y,X(0)-2*g.w,y,LN);T('A',X(0)-42*g.w,y,f,LN,600,'center')}});
}
function arrow(x0,y0,x1,y1,col,z=1){const a=Math.atan2(y1-y0,x1-x0),s=13*g.w*z;c.strokeStyle=c.fillStyle=col;c.lineWidth=1.5*U;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();c.beginPath();c.moveTo(x1,y1);c.lineTo(x1-s*Math.cos(a-.2),y1-s*Math.sin(a-.2));c.lineTo(x1-s*Math.cos(a+.2),y1-s*Math.sin(a+.2));c.fill()}
// ---------- 치수
const txt=(t,x,y,rot,col=DM)=>{c.save();c.translate(x,y);c.rotate(rot);c.font=`600 ${g.fs}px ${P}`;const w=c.measureText(t).width+g.fs*.5;R(-w/2,-g.fs*.62,w,g.fs*1.24,BG);T(t,0,0,g.fs,col,600,'center');c.restore()};
function dimV(xa,x,y0,y1,t,k){if(k<=0)return;const Y0=Y(y0),Y1=Y(y1),q=(a)=>line([[xa+Math.sign(x-xa)*6*g.w,a],[x+Math.sign(x-xa)*8*g.w,a]],k,DM,1.4);q(Y0);q(Y1);const m=(Y0+Y1)/2;arrow(x,m,x,mix(m,Y0,k),DM);arrow(x,m,x,mix(m,Y1,k),DM);A(ease(k,.5,1),()=>txt(t,x,m,-Math.PI/2))}
function dimH(y,ya,x0,x1,t,k){if(k<=0)return;const q=a=>line([[a,ya],[a,y+Math.sign(y-ya)*8*g.w]],k,DM,1.4);q(x0);q(x1);const m=(x0+x1)/2;arrow(m,y,mix(m,x0,k),y,DM);arrow(m,y,mix(m,x1,k),y,DM);A(ease(k,.5,1),()=>txt(t,m,y,0))}
function dims(ph,p){const k=(i)=>ease(p,3.02+i*.045,3.12+i*.045),w=g.w,e=SX(40);
 dimV(e,e+(ph?150:132),46,-46,'Ø92',k(0));dimV(SX(0),SX(0)-(ph?74:62),22.5,-22.5,'Ø45',k(1));dimV(e,e+(ph?70:60),15.8,-12.5,'28.3',k(2));
 dimH(Y(46)-(ph?46:33),Y(46)-6*w,SX(26),SX(40),'14',k(3));dimH(Y(-46)+(ph?52:44),Y(-22.5)+6*w,SX(0),SX(40),'40',k(4));
 const l=k(5);if(l>0){const a=HOLE[5],hx=X(35*Math.cos(a)+7*Math.cos(.9)),hy=Y(35*Math.sin(a)+7*Math.sin(.9)),ex=hx+(ph?52:46),ey=hy-(ph?76:70);line([[hx,hy],[ex,ey],[ex+(ph?120:96),ey]],l,DM,1.5);arrow(mix(hx,ex,.4),mix(hy,ey,.4),hx,hy,DM);A(ease(l,.5,1),()=>T('6-Ø8',ex+(ph?60:48),ey-g.fs*.72,g.fs,DM,600,'center'))}
 
}
function sheet(ph,p){const t=ease(p,3.3,3.46);if(t<=0)return;const y1=900-g.cb-(ph?18:12),x0=g.tl+(ph?18:12),y0=g.h+(ph?18:12),x1=1590-(ph?18:12);line([[x0,y0],[x1,y0],[x1,y1],[x0,y1],[x0,y0]],t,FR,2);
 if(ph)return;const w=[92,150,128],W=w[0]+w[1]+w[2],h=34,X0=x1-W,Y0=y1-h*3,k=ease(p,3.38,3.5);R(X0,Y0,W*k,h*3,BG);
 const s=[[[X0,y1],[X0,Y0],[x1,Y0]],[[X0,Y0+h],[x1,Y0+h]],[[X0,Y0+2*h],[x1,Y0+2*h]],[[X0+w[0],Y0],[X0+w[0],y1]],[[X0+w[0]+w[1],Y0],[X0+w[0]+w[1],y1]]];s.forEach(q=>line(q,k,FR,1.6));
 A(ease(p,3.46,3.54),()=>[['품명','플랜지','3각법'],['척도','1 : 1','수량 1'],['재질','SM45C','단위 mm']].forEach((r,i)=>r.forEach((t,j)=>T(t,X0+[0,w[0],w[0]+w[1]][j]+w[j]/2,Y0+h*(i+.5),19,j?TX:TS,j===1?600:500,'center'))))}
const names=(ph,p)=>{const y=Y(-46)+(ph?0:92);if(ph)return;A(ease(p,2.04,2.1),()=>T('정면도',X(0),Y(-46)+84,24,TX,600,'center'));A(ease(p,2.88,2.96),()=>T('단면도 A-A',SX(20),Y(-46)+84,24,TX,600,'center'))};
// ---------- 출력: 위에서 아래로 내려가며 화면의 도면이 종이 도면이 된다
function print(ph,p,sheetArt){const t=ease(p,3.56,3.92);if(t<=0)return;const x=g.tl,w=1590-g.tl,h=900-g.h-g.cb,y=g.h+h*t;ink(PAPER);clip(x,g.h,w,h*t,()=>{R(x,g.h,w,h,BG);sheetArt()});ink(DARK);
 if(t<1)R(x,y-2*U,w,4*U,CT)}
const STEP=[[0,'line','선','중심선 그리기','',0],[.11,'circle','원','원 그리기',()=>'Ø92',1],[.375,'circle','원','원 그리기',()=>'Ø45',1],[.49,'circle','원','원 그리기',()=>'Ø41',1],[.58,'circle','원','중심선 원 그리기',()=>'Ø70',0],[.705,'circle','원','원 그리기',()=>'Ø25',1],[1.0,'circle','원','볼트 구멍 그리기',()=>'Ø14, Ø8',1],[1.22,'array','원형 배열','원형 배열',()=>'6개, 360°',1],[1.58,'line','선','키 홈 그리기',()=>'폭 8',1],[1.68,'trim','자르기','안쪽 선 자르기','',1],[2.0,'line','선','정면도에서 선 잇기','',1],[2.22,'line','선','단면 윤곽 그리기','',1],[2.6,'hatch','해칭','해칭 넣기',()=>'45°',2],[2.98,'dim','치수','치수 기입','',3],[3.28,'text','문자','도면틀과 표제란 작성','',3],[3.54,'','출력','도면 출력','A4, 척도 1 : 1',3]];
function draw(ctx,ph,p){c=ctx;g=L(ph,p);U=g.w;c.save();c.beginPath();c.rect(0,0,1590,900);c.clip();
 const s=STEP.filter(q=>p>=q[0]).at(-1),bar=frame(ph,s[1],s[2],s[3],typeof s[4]==='function'?s[4]():s[4],LAY[s[5]][0]);
 clip(g.tl,g.h,1590-g.tl,900-g.h-g.cb,()=>{const art=()=>{front(p);section(p);sheet(ph,p);dims(ph,p);names(ph,p)};art();const q=front.cur;if(q&&p<1)cursor(...q);print(ph,p,art)});bar();c.restore()}
const pin=(i,p)=>{g=L(false,p);const on=[mix(64,X(-46),ease(p,.14,.3)),X(46),64,1574][i],k=i<3?ease(p,i+.97,i+1.08):0;return[mix(on,i%2?1590:0,k)]};
// ---------- 도면 작성 예시: 구멍 하나가 60°씩 돌며 여섯 개가 되고 치수가 들어간다 — 폰 700×760, PC 1000×520
function scene(ctx,ph,p){c=ctx;g=ph?{x:350,y:290,s:5.1,sx:0,w:1.2,fs:32,tl:0,h:0,cb:0}:{x:272,y:236,s:4.15,sx:0,w:1,fs:27,tl:0,h:0,cb:0};U=1.15;c.save();ink(PAPER);R(0,0,ph?700:1000,ph?760:520,BG);
 line([[X(-51),Y(0)],[X(51),Y(0)]],1,CT,TW,DD);line([[X(0),Y(51)],[X(0),Y(-51)]],1,CT,TW,DD);ring(0,0,46,LN,OW);ring(0,0,22.5,LN,OW);ring(0,0,12.5,LN,OW);ring(0,0,35,CT,TW,DD);
 const st=.13,a0=.03,at=i=>Math.PI/2-i*Math.PI/3;let n=1,live=null;
 for(let i=0;i<6;i++){const u=i?ease(p,a0+(i-1)*st,a0+i*st):1;if(i&&u<=0)break;if(i&&u<1)live=[i,u];if(u>=1)n=i+1;const a=i?mix(at(i-1),at(i),u):at(0),x=35*Math.cos(a),y=35*Math.sin(a);c.beginPath();c.arc(X(x),Y(y),7*g.s,0,7);c.fillStyle=BG;c.fill();ring(x,y,7,LN,OW);ring(x,y,4,LN,OW)}
 if(live){const[i,u]=live,a=-at(i-1),b=a+Math.PI/3*u;c.strokeStyle=CT;c.lineWidth=3;c.beginPath();c.arc(X(0),Y(0),27.4*g.s,a,b);c.stroke();for(const q of[a,b]){c.beginPath();c.moveTo(X(0)+23.6*g.s*Math.cos(q),Y(0)+23.6*g.s*Math.sin(q));c.lineTo(X(0)+27.4*g.s*Math.cos(q),Y(0)+27.4*g.s*Math.sin(q));c.stroke()}}
 // 치수
 dimH(Y(-46)+(ph?52:44),Y(0),X(-46),X(46),'Ø92',ease(p,.72,.86));
 const l=ease(p,.8,.93);if(l>0){const a=at(1),hx=X(35*Math.cos(a)+7*Math.cos(.9)),hy=Y(35*Math.sin(a)+7*Math.sin(.9)),ex=hx+(ph?46:52),ey=hy-(ph?84:62);line([[hx,hy],[ex,ey],[ex+(ph?100:92),ey]],l,DM,1.5);arrow(mix(hx,ex,.4),mix(hy,ey,.4),hx,hy,DM);A(ease(l,.5,1),()=>T('6-Ø8',ex+(ph?50:46),ey-g.fs*.72,g.fs,DM,600,'center'))}
 if(ph){line([[34,646],[666,646]],1,'#c9c4ba',2);T('구멍 간격',34,702,32,TS,600);T('60°',182,700,62,LN,600,'left',-2);T('구멍',420,702,32,TS,600);T(n+'개',666,700,62,n===6?CT:LN,600,'right',-2)}
 else{T('구멍 간격',610,130,29,TS,600);T('60°',606,206,104,LN,600,'left',-4);line([[610,276],[950,276]],1,'#c9c4ba',2);T('구멍',610,326,29,TS,600);T(n+'개',606,402,104,n===6?CT:LN,600,'left',-4)}
 ink(DARK);c.restore()}
return{draw,pin,scene,load,lin,ease}})();
