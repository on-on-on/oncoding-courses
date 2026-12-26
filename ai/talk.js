// 모니터 속 AI. draw(ctx, 폰인지, p): 0→1 질문, 1→2 문서, 2→3 표, 3→4 그림. 화면은 1590×900.
const Talk=(()=>{
const BASE=new URL('.',document.currentScript.src).href;
const lin=(p,a,b)=>Math.min(1,Math.max(0,(p-a)/(b-a))),ease=(p,a,b)=>{const t=lin(p,a,b);return t*t*(3-2*t)},out=(p,a,b)=>1-(1-lin(p,a,b))**3,mix=(a,b,t)=>a+(b-a)*t;
const F='Pretendard, "Apple SD Gothic Neo", sans-serif',BG='#07090d',BAR='#141a22',ED='#2b3541',W='#f3f6fa',MU='#93a0ad',OR='#ff5a3c',SK='#8fd6ff',PA='#f4f2ee',IN='#14171c',GR='#5c6670',PL='#d5d2cc';
let c,day,dusk;const img=s=>new Promise((k,x)=>{const i=new Image;i.onload=()=>k(i);i.onerror=x;i.src=BASE+s});
// 점으로 흩어질 때 쓸 색
const GR_=[[10,159,90],[15,106,60]];let CD=[],CK=[];const sample=(i,[,NX,NY])=>{const v=document.createElement('canvas');v.width=NX;v.height=NY;const g=v.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0,NX,NY);return g.getImageData(0,0,NX,NY).data};
const load=async()=>{[day,dusk]=await Promise.all([img('day.jpg'),img('dusk.jpg')]);CD=GR_.map(g=>sample(day,g));CK=GR_.map(g=>sample(dusk,g))};
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const A=(a,f)=>{if(a>.003){c.save();c.globalAlpha*=Math.min(1,a);f();c.restore()}};
const font=(s,w)=>c.font=`${w} ${s}px ${F}`;
const T=(t,x,y,s,col,w=500,al='left',ls=0)=>{font(s,w);c.letterSpacing=ls+'px';c.fillStyle=col;c.textAlign=al;c.textBaseline='middle';c.fillText(t,x,y+s*.045);c.letterSpacing='0px'};
const wd=(t,s,w=500,ls=0)=>{font(s,w);c.letterSpacing=ls+'px';const v=c.measureText(t).width;c.letterSpacing='0px';return v};
const box=(x,y,w,h,r,col,ed)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=col;c.fill();if(ed){c.strokeStyle=ed;c.lineWidth=1.5;c.stroke()}};
const typed=(t,k)=>[...t].slice(0,Math.round([...t].length*k)).join('');
const send=(x,y,r,on)=>{c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=on?OR:'#2a333e';c.fill();c.strokeStyle=on?'#fff':MU;c.lineWidth=r*.16;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(x,y+r*.42);c.lineTo(x,y-r*.42);c.moveTo(x-r*.36,y-r*.06);c.lineTo(x,y-r*.42);c.lineTo(x+r*.36,y-r*.06);c.stroke()};
// ---------- 아래 입력 줄: 할 일은 언제나 여기에 쓴 한 줄에서 시작한다
const B=ph=>ph?{x:28,y:764,w:1534,h:112,r:56,s:46}:{x:210,y:792,w:1170,h:76,r:38,s:29};
function bar(ph,t,k,sent,b=B(ph)){box(b.x,b.y,b.w,b.h,b.r,BAR,ED);const y=b.y+b.h/2,x=b.x+b.r*.86,q=typed(t,k);T(q,x,y,b.s,W,500,'left',-.3);if(!sent){const w=q?wd(q,b.s,500,-.3):0;c.fillStyle=OR;c.fillRect(x+w+6,y-b.s*.52,b.s*.34,b.s*1.04)}send(b.x+b.w-b.h/2,y,b.h*.33,k>=1)}
const FULL='부모님과 2박 3일, 많이 걷지 않는 제주 여행 계획을 짜 줘';
// ---------- 1 질문: 짧은 질문에 조건이 하나씩 붙는다
const ASK=[[['부모님과','누구와',.34,.44],['2박 3일,','기간',.5,.6]],[['많이 걷지 않는','조건',.66,.8]],[['제주 여행 계획을 짜 줘','',-.05,.24]]];
function ask(ph,p){
 const s=ph?112:94,x0=ph?92:200,g=ph?216:192,m=ease(p,1.0,1.16),b=B(ph),w0=ph?{x:28,y:44,w:1534,h:812,r:44}:{x:110,y:96,w:1370,h:708,r:34};
 const q={x:mix(w0.x,b.x,m),y:mix(w0.y,b.y,m),w:mix(w0.w,b.w,m),h:mix(w0.h,b.h,m),r:mix(w0.r,b.r,m)};
 if(m<1)box(q.x,q.y,q.w,q.h,q.r,'#0f141b',ED);
 const a1=ease(p,.3,.4),a2=ease(p,.62,.72),yb=mix(450,ph?682:644,a1*.5+a2*.5),y2=yb-g,y1=mix(yb-g,yb-2*g,a2);
 if(p>1.03)A(ease(p,1.04,1.12),()=>{T(FULL,q.x+b.r*.86,q.y+q.h/2,b.s,W,500,'left',-.3)});
 A(1-lin(p,1.0,1.08),()=>{let cx=0,cy=yb;c.beginPath();c.roundRect(q.x,q.y,q.w,q.h,q.r);c.clip();c.translate(0,(q.y+q.h/2-w0.y-w0.h/2));
  [[0,y1],[1,y2],[2,yb]].forEach(([i,y])=>{let x=x0;for(const[t,tag,a,z] of ASK[i]){const k=lin(p,a,z);if(k<=0)continue;const d=typed(t,k);T(d,x,y,s,tag?W:W,600,'left',-s*.028);const w=wd(d,s,600,-s*.028),fw=wd(t.replace(',',''),s,600,-s*.028);
    if(tag){const u=ease(p,z-.03,z+.06),yy=y+s*.64;c.fillStyle=OR;c.fillRect(x,yy,fw*u,ph?6:4);A(u,()=>T(tag,x,y-s*.84,ph?42:26,OR,600))}
    if(p<z+.04||i==2&&p<.32){cx=x+w+8;cy=y}x+=wd(t+' ',s,600,-s*.028)}});
  if(cx){c.fillStyle=OR;c.fillRect(cx,cy-s*.5,s*.3,s)}
  });
 const h=(ph?[92,88,50]:[70,68,36]).map((v,i)=>mix(v,[b.h/2,b.h/2,b.h*.33][i],m));send(q.x+q.w-h[0],q.y+q.h-h[1],h[2],p>.84);
}
// ---------- 2 문서
const DOC=[['첫째 날','서쪽 바다',['협재해수욕장 산책','한림공원 관람']],['둘째 날','동쪽 바다',['광치기해변에서 성산일출봉 보기','해녀박물관 관람']],['셋째 날','시내',['동문시장에서 점심과 선물','공항으로 이동']]];
function doc(ph,p){
 const up=ease(p,1.1,1.3),lv=ease(p,1.99,2.15),x=ph?28:210,w=ph?1534:1170,h=ph?704:736,y=mix(900,ph?36:28,up)-lv*800;
 A(lin(p,1.1,1.16),()=>{c.save();c.beginPath();c.rect(0,0,1590,B(ph).y-(ph?20:22));c.clip();box(x,y,w,h,ph?14:8,PA);
  const pd=ph?56:76,s=ph?66:58;T(typed('부모님과 떠나는 제주 2박 3일',lin(p,1.24,1.36)),x+pd,y+(ph?86:92),s,IN,700,'left',-s*.028);
  if(!ph)A(ease(p,1.34,1.4),()=>T('하루 두 곳만 들르고, 이동은 차로 합니다.',x+pd,y+160,30,GR,500));
  const y0=ph?164:214,rh=ph?178:162;
  DOC.forEach(([d,z,L],i)=>{const a=1.38+i*.17,yy=y+y0+i*rh,k=out(p,a,a+.1);if(k<=0)return;c.fillStyle=i?PL:IN;c.fillRect(x+pd,yy,(w-pd*2)*k,i?1.5:3);
   A(k,()=>{T(d,x+pd,yy+(ph?56:50),ph?50:38,'#d8452c',700,'left',-.6);T(z,x+pd,yy+(ph?120:102),ph?41:28,GR,500)});
   L.forEach((t,j)=>{const kk=lin(p,a+.05+j*.05,a+.12+j*.05);T(typed(t,kk),x+pd+(ph?300:290),yy+(ph?56:50)+j*(ph?64:52),ph?47:36,IN,j?500:500,'left',-.5)})});
  c.restore()});
}
// ---------- 3 자료 정리: 메모 속 낱말이 표의 칸으로 옮겨 간다
const MEM=[['항공권','4명 왕복','520,000',['항공권 ','4명 왕복',' ','52만 원',' 결제함']],['숙소','2박','360,000',['숙소 ','2박',' 예약했고 ','36만 원']],['렌터카','3일','150,000',['','렌터카',' ','3일',' ','15만 원',' 입금']],['식비','하루 12만 원','360,000',['식비','는 ','하루 12만 원','쯤 잡기']]];
const NOTE=[[0,1,['항공권',' ','4명 왕복',' ','52만 원',' 결제함'],[0,2,4]],[0,2,['숙소',' ','2박',' 예약했고 ','36만 원'],[0,2,4]],[0,3,['렌터카',' ','3일',' ','15만 원',' 입금'],[0,2,4]],[0,4,['식비','는 ','하루 12만 원','쯤 잡기'],[0,2]]];
function table(ph,p){
 const a=ease(p,2.11,2.22),lv=ease(p,3.0,3.1),mx=ph?44:70,ms=ph?42:32,mw=ph?610:470,tx=ph?706:650,tw=ph?840:870,y0=ph?150:150,rh=ph?112:112,ts=ph?46:36;
 A(a*(1-lv),()=>{
  T('메모',mx,ph?70:78,ph?40:30,MU,600);T('여행 예산',tx,ph?70:78,ph?48:38,W,700,'left',-.6);
  A(ease(p,2.2,2.28),()=>{c.fillStyle=W;c.fillRect(tx,ph?118:122,tw,ph?4:3)});
  NOTE.forEach(([,,ws,ix],i)=>{const n=y0+i*rh+rh/2-(ph?6:4),ny=n+(rnd(i+3)-.5)*(ph?22:26),nx=mx+(ph?0:rnd(i+9)*30),t0=2.3+i*.1;let x=nx;
   const cols=[tx,ph?tx+tw:tx+210,tx+tw];
   // 오른쪽 낱말부터 떠나 길이 겹치지 않는다. 떠난 자리는 도착한 뒤 흐리게 남긴다
   ws.forEach((t,j)=>{const w=wd(t,ms,500,-.4),q=ix.indexOf(j),fly=q>=0&&!(ph&&q==1),ts0=t0+(2-q)*.03,k=fly?lin(p,ts0,ts0+.13):0;
    A(fly?(k<=0?1:.5*ease(p,ts0+.13,ts0+.19)):1-.5*ease(p,t0-.05,t0),()=>T(t,x,ny,ms,'#c3ccd6',500,'left',-.4));
    if(k>0){const R=MEM[i],v=q==2?R[2]:R[q==1?1:0],al=q==2?'right':'left',ex=cols[q],ww=wd(v,ts,q==1?500:600,-.4),sx=al=='right'?x+ww:x;
     const up=lin(k,0,.16)*lin(1-k,0,.16),mv=ease(k,.1,.92);T(k<.35?t:v,mix(sx,ex,mv),mix(ny,n,mv)-up*rh*.4,mix(ms,ts,k),k<1?SK:q==1?'#c3ccd6':W,q==1?500:600,al,-.4)}x+=w});
   if(i==3){const k=ease(p,t0+.02,t0+.12);if(k>0)A(k,()=>T(MEM[3][2],cols[2],n,ts,k<1?SK:W,600,'right',-.4))}
   A(ease(p,Math.min(t0+.27,2.78),Math.min(t0+.35,2.86)),()=>{c.fillStyle='#2b3541';c.fillRect(tx,y0+(i+1)*rh-(ph?6:4),tw,1.5)})});
  A(ease(p,2.34,2.42),()=>{const yy=y0+4*rh+(ph?52:62),n=(Math.round([520,360,150,360].reduce((s,v,i)=>s+v*ease(p,2.415+i*.1,2.465+i*.1),0)/10)*10000).toLocaleString('ko-KR');T('합계',tx,yy,ph?48:36,W,700,'left',-.6);T(n+'원',tx+tw,yy,ph?72:58,OR,700,'right',-1.4)})
 });
}
// ---------- 4 그림: 점이 모여 바다가 되고, 한 줄을 더 쓰면 노을이 된다
const JT=Array.from({length:159*90},(_,i)=>rnd(i));
function grow(pic,col,k,far,under,ph){ // k: 0→1, 왼쪽 위부터 점이 자라 그림이 된다
 if(k<=0||!pic)return;if(k>=1){c.drawImage(pic,0,0,1590,900);return}
 const[CS,NX,NY]=GR_[+ph],sx=pic.width/1590,sy=pic.height/900,band=.36,h=k*(1+band*1.25)-band*.25;
 for(let j=0;j<NY;j++){const v=j/NY*.22,full=Math.min(NX,Math.floor((h-v-band*1.25)/.78*NX)),end=Math.min(NX,Math.ceil((h-v+band*.25)/.78*NX));
  if(full>0)c.drawImage(pic,0,j*CS*sy,full*CS*sx,CS*sy,0,j*CS,full*CS+.6,CS+.6);
  for(let i=Math.max(0,full);i<end;i++){const n=j*NX+i,u=(h-(i/NX)*.78-v)/band-(JT[n]-.5)*.5;if(u<=0)continue;
   if(u>=1){c.drawImage(pic,i*CS*sx,j*CS*sy,CS*sx,CS*sy,i*CS,j*CS,CS+.6,CS+.6);continue}
   const e=1-u,d=far*e*e,q=n*4,b=e*(under?.75:.3);c.fillStyle=`rgb(${mix(col[q],255,b)|0},${mix(col[q+1],under?138:190,b)|0},${mix(col[q+2],under?66:150,b)|0})`;const r=CS*(.16+.5*u*u);c.beginPath();c.arc((i+.5)*CS+d*(.5+JT[(n+77)%JT.length]),(j+.5)*CS+d*(JT[(n+531)%JT.length]-.62),r,0,7);c.fill()}}
}
function pic(ph,p){if(p<3.06)return;if(p<3.86)grow(day,CD[+ph],lin(p,3.06,3.38),150,0,ph);grow(dusk,CK[+ph],lin(p,3.6,3.86),46,1,ph)}
function draw(ctx,ph,p){
 c=ctx;c.fillStyle=BG;c.fillRect(0,0,1590,900);
 
 if(p>1.1&&p<2.15)doc(ph,p);
 if(p>2.1&&p<3.1)table(ph,p);
 pic(ph,p);if(p<1.16)ask(ph,p);
 if(p>=1.1){
  const[t,k,s]=p<2.02?[FULL,1,1]:p<3.0?['메모를 모아 예산표로 정리해 줘',lin(p,2.06,2.24),p>2.3]:p<3.48?['유채꽃 핀 바다를 엽서로 그려 줘',lin(p,3.0,3.08),p>3.1]:['노을 지는 시간으로 바꿔 줘',lin(p,3.5,3.58),p>3.6];
  if(p>=1.16)bar(ph,t,k,s)}
}
const pin=(i,p)=>[[p<1?150:0],[p>1&&p<2?1390:1590],[p>2.14&&p<3?606:0],[1590]][i];
// ---------- 질문 예시: 질문에 조건이 붙으면 안내문의 빈 자리가 채워진다 — 폰 700×740, PC 1000×520
const COND=[['토요일 오전 10시','언제',.06,.38,.12,.46],['시민공원 정문','어디서',.5,.82,.56,.92]];
function scene(g,ph,p){c=g;const D=ph?{w:700,h:690,q:[20,20,660,178,34],x:56,l1:76,l2:132,s:34,sd:[632,150,28],a:[20,216,660,454],ax:58,t:276,ts:46,b:[338,380],bs:29.5,dv:426,r:[492,592],rs:37,vx:196,bw:300}
  :{w:1000,h:520,q:[24,22,952,126,36],x:64,l1:64,l2:110,s:32,sd:[926,86,27],a:[24,166,952,332],ax:64,t:216,ts:42,b:[270,308],bs:28,dv:346,r:[392,450],rs:34,vx:190,bw:290};
 c.fillStyle='#0b0f14';c.fillRect(0,0,D.w,D.h);box(...D.q,'#18202a',ED);T('산책 모임 안내문을 써 줘',D.x,D.l1,D.s,W,500,'left',-.6);
 // 덧붙이는 조건
 let x=D.x;const end=lin(p,COND[1][2],COND[1][3])>=1;let cur=D.x;
 COND.forEach(([v,,a,b],i)=>{const full=i?v:v+', ',w=typed(full,lin(p,a,b));if(w){T(w,x,D.l2,D.s,SK,600,'left',-.6);cur=x+wd(w,D.s,600,-.6)}x+=wd(full,D.s,600,-.6)+(i?0:4)});
 if(!end){c.fillStyle=OR;c.fillRect(cur+5,D.l2-D.s*.5,D.s*.3,D.s)}send(...D.sd,end);
 // 받은 안내문
 box(...D.a,10,PA);T('산책 모임 안내',D.ax,D.t,D.ts,IN,700,'left',-1);['함께 걸으며 이야기를 나누는 모임을 엽니다.','걷기를 좋아하는 분이라면 누구나 환영합니다.'].forEach((t,i)=>T(t,D.ax,D.b[i],D.bs,'#3b434c',500,'left',-.6));
 c.fillStyle=PL;c.fillRect(D.ax,D.dv,D.a[2]-(D.ax-D.a[0])*2,2);
 COND.forEach(([v,k,,,a,b],i)=>{const y=D.r[i],e=ease(p,a,b);T(k,D.ax,y,D.rs*.92,GR,500);
  const h=D.rs*1.45,L=D.vx-4,W0=D.bw+8,cut=L+W0*e,part=(x,w,f)=>{if(w<=0)return;c.save();c.beginPath();c.rect(x,y-h,w,h*2);c.clip();f();c.restore()};
  // 빈 칸이 왼쪽부터 채워진 말로 바뀐다
  part(cut,L+W0-cut,()=>{c.strokeStyle='#d8452c';c.lineWidth=2.5;c.setLineDash([8,6]);c.strokeRect(D.vx,y-h/2,D.bw,h);c.setLineDash([])});
  A(1-lin(e,.02,.22),()=>T('빠짐',D.vx+D.bw/2,y,D.rs*.86,'#d8452c',600,'center'));
  part(L,W0*e,()=>T(v,D.vx,y,D.rs,IN,600,'left',-.6))})}
return {draw,load,pin,scene};
})();
