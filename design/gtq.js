// 모니터 속 디자인 작업. draw(ctx, 폰인지, p): 0→1 펜 도구, 1→2 색 보정, 2→3 포스터, 3→4 웹 페이지. 화면은 1590×900 기준.
const Gtq=(()=>{
const BASE=new URL('.',document.currentScript.src).href;
const lin=(p,a,b)=>Math.min(1,Math.max(0,(p-a)/(b-a))),ease=(p,a,b)=>{const t=lin(p,a,b);return t*t*(3-2*t)},out=(p,a,b)=>1-(1-lin(p,a,b))**3,mix=(a,b,t)=>a+(b-a)*t;
const P='Pretendard, "Apple SD Gothic Neo", sans-serif',NV='#1b1520',OR='#ff5a3c',PE='#ffd9b8',BL='#82d0ff',SEL='#8fd6ff',PATH='#0a7be0';
const IMG={};const load=()=>Promise.all(['photo','cut','blue'].map(k=>new Promise(r=>{const i=new Image;i.onload=i.onerror=()=>r();i.src=BASE+'g_'+k+(k==='photo'?'.jpg':'.webp');IMG[k]=i})));
let c;
const A=(a,f)=>{if(a>.003){c.save();c.globalAlpha*=Math.min(1,a);f();c.restore()}};
const T=(t,x,y,s,col,w=500,al='left',ls=0)=>{c.font=`${w} ${s}px ${P}`;c.letterSpacing=ls+'px';c.fillStyle=col;c.textAlign=al;c.textBaseline='middle';c.fillText(t,x,y+s*.045);c.letterSpacing='0px'};
const R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
const RR=(x,y,w,h,r,col)=>{c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
const B=(x,y,w,h,col,l=1.5)=>{c.strokeStyle=col;c.lineWidth=l;c.strokeRect(x,y,w,h)};
const clip=(x,y,w,h,f)=>{c.save();c.beginPath();c.rect(x,y,w,h);c.clip();f();c.restore()};
const at=(x,y,s,f)=>{c.save();c.translate(x,y);c.scale(s,s);f();c.restore()};
const grips=(x,y,w,h,s,col='#2f8fd0')=>{B(x,y,w,h,col,s*.22);for(const i of [0,.5,1])for(const j of [0,.5,1])if(i!==.5||j!==.5){R(x+w*i-s/2,y+h*j-s/2,s,s,'#fff');B(x+w*i-s/2,y+h*j-s/2,s,s,col,s*.2)}};
// 기타: 그림은 가로 1.0m × 세로 1.1m, 가운데 아래가 (0,0)에서 -.03m. 울림구멍은 y=.345
const HY=.345,guitar=(k,x,y,s)=>{const i=IMG[k];if(i&&i.width)c.drawImage(i,x-.5*s,y-(1.07-HY)*s,s,1.1*s)};
const HALF=[[[0,0],[-.122,0],[.122,0]],[[.195,.158],[.195,.07],[.195,.226]],[[.121,.312],[.121,.268],[.121,.348]],[[.146,.408],[.146,.374],[.146,.458]],[[0,.49],[.088,.49],[-.088,.49]]];
const PTS=[...HALF,...HALF.slice(1,-1).reverse().map(([q,a,b])=>[[-q[0],q[1]],[-b[0],b[1]],[-a[0],a[1]]])];
const bez=(a,b,d,e,t)=>{const u=1-t;return[0,1].map(i=>u*u*u*a[i]+3*u*u*t*b[i]+3*u*t*t*d[i]+t*t*t*e[i])};
// 도구 그림
const ICO={
 move:()=>{c.moveTo(-9,-12);c.lineTo(-9,9);c.lineTo(-3.5,4);c.lineTo(1,13);c.lineTo(4.5,11.3);c.lineTo(.4,2.8);c.lineTo(8,2);c.closePath()},
 sel:()=>{c.setLineDash([5,4]);c.rect(-11,-9,22,18)},
 crop:()=>{c.moveTo(-6,-13);c.lineTo(-6,7);c.lineTo(13,7);c.moveTo(-13,-6);c.lineTo(7,-6);c.lineTo(7,13)},
 brush:()=>{c.moveTo(12,-12);c.lineTo(-1,3);c.moveTo(-1,3);c.bezierCurveTo(-7,2,-6,10,-12,11);c.bezierCurveTo(-5,14,3,11,2,5)},
 hue:()=>{c.arc(0,0,11,0,7);c.moveTo(0,-11);c.lineTo(0,11);for(const y of [-6,0,6]){c.moveTo(0,y);c.lineTo(Math.sqrt(121-y*y),y)}},
 pen:()=>nib(1),
 text:()=>{c.moveTo(-10,-7);c.lineTo(-10,-11);c.lineTo(10,-11);c.lineTo(10,-7);c.moveTo(0,-11);c.lineTo(0,11);c.moveTo(-5,11);c.lineTo(5,11)},
 shape:()=>{c.roundRect(-11,-8,22,16,3)},
 zoom:()=>{c.arc(-2,-2,8.5,0,7);c.moveTo(4.2,4.2);c.lineTo(12,12)}};
let SC=1;const nib=()=>{c.moveTo(-11,11);c.lineTo(-7,-3);c.lineTo(3,-9);c.lineTo(9,-3);c.lineTo(3,7);c.closePath();c.moveTo(-11,11);c.lineTo(-1,1);c.moveTo(5,-11);c.lineTo(11,-5)};
const icon=(k,x,y,s,col,l=2.1)=>at(x,y,s,()=>{c.strokeStyle=col;c.lineWidth=l;c.lineJoin='round';c.lineCap='round';c.beginPath();ICO[k]();c.stroke()});
const TOOLS=['move','sel','crop','hue','brush','pen','text','shape','zoom'];
const G=ph=>ph?{h:92,tl:104,pn:0,is:1.75,step:112,n:['move','hue','pen','text','shape','crop','zoom']}:{h:60,tl:64,pn:318,is:1,step:58,n:TOOLS};
function frame(ph,file,tool,right){const g=G(ph);R(0,0,1590,900,'#0e1217');R(0,g.h,g.tl,900-g.h,'#151a21');R(g.tl-1.5,g.h,1.5,900-g.h,'#252e39');
 g.n.forEach((k,i)=>{const y=g.h+(ph?66:46)+i*g.step,on=k===tool;if(on)RR(g.tl/2-(ph?40:22),y-(ph?40:22),ph?80:44,ph?80:44,ph?10:6,'#2c3947');icon(k,g.tl/2,y,g.is,on?SEL:'#8a96a3')});
 R(0,0,1590,g.h,'#0a0d12');R(0,g.h-1.5,1590,1.5,'#252e39');T(file,ph?34:26,g.h/2,ph?36:23,'#e3eaf2',600);T(right,1590-(ph?34:26),g.h/2,ph?36:23,SEL,600,'right');
 if(g.pn){R(1590-g.pn,g.h,g.pn,900-g.h,'#151a21');R(1590-g.pn,g.h,1.5,900-g.h,'#252e39')}
 return{x:g.tl,y:g.h,w:1590-g.tl-g.pn,h:900-g.h,px:1590-g.pn}}
const checker=(x,y,w,h,s)=>{R(x,y,w,h,'#eceef0');c.fillStyle='#dde0e4';for(let j=0;j*s<h;j++)for(let i=j%2;i*s<w;i+=2)c.fillRect(x+i*s,y+j*s,s,s)};
// 오른쪽 레이어 목록
function layers(d,y,list,on,born=[],p=9){T('레이어',d.px+24,y+4,21,'#9aa5b1',600);let Y=y+30;list.forEach(([n,th],i)=>{const t=ease(p,(born[i]||-9),(born[i]||-9)+.05);A(t,()=>{if(i===on)R(d.px+1.5,Y,316,68,'#26313d');R(d.px+20,Y+7,72,54,'#0b0e13');clip(d.px+20,Y+7,72,54,()=>at(d.px+20,Y+7,1,th));B(d.px+20,Y+7,72,54,'#3a4653');T(n,d.px+110,Y+34,21,i===on?'#fff':'#c3ccd6',i===on?600:500);R(d.px+20,Y+68.5,278,1,'#252e39')});Y+=70*t})}
const tG=k=>()=>{checker(0,0,72,54,9);guitar(k,36,20,92)};
// ---------- 1 펜 도구: 기타 외곽선을 점으로 이어 오려 낸다
const VIEW=(d,ph,k=0)=>{const s=ph?mix(1540,1340,k):1580;return{x:d.x+d.w/2,y:d.y+(d.h-(ph?104*k:0))/2-.1*s,s}};
function pen(ph,q){
 const d=frame(ph,'문제1_펜도구.psd','pen','펜 도구'),v=VIEW(d,ph),X=p=>[v.x+p[0]*v.s,v.y-(p[1]-HY)*v.s],cutK=ease(q,.84,.98);
 clip(d.x,d.y,d.w,d.h,()=>{guitar('photo',v.x,v.y,v.s);
  if(cutK>0){c.save();c.beginPath();c.arc(v.x,v.y+.1*v.s,mix(60,900,cutK),0,7);c.clip();checker(d.x,d.y,d.w,d.h,ph?34:26);c.save();c.shadowColor=`rgba(20,24,30,${.28*cutK})`;c.shadowBlur=30*SC;c.shadowOffsetX=c.shadowOffsetY=16*SC;guitar('cut',v.x,v.y,v.s);c.restore();c.restore()}
  const t=lin(q,.08,.78)*8,k=ph?1.5:1,n=Math.floor(t);
  A(1-cutK,()=>{const a=new Path2D;a.moveTo(...X(PTS[0][0]));let tip=X(PTS[0][0]);
   for(let i=0;i<8&&i<t;i++){const p=PTS[i],r=PTS[(i+1)%8],u=Math.min(1,t-i),m=30;for(let j=1;j<=m*u+.001;j++){tip=X(bez(p[0],p[2],r[1],r[0],j/m));a.lineTo(...tip)}if(u<1){tip=X(bez(p[0],p[2],r[1],r[0],u));a.lineTo(...tip)}}
   c.lineJoin='round';c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=9*k;c.stroke(a);c.strokeStyle=PATH;c.lineWidth=4.4*k;c.stroke(a);
   for(let i=0;i<=Math.min(7,n);i++){const p=PTS[i],o=X(p[0]);if(i>=n-1||q>.78){const h1=X(p[1]),h2=X(p[2]);c.strokeStyle='#fff';c.lineWidth=5*k;c.beginPath();c.moveTo(...h1);c.lineTo(...h2);c.stroke();c.strokeStyle=PATH;c.lineWidth=2.4*k;c.stroke();for(const h of [h1,h2]){c.beginPath();c.arc(...h,7.5*k,0,7);c.fillStyle=PATH;c.fill();c.strokeStyle='#fff';c.lineWidth=2*k;c.stroke()}}
    const s=17*k;R(o[0]-s/2,o[1]-s/2,s,s,i===n?PATH:'#fff');B(o[0]-s/2,o[1]-s/2,s,s,i===n?'#fff':PATH,3*k)}
   if(q>.05&&q<.8)at(tip[0],tip[1],1.75*k,()=>{c.translate(12,-12);c.beginPath();nib();c.lineJoin='round';c.strokeStyle='#fff';c.lineWidth=6;c.stroke();c.fillStyle='#fff';c.fill();c.strokeStyle=NV;c.lineWidth=2;c.stroke()})})});
 if(!ph){T('패스',d.px+24,d.y+36,21,'#9aa5b1',600);const x=d.px+20,y=d.y+62;R(x,y,278,330,'#0b0e13');clip(x,y,278,330,()=>{const S=600,a=new Path2D,Q=p=>[x+139+p[0]*S,y+312-p[1]*S];a.moveTo(...Q(PTS[0][0]));PTS.forEach((p,i)=>{const r=PTS[(i+1)%8];a.bezierCurveTo(...Q(p[2]),...Q(r[1]),...Q(r[0]))});c.fillStyle='#eef1f4';A(.14+.86*cutK,()=>c.fill(a));c.strokeStyle='#5b6875';c.lineWidth=2;c.stroke(a)});B(x,y,278,330,'#3a4653');T('기타 외곽선',x,y+360,21,'#e3eaf2',600);
  layers(d,d.y+500,[['기타 사진',()=>{guitar('photo',36,20,92)}]],0)}
 return d}
// ---------- 2 색 보정: 경계선이 지나간 쪽부터 색이 바뀐다
function tone(ph,q){
 const d=frame(ph,'문제2_사진편집.psd','hue','색조 / 채도'),v=VIEW(d,ph,ease(q,0,.1)),st=ease(q,.05,.17),t=ease(q,.16,.8),w=.44*v.s,x0=v.x-w/2,xs=x0+w*t;
 clip(d.x,d.y,d.w,d.h,()=>{checker(d.x,d.y,d.w,d.h,ph?34:26);c.save();c.shadowColor='rgba(20,24,30,.28)';c.shadowBlur=30*SC;c.shadowOffsetX=c.shadowOffsetY=16*SC;guitar('cut',v.x,v.y,v.s);c.restore();
  if(t>0)clip(d.x,d.y,xs-d.x,d.h,()=>guitar('blue',v.x,v.y,v.s));
  A(ease(q,.08,.14)*(1-ease(q,.84,.9)),()=>{const l=ph?7:5,r=ph?38:27,y=d.y+d.h*.735;R(xs-l/2-2,d.y,l+4,d.h,'rgba(27,21,32,.35)');R(xs-l/2,d.y,l,d.h,'#fff');c.beginPath();c.arc(xs,y,r,0,7);c.fillStyle='#fff';c.fill();c.strokeStyle='rgba(27,21,32,.35)';c.lineWidth=2;c.stroke();c.strokeStyle=NV;c.lineWidth=ph?5:3.6;c.lineCap=c.lineJoin='round';for(const s of [-1,1]){c.beginPath();c.moveTo(xs+s*r*.28,y-r*.3);c.lineTo(xs+s*r*.58,y);c.lineTo(xs+s*r*.28,y+r*.3);c.stroke()}}) });
 const sl=[['색조',Math.round(168*st),.5+.467*st],['채도',Math.round(38*st),.5+.19*st],['명도',Math.round(-8*st),.5-.04*st]];
 if(!ph){const x=d.px+24,w=270;T('색조 / 채도',x,d.y+36,21,'#9aa5b1',600);sl.forEach(([n,val,u],i)=>{const y=d.y+88+i*88;T(n,x,y,22,'#e3eaf2',600);T((val>0?'+':val<0?'−':'')+Math.abs(val),x+w,y,22,SEL,600,'right');
   if(i===0)for(let k=0;k<54;k++)R(x+k*5,y+28,5.4,8,`hsl(${(k/54*360+180)%360} 78% 62%)`);else{R(x,y+30,w,4,'#3a4653');R(x+w*Math.min(.5,u),y+30,w*Math.abs(u-.5),4,SEL)}
   c.beginPath();c.arc(x+w*u,y+32,10,0,7);c.fillStyle='#fff';c.fill();c.strokeStyle='#0b0e13';c.lineWidth=3;c.stroke()});
  layers(d,d.y+400,[['색조 / 채도',()=>{R(0,0,72,54,'#e3eaf2');icon('hue',36,27,1.35,NV,2)}],['기타',tG('cut')],['투명 배경',()=>checker(0,0,72,54,9)]],0)}
 else{const y=d.y+d.h-104*ease(q,.01,.08)*(1-ease(q,.86,.93));R(d.x,y,d.w,104,'rgba(14,18,23,.94)');const x=d.x+190,w=1000,u=sl[0][2];T('색조',d.x+50,y+52,44,'#fff',600);for(let k=0;k<100;k++)R(x+k*10,y+45,10.6,14,`hsl(${(k*3.6+180)%360} 78% 62%)`);c.beginPath();c.arc(x+w*u,y+52,23,0,7);c.fillStyle='#fff';c.fill();c.strokeStyle='#0b0e13';c.lineWidth=5;c.stroke();T('+'+sl[0][1],d.x+d.w-46,y+52,44,SEL,600,'right')}
 return d}
// ---------- 3·4 포스터가 완성되고, 그 포스터가 옆으로 넓어져 웹 페이지가 된다
const rings=(x,y,r)=>{if(r<1)return;c.save();c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=PE;c.fill();c.strokeStyle=NV;c.lineWidth=r*.037;for(let i=0;i<9;i++){c.beginPath();c.arc(x,y,r*(.965-i*.082),0,7);c.stroke()}c.restore()};
const LP=[[1117,5],[1161,9],[1205,13],[1249,18],[1293,22],[1337,26]],LW=[[612,4],[637,6],[663,9],[690,13],[718,17],[748,24]];
const palette=(d,y)=>{[OR,'#ff8a6d',PE,BL,NV,'#ffffff'].forEach((k,i)=>{RR(d.px+24+i*46,y,38,38,4,k);if(k===NV)B(d.px+24+i*46,y,38,38,'#3a4653')})};
const NAMES=[['여름 음악회',()=>T('T',36,28,40,'#e3eaf2',700,'center')],['기타',tG('blue')],['음반 무늬',()=>rings(36,27,23)],['가로줄',()=>LP.forEach((l,i)=>R(0,5+i*8.4,72,1.4+i*.9,PE))],['배경',()=>R(0,0,72,54,OR)]];
const WEBL=[['버튼',()=>RR(8,17,56,20,10,PE)],['메뉴',()=>[0,1,2].forEach(i=>R(10,14+i*11,52,4,'#e3eaf2'))],...NAMES.slice(0,3)];
const area=ph=>{const g=G(ph);return{x:g.tl,y:g.h,w:1590-g.tl-g.pn,h:900-g.h}};
const L4=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
// 한 화면을 이루는 값: 자리, 음반 무늬, 기타, 줄, 아래 띠
const pPos=ph=>{const d=area(ph),s=(d.h-(ph?28:44))/1700;return{s,x:d.x+(d.w-1200*s)/2,y:d.y+(ph?14:22)}};
const wPos=ph=>{const d=area(ph),s=(d.w-(ph?40:56))/1600;return{s,x:d.x+(ph?20:28),y:d.y+(d.h-900*s)/2}};
const PB=({s,x,y})=>({r:[x,y,1200*s,1700*s],o:[x+600*s,y+768*s,472*s],g:[x+600*s,y+768*s,1080*s],l:LP.map(([a,h])=>[y+a*s,h*s]),b:y+1381*s});
const WB=({s,x,y})=>({r:[x,y,1600*s,900*s],o:[x+1200*s,y+480*s,500*s],g:[x+1200*s,y+480*s,1400*s],l:LW.map(([a,h])=>[y+a*s,h*s]),b:y+770*s});
const geo=(ph,p)=>{const k=ease(p,1.96,2.16),m=ease(p,2.97,3.22),d=area(ph),a=PB(pPos(ph)),w=WB(wPos(ph)),v=VIEW(d,ph,1);
 return{k,m,a,w,r:m?L4(a.r,w.r,m):L4([d.x,d.y,d.w,d.h],a.r,k),o:L4(a.o,w.o,m),g:m?L4(a.g,w.g,m):L4([v.x,v.y,v.s],a.g,k),l:a.l.map((q,i)=>L4(q,w.l[i],m)),b:mix(a.b,w.b,m)}};
function board(ph,p){const g=geo(ph,p),{k,m}=g,[X,Y,W,H]=g.r,out3=(a,b)=>out(p,2+a,2+b);
 c.save();c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=36*SC;R(X,Y,W,H,OR);c.restore();
 clip(X,Y,W,H,()=>{if(k<1){checker(X,Y,W,H,ph?34:26);A(ease(p,1.97,2.1),()=>R(X,Y,W,H,OR))}
  // 소리가 퍼지듯 울림구멍에서 무늬가 커진다
  rings(g.o[0],g.o[1],g.o[2]*out3(.18,.42));
  g.l.forEach(([y,h],i)=>R(X,y,W*out3(.34+i*.022,.5+i*.022),h,NV));const e=out3(.46,.6);R(X,mix(Y+H,g.b,e),W,H,NV);
  c.save();c.shadowColor=`rgba(27,21,32,${mix(.28,.42,k)})`;c.shadowBlur=30*SC;c.shadowOffsetX=c.shadowOffsetY=mix(16,13,k)*SC;guitar('blue',...g.g);c.restore();
  const s=pPos(ph).s,t='여름 음악회',n=Math.floor(lin(p,2.62,2.76)*t.length+.001),f=1-ease(p,2.97,3.05);if(n&&f>0)A(f,()=>{const y=g.b-1381*s;T(t.slice(0,n),X+70*s,y+1513*s,168*s,PE,800,'left',-8*s);A(ease(p,2.78,2.84),()=>T('8월 14일 토요일 저녁 7시',X+78*s,y+1634*s,50*s,'#ff8a6d',600))});
  if(p>3.1)at(X,Y,W/1600,()=>webText(p-3))})}
function webText(q){
 const up=(a,b,h,f)=>{const t=out(q,a,b);if(t>0)f((1-t)*h)};
 clip(0,196,720,150,()=>up(.22,.38,150,o=>T('여름 음악회',78,268+o,128,NV,800,'left',-7)));
 ['현악 사중주에서 재즈까지,','광장에서 열리는 두 시간'].forEach((t,i)=>clip(0,352+i*46,720,48,()=>up(.3+i*.04,.44+i*.04,48,o=>T(t,84,376+i*46+o,33,NV,600,'left',-.6))));
 up(.4,.52,92,o=>{c.save();c.translate(0,-o);R(0,0,1600,92,NV);T('여름 음악회',80,46,31,PE,800,'left',-1);['공연 소개','출연진','좌석 안내','오시는 길'].forEach((t,i)=>A(ease(q,.5+i*.04,.56+i*.04),()=>T(t,560+i*170,46,27,i?'#e9dfd6':'#fff',600,'center')));R(506,82,108*ease(q,.52,.6),6,OR);c.restore()});
 A(ease(q,.68,.72),()=>{RR(1356,18,164,56,28,PE);T('예매하기',1438,46,26,NV,700,'center')});
 const z=out(q,.62,.7);if(z>0){RR(84,500,mix(76,236,z),76,38,NV);A(ease(q,.68,.72),()=>T('좌석 보기',202,538,30,PE,700,'center'))}
 [['일시','8월 14일 토요일 저녁 7시',80],['장소','시민회관 야외무대',530]].forEach(([a,b,x],i)=>A(ease(q,.76+i*.04,.82+i*.04),()=>{T(a,x,835,27,'#ff8a6d',700);T(b,x+72,835,29,'#fff',600)}))}
function make(ph,p){
 const w=p>=3.1,tool=p<2.18?'move':p<2.6?'shape':p<2.97?'text':'shape',nm=p<2.18?'이미지 합성':p<2.6?'도형 도구':p<2.97?'문자 도구':'도형 도구';
 const d=frame(ph,w?'문제4_웹페이지.psd':'문제3_포스터.psd',tool,nm);clip(d.x,d.y,d.w,d.h,()=>{board(ph,p);const P1=pPos(ph),W1=wPos(ph);
 A(ease(p,2.6,2.63)*(1-ease(p,2.93,2.97)),()=>grips(P1.x+44*P1.s,P1.y+1412*P1.s,810*P1.s,262*P1.s,ph?17:12,SEL));
 A(ease(p,3.6,3.63)*(1-ease(p,3.93,3.97)),()=>grips(W1.x+76*W1.s,W1.y+492*W1.s,252*W1.s,92*W1.s,ph?19:13,PATH))});
 if(!ph){T('색상',d.px+24,d.y+36,21,'#9aa5b1',600);palette(d,d.y+58);w?layers(d,d.y+150,WEBL,p<3.2?4:p<3.4?2:p<3.6?1:0,[3.6,3.4,3.2,0,0],p):layers(d,d.y+150,NAMES,p<2.18?1:p<2.34?2:p<2.6?3:0,[2.62,0,2.18,2.34,0],p)}
}
function draw(ctx,ph,p){c=ctx;SC=c.getTransform().a;c.save();c.beginPath();c.rect(0,0,1590,900);c.clip();p<1?pen(ph,p):p<1.96?tone(ph,p-1):make(ph,p);c.restore()}
// 설명 줄이 가리키는 점: 지금 만드는 결과물의 가장자리, 지나가면 모니터 가장자리
const pin=(i,p)=>{const g=geo(false,p),on=i===0?64:i===1?884:i===2?g.r[0]:g.r[0]+g.r[2],k=i<3?ease(p,i+.97,i+1.08):0;return[mix(on,i%2?1590:0,k)]};
// ---------- 아래 안내에 쓰는 완성 모습 (960×600)
function flatGuitar(x,y,s,body,line){const Q=p=>[x+p[0]*s,y-(p[1]-HY)*s],a=new Path2D;a.moveTo(...Q(PTS[0][0]));PTS.forEach((p,i)=>{const n=PTS[(i+1)%8];a.bezierCurveTo(...Q(p[2]),...Q(n[1]),...Q(n[0]))});c.fillStyle=body;c.fill(a);
 const [nx,ny]=Q([0,.86]);R(nx-.026*s,ny,.052*s,.47*s,line);c.fillStyle=line;c.beginPath();c.roundRect(nx-.046*s,ny-.16*s,.092*s,.17*s,.014*s);c.fill();c.beginPath();c.arc(x,y,.058*s,0,7);c.fill();c.beginPath();c.roundRect(x-.078*s,y+.125*s,.156*s,.028*s,.012*s);c.fill();
 return a}
const mark=(x,y,r)=>{rings(x,y,r);flatGuitar(x,y,r*1.55,BL,NV)};
const still=(ctx,k)=>{c=ctx;SC=c.getTransform().a;c.save();R(0,0,960,600,'#e9e6e0');
 if(k===0){const ph=0,a=pPos(ph),w=wPos(ph),f=(p,q,x,y,W,H,s)=>clip(x,y,W,H,()=>at(x,y,s,()=>{c.translate(-q.x,-q.y);SC*=s;board(ph,p);SC/=s}));
  f(2.96,a,40,40,367,520,367/(1200*a.s));f(3.99,w,431,40,489,275,489/(1600*w.s));clip(431,339,489,221,()=>{guitar('photo',431+244,339+92,860)})}
 else{R(40,40,520,520,OR);mark(300,322,196);const S=196*1.55;
  c.strokeStyle='#fff';c.lineWidth=2;const Q=p=>[300+p[0]*S,322-(p[1]-HY)*S];PTS.forEach((p,i)=>{if(i%2===0||1){const o=Q(p[0]);R(o[0]-6,o[1]-6,12,12,'#fff');B(o[0]-6,o[1]-6,12,12,PATH,2.4)}});
  R(584,40,336,204,NV);mark(674,146,58);T('여름 음악회',752,128,29,PE,800,'left',-1.2);T('시민회관 야외무대',753,164,16,'#ff8a6d',600);
  R(584,268,336,292,'#f7eee2');const bx=662,by=338;c.strokeStyle=NV;c.lineWidth=7;c.beginPath();c.arc(bx+90,by+2,34,Math.PI,0);c.stroke();R(bx,by,180,196,OR);[0,1,2,3,4].forEach(i=>R(bx,by+128+i*13,180,3+i*1.8,NV));clip(bx,by,180,196,()=>mark(bx+90,by+68,50))}
 c.restore()};
return{draw,pin,still,load,lin,ease}})();
