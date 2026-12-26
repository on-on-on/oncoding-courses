// 모니터 속 세 프로그램. draw(ctx, 폰인지, p): 0→1 한글, 1→2 엑셀, 2→3 파워포인트, 3→4 세 결과물이 한자리에. 화면은 1590×900 기준.
const Suite=(()=>{
const lin=(p,a,b)=>Math.min(1,Math.max(0,(p-a)/(b-a))),ease=(p,a,b)=>{const t=lin(p,a,b);return t*t*(3-2*t)},out=(p,a,b)=>1-(1-lin(p,a,b))**3,mix=(a,b,t)=>a+(b-a)*t;
const P='Pretendard, "Apple SD Gothic Neo", sans-serif',MO='Mono, monospace',SE='"Doc", "Batang", serif';
const NV='#1b1520',OR='#ff5a3c',PE='#ffd9b8',BL='#82d0ff',SEL='#8fd6ff',CR='#f7eee2';
// 자료: 구역, 요금, 좌석. 나머지는 모두 여기서 계산한다
const SEAT=[['R석',50000,120],['S석',40000,180],['A석',30000,260],['B석',20000,200]],INC=SEAT.map(r=>r[1]*r[2]),SUM=INC.reduce((a,b)=>a+b),MX=Math.max(...INC),RK=INC.map(v=>INC.filter(q=>q>v).length+1),fm=v=>v.toLocaleString('en-US');
let c;
const A=(a,f)=>{if(a>.003){c.save();c.globalAlpha*=Math.min(1,a);f();c.restore()}};
const T=(t,x,y,s,col,w=500,al='left',f=P,ls=0)=>{c.font=`${w} ${s}px ${f}`;c.letterSpacing=ls+'px';c.fillStyle=col;c.textAlign=al;c.textBaseline='middle';c.fillText(t,x,y+s*.045);c.letterSpacing='0px'};
const R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
const B=(x,y,w,h,col,l=1.5)=>{c.strokeStyle=col;c.lineWidth=l;c.strokeRect(x,y,w,h)};
const clip=(x,y,w,h,f)=>{c.save();c.beginPath();c.rect(x,y,w,h);c.clip();f();c.restore()};
const at=(x,y,s,f)=>{c.save();c.translate(x,y);c.scale(s,s);f();c.restore()};
const grips=(x,y,w,h,s,col='#2f8fd0')=>{B(x,y,w,h,col,s*.22);for(const i of [0,.5,1])for(const j of [0,.5,1])if(i!==.5||j!==.5){R(x+w*i-s/2,y+h*j-s/2,s,s,'#fff');B(x+w*i-s/2,y+h*j-s/2,s,s,col,s*.2)}};
// 포스터의 음반 그림. open 0..1 = 한 조각이 벌어지는 정도
const disc=(r,gap,quarter,open=1)=>{c.save();c.beginPath();c.moveTo(0,0);c.arc(0,0,r,0,Math.PI*1.5);c.closePath();c.clip();
  R(-r,-r,r*2,r*2,PE);c.strokeStyle=NV;c.lineWidth=r*.037;for(let i=0;i<7;i++){c.beginPath();c.arc(0,0,r*(.965-i*.082),0,7);c.stroke()}
  c.fillStyle=BL;c.beginPath();c.arc(0,0,r*.375,0,7);c.fill();c.fillStyle=NV;c.beginPath();c.arc(0,0,r*.057,0,7);c.fill();c.restore();
  const g=r*gap*open;c.fillStyle=quarter;c.beginPath();c.moveTo(g,-g);c.arc(g,-g,r*(1-gap*.55),-Math.PI/2,0);c.closePath();c.fill()};
const poster=()=>{R(0,0,1200,1700,OR);at(600,640,1,()=>disc(452,.08,NV));[[1117,5],[1161,9],[1205,13],[1249,18],[1293,22],[1337,26]].forEach(([y,h])=>R(0,y,1200,h,NV));R(0,1381,1200,319,NV);T('여름 음악회',70,1513,168,PE,800,'left',P,-8);T('8월 14일 토요일 저녁 7시',78,1634,50,'#ff8a6d',600)};
// ---------- 한글 문서 (1000×1414 종이)
const LINE=[[214,'여름 저녁, 음악회가'],[214,'광장에서 열립니다.'],[90,'현악 사중주로 시작해 재즈로'],[90,'마무리하는 두 시간입니다.']];
function paper(q){ // q 0..1
  R(0,0,1000,1414,'#fbfaf7');
  c.strokeStyle='#c3bfb7';c.lineWidth=2;for(const[x,y,a,b]of[[70,70,-1,-1],[930,70,1,-1],[70,1344,-1,1],[930,1344,1,1]]){c.beginPath();c.moveTo(x+a*22,y);c.lineTo(x,y);c.lineTo(x,y+b*22);c.stroke()}
  T('시민회관',910,62,21,'#77726a',500,'right',SE);
  A(1,()=>T('여름 음악회',82,162,132,NV,800,'left',P,-6));
  const k=ease(q,.02,.16);R(90,250,820*k,5,NV);R(90,260,820*k,1.5,NV);
  A(ease(q,.1,.16),()=>{R(90,298,104,104,OR);T('한',142,350,78,'#fff',700,'center',SE)});
  LINE.forEach(([x,t],i)=>{const a=.14+i*.055,n=Math.floor(lin(q,a,a+.055)*t.length+.001);if(!n)return;T(t.slice(0,n),x,i<2?323+i*54:452+(i-2)*54,31,'#26232b',500,'left',SE,-.6);
    if(q<a+.055){c.font=`500 31px ${SE}`;const w=c.measureText(t.slice(0,n)).width-.6*n;R(x+w+5,(i<2?323+i*54:452+(i-2)*54)-19,3.5,38,OR)}});
  [['일시','8월 14일 토요일 저녁 7시'],['장소','시민회관 야외무대']].forEach(([a,b],i)=>A(ease(q,.5+i*.04,.56+i*.04),()=>{const y=582+i*52;T(a,90,y,28,NV,700);T(b,166,y,29,'#26232b',500,'left',SE,-.6)}));
  // 그림 넣기: 오른쪽 위에서 왼쪽 아래로 끌어 크기를 정한다
  const g=ease(q,.34,.48);if(g>.01){const w=270*mix(.3,1,g),h=w*1700/1200,x=910-w,y=298;clip(x,y,w,h,()=>at(x,y,w/1200,poster));A(1-ease(q,.54,.6),()=>grips(x,y,w,h,15))}
  A(ease(q,.62,.66),()=>{T('좌석 안내',90,748,35,NV,800,'left',P,-.8)});
  const W=[180,320,320],X=[90,270,590],y0=784,rh=62;
  for(let r=0;r<5;r++){const a=ease(q,.64+r*.035,.7+r*.035);A(a,()=>{const y=y0+rh*r;if(!r)R(90,y,820,rh,'#ffe4cf');const v=r?[SEAT[r-1][0],fm(SEAT[r-1][1])+'원',SEAT[r-1][2]+'석']:['구역','요금','좌석'];
    v.forEach((t,i)=>{T(t,i&&r?X[i]+W[i]-34:X[i]+W[i]/2,y+rh/2,29,'#26232b',r?500:700,i&&r?'right':'center',r?SE:P);if(i)R(X[i],y,1.5,rh,'#8f8a86')});R(90,y+rh,820,r===4?4:1.5,r===4?NV:'#8f8a86');if(!r)R(90,y-2,820,4,NV)})}
  A(ease(q,.82,.88),()=>{T('관람 안내',90,1166,35,NV,800,'left',P,-.8);['공연 시작 10분 전까지 입장해 주십시오.','비가 오면 대공연장으로 장소를 옮깁니다.'].forEach((t,i)=>T('· '+t,90,1222+i*50,28,'#26232b',500,'left',SE,-.6));T('- 1 -',500,1362,22,'#77726a',500,'center',SE)});
}
const bar=(ph,name,right)=>{const h=ph?92:60;R(0,0,1590,h,'#0a0d12');R(0,h-1.5,1590,1.5,'#1f2731');T(name,34,h/2,ph?36:23,'#e3eaf2',600);if(right)T(right,1556,h/2,ph?34:21,'#8a96a3',500,'right');return h};
function hangul(ph,q){
  R(0,0,1590,900,'#14181e');const h=ph?92:60,s=ph?1.5:1.04,x=(1590-1000*s)/2,rl=ph?0:30,cam=mix(0,ph?590:470,ease(q,.54,.68));
  clip(0,h,1590,900-h,()=>at(x,h+rl+(ph?20:18)-cam*s,s,()=>{c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=30;R(0,0,1000,1414,'#fbfaf7');c.shadowBlur=0;paper(q);A(ease(q,.9,.95),()=>{c.strokeStyle='#2f8fd0';c.lineWidth=4;c.setLineDash([12,8]);c.lineDashOffset=-q*500;c.strokeRect(86,780,828,318);c.setLineDash([])})}));
  if(!ph){R(0,h,1590,rl,'#1b212a');for(let i=-12;i<64;i++){const X=x+(i*25)*s;if(X>0&&X<1590)R(X,h+(i%2?18:10),1.5,i%2?12:20,'#4a5663')}R(x,h,1000*s,3,SEL)}
  bar(ph,'여름음악회.hwpx',ph?'':q<.12?'글맵시':q<.34?'바탕  10pt':q<.6?'그림 넣기':q<.9?'표  5줄 × 3칸':'복사');
  return [x,250];
}
const docT=ph=>{const h=ph?92:60,s=ph?1.5:1.04,x=(1590-1000*s)/2,y=h+(ph?20:48)-(ph?590:470)*s;return{x:[90,270,590,910].map(v=>x+v*s),y:y+784*s,rh:62*s,fs:29*s}};
const COL=ph=>ph?[['구역',150],['요금',225],['좌석',165],['예상 수입',345]]:[['구역',140],['요금',190],['좌석',150],['예상 수입',280],['순위',120]];
const xlT=ph=>{const x=[ph?26:66];COL(ph).forEach(v=>x.push(x.at(-1)+v[1]));const rh=ph?100:80;return{x:x.slice(0,4),y:(ph?92:100)+(ph?0:rh),rh,fs:ph?45:33}};
const RGB=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mc=(a,b,t)=>{a=RGB(a);b=RGB(b);return`rgb(${a.map((v,i)=>Math.round(mix(v,b[i],t)))})`};
// 옮기는 동안에는 원래 모습 그대로 두고, 내려앉으면서 왼쪽부터 새 프로그램 모습으로 바뀐다
const lift=(t,x,y,w,h,f)=>{const u=Math.sin(Math.PI*t),k=ease(t,.5,.92);c.save();c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=44*u;c.shadowOffsetY=20*u;R(x,y,w,h,'#11161d');c.restore();if(k<1)f(0);if(k>0)clip(x-9,y-9,(w+18)*k,h+18,()=>f(1));if(k>0&&k<1)R(x+w*k-1.5,y,3,h,SEL)};
// 복사한 표가 문서에서 떠올라 엑셀 칸에 내려앉는다
function carry(ph,t){const a=docT(ph),b=xlT(ph),e=t*t*(3-2*t),x=a.x.map((v,i)=>mix(v,b.x[i],e)),y=mix(a.y,b.y,e)-Math.sin(Math.PI*t)*26,rh=mix(a.rh,b.rh,e),fs=mix(a.fs,b.fs,e);
 lift(t,x[0],y,x[3]-x[0],rh*5,n=>{const K=n?['#11161d','#1d2530','#2b3541','#e3eaf2','#ffe1c8',P]:['#fbfaf7','#ffe4cf','#8f8a86','#26232b','#26232b',SE];R(x[0],y,x[3]-x[0],rh*5,K[0]);R(x[0],y,x[3]-x[0],rh,K[1]);
  for(let r=0;r<5;r++)for(let i=0;i<3;i++){const Y=y+rh*r;B(x[i],Y,x[i+1]-x[i],rh,K[2]);const v=r?[SEAT[r-1][0],fm(SEAT[r-1][1])+(n?'':'원'),fm(SEAT[r-1][2])+(n?'':'석')][i]:COL(ph)[i][0],rt=r&&i;T(v,rt?x[i+1]-mix(34,20,e):(x[i]+x[i+1])/2,Y+rh/2,fs,r?K[3]:K[4],r?500:700,rt?'right':'center',r?K[5]:P)}});
 c.strokeStyle=SEL;c.lineWidth=4;c.setLineDash([12,8]);c.lineDashOffset=-t*120;c.strokeRect(x[0]+1,y+1,x[3]-x[0]-2,rh*5-2);c.setLineDash([])}
// ---------- 엑셀
function excel(ph,q,bare,noc,done){ // bare: 표가 아직 오는 중
  R(0,0,1590,900,'#0b0e13');const h=ph?92:60,lt=ph?0:40,gx=ph?26:66,fs=ph?45:33,rh=ph?100:80;
  const cols=COL(ph),X=[gx];cols.forEach(v=>X.push(X.at(-1)+v[1]));const y0=h+lt,XR=X.at(-1),r0=ph?0:1,Y=r=>y0+rh*(r+r0),cx=X[3],cw=cols[3][1];
  for(let y=y0;y<900;y+=rh)R(0,y,1590,1.5,'#171d25');for(let i=0,x=gx;x<1590;x+=(cols[i]||[0,ph?210:170])[1],i++)R(x,h,1.5,900-h,'#171d25');
  if(!ph){R(0,h,1590,lt,'#10151c');'BCDEFGHI'.split('').forEach((t,i)=>{let x=i<5?X[i]:XR+170*(i-5),w=i<5?cols[i][1]:170;if(x<1560)T(t,x+w/2,h+lt/2,19,i===3?SEL:'#66727f',500,'center')});for(let r=0;r<10;r++)T(r+1,33,y0+rh*r+rh/2,19,'#66727f',500,'center');T('여름 음악회 예상 수입',X[0]+16,y0+rh/2,34,'#f3f6fa',700)}
  const calc=ease(q,.12,.2),fill=1+3*ease(q,.3,.42),tot=ease(q,.46,.54);
  cols.forEach(([t,w],i)=>{const a=i<3?(bare?0:1):i===3?calc:ease(q,.54,.6);A(a,()=>{R(X[i],Y(0),w,rh,'#1d2530');T(t,X[i]+w/2,Y(0)+rh/2,fs,'#ffe1c8',700,'center');B(X[i],Y(0),w,rh,'#2b3541')})});
  SEAT.forEach((s,r)=>{if(bare)return;const y=Y(r+1),m=y+rh/2;R(gx,y,X[3]-gx,rh,'#11161d');[[s[0],0],[fm(s[1]),1],[fm(s[2]),2]].forEach(([t,i])=>{B(X[i],y,cols[i][1],rh,'#2b3541');T(t,i?X[i+1]-20:X[i]+cols[i][1]/2,m,fs,'#e3eaf2',500,i?'right':'center')});
    A(calc,()=>{R(cx,y,cw,rh,'#11161d');B(cx,y,cw,rh,'#2b3541')});if(q>.26&&fill>=r+.6)T(fm(INC[r]),cx+cw-20,m,fs,INC[r]===MX?'#ff8a6b':'#fff',700,'right');
    if(!ph)A(ease(q,.56+.02*r,.62+.02*r),()=>{B(X[4],y,cols[4][1],rh,'#2b3541');T(RK[r],X[4]+cols[4][1]/2,m,fs,RK[r]===1?'#ff8a6b':'#e3eaf2',RK[r]===1?700:500,'center')})});
  A(tot,()=>{const y=Y(5);R(gx,y,XR-gx,rh,'#1d2530');B(gx,y,XR-gx,rh,'#2b3541');T('합계',X[0]+cols[0][1]/2,y+rh/2,fs,'#fff',700,'center');T(fm(SEAT.reduce((a,b)=>a+b[2],0)),X[3]-20,y+rh/2,fs,'#fff',700,'right');T(fm(SUM),cx+cw-20,y+rh/2,fs,'#fff',700,'right')});
  // 붙여 넣은 표 → 합계 칸
  A(bare?0:1-ease(q,.14,.2),()=>{c.strokeStyle=SEL;c.lineWidth=3.5;c.setLineDash([12,8]);c.lineDashOffset=-q*300;c.strokeRect(gx+1,Y(0)+1,X[3]-gx-2,rh*5-2);c.setLineDash([])});
  A(ease(q,.12,.2),()=>{const t=ease(q,.455,.485),y=mix(Y(1),Y(5),t),hh=t>0?rh:rh*fill;B(cx,y,cw,hh,SEL,4.5);const s=ph?20:15;R(cx+cw-s/2-2,y+hh-s/2-2,s+4,s+4,'#0b0e13');R(cx+cw-s/2,y+hh-s/2,s,s,SEL)});
  const F=ph?'=SUMPRODUCT(C3:C6,D3:D6)':'=SUMPRODUCT(C3:C6,D3:D6)',ft=q<.44?(ph?'=C3*D3':'=C3*D3'):F,f=ft.slice(0,Math.floor((q<.44?lin(q,.18,.26):lin(q,.46,.56))*ft.length+.001));
  A(ease(q,.46,.5),()=>{const y=(Y(6)+900)/2+(ph?4:0);T(f,gx+(ph?14:16),y,ph?56:46,SEL,500,'left',MO);if(q>.58)T('2,500만 원',1536,y,ph?84:74,'#fff',700,'right',P,-2)});
  // 차트
  const bx=XR+(ph?44:54),bw=1548-bx,by=ph?Y(0)+8:Y(0),bh=Y(6)-by-(ph?8:0),g=ease(q,.6,.66);
  A(g,()=>{R(bx,by,bw,bh,'#151b23');B(bx,by,bw,bh,'#2b3541',2);T('구역별 예상 수입',bx+(ph?26:28),by+(ph?48:42),ph?38:28,'#f3f6fa',700);noc||chart(...xlC(ph),k=>out(q,.66+k*.04,.8+k*.04),CC[0],ph?36:26);A(done?0:1,()=>grips(bx,by,bw,bh,ph?18:13,'#8fd6ff'))});
  bar(ph,'여름음악회.xlsx');A(ease(q,.12,.2),()=>{const s=ph?36:23,x=ph?430:300;T('fx',x,h/2,s,'#6c7784',500,'left',MO);T(f,x+(ph?66:46),h/2,s,SEL,500,'left',MO)});
  return [XR,Y(1)+rh/2];
}
const CC=[['#ffd9b8',OR,'#c9d3dd','#f3f6fa'],['#1b1520',OR,'#4a424c','#1b1520']];
const xlC=ph=>{const X=xlT(ph).x[0]+COL(ph).reduce((a,b)=>a+b[1],0),bx=X+(ph?44:54),bw=1548-bx,h0=ph?92:100,rh=ph?100:80,by=ph?h0+8:h0+rh,bh=h0+rh*(ph?6:7)-by-(ph?8:0);return[bx+26,by+bh-(ph?74:62),bw-52,bh-(ph?200:180)]};
const ppt=ph=>{const h=ph?92:60,S=(ph?1300:1262)/1600;return{h,S,sx:ph?258:290,sy:h+(900-h-900*S)/2}},ppC=ph=>[80,786,ph?800:790,ph?345:370];
// 복사한 차트가 슬라이드로 옮겨 간다
function carryC(ph,t){const e=t*t*(3-2*t),{S,sx,sy}=ppt(ph),a=xlC(ph),q=ppC(ph),b=[sx+q[0]*S,sy+q[1]*S,q[2]*S,q[3]*S],v=a.map((n,i)=>mix(n,b[i],e));v[1]-=Math.sin(Math.PI*t)*30;
 const fs=mix(ph?36:26,(ph?46:38)*S,e),L=v[0]-26,U=v[1]-v[3]-fs*2.2,W=v[2]+52,H=v[3]+fs*4.4;
 lift(t,L,U,W,H,n=>{R(L,U,W,H,n?CR:'#151b23');chart(...v,()=>1,CC[n],fs)});A(1-ease(t,.94,1),()=>grips(L,U,W,H,ph?18:13,SEL))}
// 막대: 가장 큰 구역만 강조색
function chart(x,b,w,h,g,[col,hi,lab,num],fs){const st=w/4,bw=st*.66;INC.forEach((v,k)=>{const t=g(k),H=h*v/MX*t,X=x+st*k+(st-bw)/2;R(X,b-H,bw,H,v===MX?hi:col);T(SEAT[k][0],X+bw/2,b+fs*1.12,fs,lab,600,'center');A(ease(t,.7,1),()=>T(v/1e4+'만',X+bw/2,b-H-fs*.85,fs*1.04,num,700,'center',P,-.5))});R(x,b,w,2.5,lab)}
// ---------- 파워포인트 (1600×900 한 장)
function slide(ph,q,noc){
  R(0,0,1600,900,CR);
  clip(0,0,1600,900,()=>{const t=out(q,.38,.66);if(t>.01)at(mix(1980,1386,t),628,1,()=>{c.save();c.rotate(mix(1.5,0,t));disc(346,.08,OR,ease(q,.62,.78));c.restore()})});
  A(ease(q,.16,.22),()=>T('여름 음악회 좌석 계획',92,112,ph?46:38,'#c43d22',700,'left',P,-1));
  {const t='예상 수입 2,500만 원',n=Math.floor(lin(q,.2,.32)*t.length+.001),z=ph?118:112,y=ph?212:206;if(n){T(t.slice(0,n),86,y,z,NV,800,'left',P,-5);if(q<.34){const w=c.measureText(t.slice(0,n)).width-5*n;R(86+w+8,y-z*.5,8,z,OR)}}}
  noc||chart(...ppC(ph),()=>1,CC[1],ph?46:38);
}
const THUMB=[()=>{R(0,0,1600,900,OR);at(1120,450,1,()=>disc(350,.08,NV));T('여름 음악회',90,420,150,NV,800,'left',P,-7);R(96,540,420,16,NV)},
 ()=>{R(0,0,1600,900,CR);T('목차',90,150,130,NV,800);[0,1,2].forEach(i=>{R(96,300+i*180,110,110,[NV,OR,BL][i]);R(260,340+i*180,760,30,'#8b8189')})},
 ()=>{R(0,0,1600,900,CR);R(90,110,640,60,NV);for(let r=0;r<4;r++)for(let k=0;k<4;k++)R(96+k*354,270+r*136,344,126,r?'#e9d9c6':NV)},
 null,
 ()=>{R(0,0,1600,900,CR);R(90,110,540,60,NV);[NV,OR,BL,PE].forEach((k,i)=>{c.fillStyle=k;c.beginPath();c.arc(290+i*340,540,150,0,7);c.fill()})}];
// k: 0 = 작업 화면, 1 = 결과물 자리로 옮겨 간 뒤
function power(ph,q,noc,k=0){
  const{h,S,sx,sy}=ppt(ph),tw=ph?196:216,th=tw*.5625,gy=ph?34:30,x0=ph?30:34;
  R(0,0,1590,900,k?mc('#14181e','#0b0e13',k):'#14181e');
  c.save();c.translate(-300*k,0);R(0,h,sx-(ph?16:20),900-h,'#0f1319');
  THUMB.forEach((f,i)=>{const y=h+24+i*(th+gy);if(y>900)return;clip(x0,y,tw,th,()=>at(x0,y,tw/1600,()=>f?f():slide(ph,q,noc)));if(i===3)B(x0-5,y-5,tw+10,th+10,OR,4)});c.restore();
  at(mix(sx,FIN.s[0],k),mix(sy,FIN.s[1],k),mix(S,711/1600,k),()=>slide(ph,q,noc));
  A(ease(q,.18,.2)*(1-ease(q,.38,.42)),()=>grips(sx+66*S,sy+138*S,(ph?1090:1010)*S,140*S,ph?18:14,'#2f8fd0'));
  A(ease(q,.64,.68)*(1-ease(q,.88,.93)),()=>grips(sx+(1386-346)*S,sy+(628-346)*S,(1600-1040)*S-7,(900-282)*S-7,ph?18:14,'#2f8fd0'));
  c.save();c.translate(0,-(h+4)*k);bar(ph,'여름음악회.pptx',ph?'4 / 5':'슬라이드 4 / 5');c.restore();
}
// ---------- 세 결과물이 한자리에
const FIN={d:[120,40,580],e:[760,40,711],s:[760,460,711]};
function all(ph,q){const io=(a,b)=>ease(q,a,b);
  power(ph,1,0,io(0,.42));
  const d=1-out(q,.1,.6),e=1-out(q,.2,.7);
  if(d<1)at(FIN.d[0]-760*d,FIN.d[1],.58,()=>paper(1));
  if(e<1){const y=FIN.e[1]-460*e;clip(FIN.e[0],y,711,400,()=>at(FIN.e[0],y,711/1590,()=>excel(ph,1,0,0,1)));B(FIN.e[0],y,711,400,'#33404d',2)}
}
// 전체 흐름. 프로그램이 바뀌는 동안 앞 화면은 왼쪽으로 나가고 다음 화면이 오른쪽에서 들어온다
const D1=[.98,1.14],D2=[1.98,2.14];
function swap(t,a,b){const e=t*t*(3-2*t);c.save();c.translate(-1590*e,0);a();c.restore();c.save();c.translate(1590*(1-e),0);b();c.restore()}
function draw(ctx,ph,p){c=ctx;c.save();c.beginPath();c.rect(0,0,1590,900);c.clip();
 if(p<D1[0])hangul(ph,p);
 else if(p<D1[1]){const t=lin(p,...D1);swap(t,()=>hangul(ph,1),()=>excel(ph,0,1));carry(ph,t)}
 else if(p<D2[0])excel(ph,p-1);
 else if(p<D2[1]){const t=lin(p,...D2);swap(t,()=>excel(ph,1),()=>power(ph,0,1));carryC(ph,t)}
 else if(p<3)power(ph,p-2);else all(ph,p-3);c.restore()}
// 바깥 설명 줄이 가리키는 점: 지금 만드는 결과물, 지나가면 모니터 가장자리, 끝에는 모인 결과물
const pin=(i,p)=>{let x;if(i===0)x=p<3?mix(275,6,ease(p,.98,1.1)):Math.max(6,FIN.d[0]-760*(1-out(p,3.1,3.6)));else if(i===1){x=mix(546,826,ease(p,1.12,1.2));x=mix(x,946,ease(p,1.54,1.6));x=mix(x,1548,ease(p,1.6,1.68));x=mix(x,1584,ease(p,1.98,2.1));x=mix(x,1471,ease(p,3.25,3.7))}else x=mix(1552,1471,ease(p,3,3.42));return[x]};
// 아래 안내에 쓰는 완성 모습
const still=(ctx,k)=>{c=ctx;c.save();if(k===0)paper(1);else if(k===1)excel(0,1,0,0,1);else slide(0,1);c.restore()};
return{draw,still,pin,lin,ease,data:{SEAT,INC,SUM,RK}}})();
