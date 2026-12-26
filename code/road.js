// 모니터 속 코딩 흐름. draw(ctx, 폰인지, p): 0→1 블록코딩, 1→2 파이썬, 2→3 C언어, 3→4 알고리즘. 화면은 1590×900 기준.
// 지도 하나를 끝까지 쓴다. 작은 지도(7×7)는 큰 지도(27×13)의 왼쪽 아래이고, 길 찾기는 실제로 계산한다.
const Road=(()=>{
const BASE=new URL('.',document.currentScript.src).href;
const lin=(p,a,b)=>Math.min(1,Math.max(0,(p-a)/(b-a))),ease=(p,a,b)=>{const t=lin(p,a,b);return t*t*(3-2*t)},out=(p,a,b)=>1-(1-lin(p,a,b))**3,mix=(a,b,t)=>a+(b-a)*t;
const P='Pretendard, "Apple SD Gothic Neo", sans-serif',MO='Mono, monospace',OR='#f0472a',INK='#14171c',WALL='#252c35',WAY='#f2f4f6',ED='#11151b';
// ---------- 지도 만들기
const W=27,H=13,wall=Array.from({length:H},()=>Array(W).fill(1)),key=(x,y)=>y*W+x;
let sd=79;const rnd=()=>{sd=(sd*1103515245+12345)%2147483648;return sd/2147483648};
const seen=new Set(),open=(a,b)=>{wall[a[1]][a[0]]=0;wall[b[1]][b[0]]=0;wall[(a[1]+b[1])/2][(a[0]+b[0])/2]=0;seen.add(key(...a));seen.add(key(...b))};
const STEP=[[0,12],[2,12],[2,10],[4,10],[4,8],[6,8],[6,6]];for(let i=0;i<6;i++)open(STEP[i],STEP[i+1]);
const inR=(x,y)=>x<7&&y>5,grow=(s,ok)=>{const st=[s];while(st.length){const[x,y]=st.at(-1),n=[[2,0],[-2,0],[0,2],[0,-2]].map(([a,b])=>[x+a,y+b]).filter(([a,b])=>a>=0&&b>=0&&a<W&&b<H&&!seen.has(key(a,b))&&ok(a,b));if(!n.length){st.pop();continue}const t=n[Math.floor(rnd()*n.length)];open([x,y],t);st.push(t)}};
grow([6,6],(x,y)=>!inR(x,y));STEP.slice(0,6).forEach(s=>grow(s,inR));
for(let k=0;k<400&&k>=0;k++){const x=Math.floor(rnd()*W),y=Math.floor(rnd()*H);if((x+y)%2&&!(x<8&&y>4)&&wall[y][x]&&rnd()<.09)wall[y][x]=0}
const S=[0,12],G=[26,0],dist=new Map([[key(...S),0]]),from=new Map(),Q=[S];
for(let h=0;h<Q.length;h++){const[x,y]=Q[h];if(x===G[0]&&y===G[1])break;[[1,0],[0,-1],[-1,0],[0,1]].forEach(([a,b])=>{const X=x+a,Y=y+b;if(X<0||Y<0||X>=W||Y>=H||wall[Y][X]||dist.has(key(X,Y)))return;dist.set(key(X,Y),dist.get(key(x,y))+1);from.set(key(X,Y),[x,y]);Q.push([X,Y])})}
const BEST=[];for(let c=G;c;c=from.get(key(...c)))BEST.unshift(c);
const LEN=BEST.length-1,FAR=LEN,ROADS=wall.slice(6).flatMap(r=>r.slice(0,7)).filter(v=>!v).length;
// 블록과 파이썬이 실제로 시키는 움직임: 3번 반복 { 2칸, 왼쪽, 2칸, 오른쪽 }
const ACT=[];for(let i=0;i<3;i++)ACT.push([2,2,i],[3,.7,i],[4,2,i],[5,.7,i]);const DUR=ACT.reduce((a,b)=>a+b[1],0);
function walk(r){let t=r*DUR,x=0,y=12,d=0,pts=[[0,12]],row=-1,i=0;for(const[a,n,k]of ACT){if(t<=0)break;const u=Math.min(1,t/n);row=a;i=k;if(a===3)d-=u*90;else if(a===5)d+=u*90;else{const s=2*u;if(a===2)x+=s;else y-=s;pts.push([x,y])}t-=n}return{x,y,d,pts,row,i}}
let c;
const A=(a,f)=>{if(a>.003){c.save();c.globalAlpha*=Math.min(1,a);f();c.restore()}};
const T=(t,x,y,s,col=INK,w=500,al='left',f=P,ls=0)=>{c.font=`${w} ${s}px ${f}`;c.letterSpacing=ls+'px';c.fillStyle=col;c.textAlign=al;c.textBaseline='middle';c.fillText(t,x,y+s*.045);c.letterSpacing='0px'};
const wd=(t,s,w=500,f=P)=>{c.font=`${w} ${s}px ${f}`;return c.measureText(t).width};
const R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
const RR=(x,y,w,h,r,col)=>{c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
const clip=(x,y,w,h,f)=>{c.save();c.beginPath();c.rect(x,y,w,h);c.clip();f();c.restore()};
// ---------- 왼쪽: 블록, 파이썬, C언어
const PW=742,ROW0=ph=>ph?46:92,RH=ph=>ph?112:92;
const GREEN='#2c9a68',BLUE='#2f78cf',VIO='#6f57c9';
function piece(x,y,w,h,col,hat){const n=34;c.fillStyle=col;c.beginPath();c.moveTo(x,y+10);c.quadraticCurveTo(x,y,x+10,y);if(!hat){c.lineTo(x+n,y);c.lineTo(x+n+10,y+11);c.lineTo(x+n+40,y+11);c.lineTo(x+n+50,y)}c.lineTo(x+w-10,y);c.quadraticCurveTo(x+w,y,x+w,y+10);c.lineTo(x+w,y+h-10);c.quadraticCurveTo(x+w,y+h,x+w-10,y+h);c.lineTo(x+n+50,y+h);c.lineTo(x+n+40,y+h+11);c.lineTo(x+n+10,y+h+11);c.lineTo(x+n,y+h);c.lineTo(x+10,y+h);c.quadraticCurveTo(x,y+h,x,y+h-10);c.closePath();c.fill()}
const say=(L,x,y,s)=>L.forEach(t=>{if(typeof t==='number'){const w=wd(t?''+t:'?',s,700)+s*.9;RR(x,y-s*.72,w,s*1.44,s*.72,'#fff');T(t?''+t:'?',x+w/2,y,s,INK,700,'center');x+=w+s*.3}else{T(t,x,y,s,'#fff',600);x+=wd(t,s,600)+s*.3}});
function blocks(ph,p){
  R(0,0,PW,900,'#e3e7eb');const h=RH(ph)-5,y0=ROW0(ph),x=ph?24:44,s=ph?46:36,ind=ph?40:48,w=PW-x-(ph?26:56),run=p>.36&&p<.9?walk(lin(p,.38,.88)).row:-1;
  const L=[[GREEN,['시작 버튼을 눌렀을 때']],[BLUE,[3,'번 반복하기']],[VIO,[100,'만큼 움직이기']],[VIO,['왼쪽으로',90,'도 돌기']],[VIO,[100,'만큼 움직이기']],[VIO,['오른쪽으로',90,'도 돌기']]];
  // 반복 블록은 안에 든 블록 수만큼 늘어난다
  const a=i=>.0+i*.055,k=i=>out(p,a(i)-.06,a(i)+.06),R0=RH(ph),n=[2,3,4,5].reduce((m,i)=>m+k(i),0),l1=(1-k(1))*-PW;
  const by=y0+R0*2+Math.max(.35,n)*R0;R(x+l1,y0+R0+20,ind-4,by-y0-R0,BLUE);
  L.forEach(([col,t],i)=>{const X=x+(i>1?ind:0)+(1-k(i))*-PW,Y=y0+R0*i,W1=i>1?w-ind:i?w:w*(ph?.86:.8);if(i>1){c.save();}piece(X,Y,W1,h,col,!i);say(t,X+(ph?26:30),Y+h/2+(i?5:0),s);if(i>1)c.restore();if(run===i){c.strokeStyle=INK;c.lineWidth=ph?7:5;c.beginPath();c.roundRect(X-3,Y-2,W1+6,h+4,12);c.stroke()}});
  piece(x+l1,by,w,ph?44:38,BLUE);
}
// ---------- 파이썬 장면: 손글씨 6만 장으로 학습한 작은 신경망을 그대로 계산한다
let NET=null;const b64=t=>{const b=atob(t),a=new Int8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a};
const setNet=n=>{NET={s:n.s,w:n.w.map((t,l)=>Float32Array.from(b64(t),v=>v*n.k[l])),b:n.b}};
function think(img){let a=img;const all=[img];NET.w.forEach((w,l)=>{const n=NET.s[l],m=NET.s[l+1],o=new Float32Array(m);for(let i=0;i<n;i++){const v=a[i];if(v)for(let k=0;k<m;k++)o[k]+=v*w[i*m+k]}for(let k=0;k<m;k++){o[k]+=NET.b[l][k];if(l<2&&o[k]<0)o[k]=0}all.push(a=o)});const mx=Math.max(...a),e=Array.from(a,v=>Math.exp(v-mx)),t=e.reduce((x,y)=>x+y);return{all,p:e.map(v=>v/t)}}
// 숫자 3을 쓰는 펜의 길(28×28 칸 기준)
const PEN=[];{const arc=(cx,cy,rx,ry,a,b,n)=>{for(let i=0;i<=n;i++){const t=(a+(b-a)*i/n)*Math.PI/180;PEN.push([cx+Math.cos(t)*rx,cy+Math.sin(t)*ry])}};arc(13.4,9.2,4.9,4.4,-160,70,26);arc(13.2,18.4,5.5,4.9,-80,150,30)}
const PL=PEN.slice(1).map((q,i)=>Math.hypot(q[0]-PEN[i][0],q[1]-PEN[i][1])),PT0=PL.reduce((a,b)=>a+b);
function pen(t){let L=t*PT0;const o=[PEN[0]];for(let i=0;i<PL.length&&L>0;i++){const u=Math.min(1,L/PL[i]);o.push([mix(PEN[i][0],PEN[i+1][0],u),mix(PEN[i][1],PEN[i+1][1],u)]);L-=PL[i]}return o}
function ink(P2){const g=new Float32Array(784);if(P2.length<2)return g;for(let y=0;y<28;y++)for(let x=0;x<28;x++){let d=9;for(let i=1;i<P2.length;i++){const[a,b]=P2[i-1],[e,f]=P2[i],vx=e-a,vy=f-b,L=vx*vx+vy*vy||1e-6,u=Math.min(1,Math.max(0,((x-a)*vx+(y-b)*vy)/L));d=Math.min(d,Math.hypot(x-a-vx*u,y-b-vy*u))}g[y*28+x]=Math.min(1,Math.max(0,1.9-d))}return g}
const BAR=ph=>ph?124:104;
const strip=(ph,L,right)=>{const h=BAR(ph),y=900-h;R(0,y,1590,h,'#0a0c10');let x=ph?32:36;const s=ph?46:36;L.forEach(([t,c2])=>{T(t,x,y+h/2,s,c2,500,'left',MO,.02);x+=wd(t,s,500,MO)});if(right)T(right,1590-(ph?32:36),y+h/2,ph?40:30,'#a3adb8',500,'right')};
const K='#86b7f5',F='#e8cf8e',O='#dfe5ec';
function sAI(ph,q){
  R(0,0,1590,900,'#0f1217');const t=lin(q,.02,.8),P2=pen(t),im=ink(P2),st=t>.01,N=NET&&think(im),H2=900-BAR(ph),G0=H2-(ph?56:80),gx=ph?28:40,gy=(H2-G0)/2,g=G0/28;
  // 손글씨 칸
  for(let y=0;y<28;y++)for(let x=0;x<28;x++){const v=im[y*28+x],k=Math.round(24+v*(244-24));R(gx+x*g+.8,gy+y*g+.8,g-1.6,g-1.6,v>.02?`rgb(${k},${k+(v<.9?3:0)},${k+(v<.9?7:2)})`:'#181d24')}
  if(st&&t<1){const e=P2.at(-1);c.fillStyle=OR;c.beginPath();c.arc(gx+(e[0]+.5)*g,gy+(e[1]+.5)*g,g*.95,0,7);c.fill()}
  if(!N)return strip(ph,[['digit = model.',O],['predict',F],['(image)',O]],'');
  const X1=ph?868:880,X2=ph?1010:1030,X3=ph?1140:1160,Y=(i,n,m=26)=>m+(H2-2*m)*(i+.5)/n,[A1,A2]=[N.all[1],N.all[2]],win=st?N.p.indexOf(Math.max(...N.p)):-1,ls=(x1,y1,x2,y2,col,a,w)=>{c.globalAlpha=Math.min(1,a);c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x1,y1);c.bezierCurveTo((x1+x2)/2,y1,(x1+x2)/2,y2,x2,y2);c.stroke()};
  c.save();const m1=Math.max(...A1,1),m2=Math.max(...A2,1);
  if(st){for(let k=0;k<32;k++){if(A1[k]<m1*.06)continue;const w=NET.w[0],o=[];for(let i=0;i<784;i++){const v=im[i]*w[i*32+k];if(v>.12)o.push([v,i])}o.sort((a,b)=>b[0]-a[0]).slice(0,9).forEach(([v,i])=>ls(gx+(i%28+.5)*g,gy+((i/28|0)+.5)*g,X1,Y(k,32),'#8fc0ff',A1[k]/m1*.34,1.6))}
    for(let k=0;k<32;k++)for(let l=0;l<16;l++){const v=A1[k]*NET.w[1][k*16+l]/m2;if(A2[l]>m2*.05&&v>.05)ls(X1,Y(k,32),X2,Y(l,16),'#c9dcf4',v*1.1,2)}
    for(let l=0;l<16;l++)for(let o=0;o<10;o++){const v=A2[l]*NET.w[2][l*10+o]/m2;if(v>.1)ls(X2,Y(l,16),X3,Y(o,10),o===win?OR:'#5f7082',o===win?v*1.5:v*.5,o===win?4:2)}}
  c.globalAlpha=1;const nd=(x,y,v,r0,col)=>{c.fillStyle='#0f1217';c.beginPath();c.arc(x,y,r0+3,0,7);c.fill();c.fillStyle=v>.05?col:'#2a323d';c.globalAlpha=v>.05?.35+.65*Math.min(1,v):1;c.beginPath();c.arc(x,y,r0,0,7);c.fill();c.globalAlpha=1};
  for(let k=0;k<32;k++)nd(X1,Y(k,32),st?A1[k]/m1:0,ph?9:8,'#8fc0ff');for(let l=0;l<16;l++)nd(X2,Y(l,16),st?A2[l]/m2:0,ph?14:12,'#e3edf9');
  for(let o=0;o<10;o++){const y=Y(o,10),on=o===win;nd(X3,y,st?(on?1:N.p[o]):0,ph?14:12,on?OR:'#8fa3b6');T(''+o,X3+(ph?42:38),y,ph?44:36,on?'#fff':'#66727f',on?700:500,'center')}
  c.restore();
  if(st){const cx=ph?1390:1388,s=ph?560:560;T(''+win,cx,H2*.43,s,OR,800,'center',P,-8);T((N.p[win]*100).toFixed(1)+'%',cx,H2*.86,ph?84:76,'#f4f6f8',700,'center',P,-2)}
  strip(ph,[['digit = model.',O],['predict',F],['(image)',O]],'손글씨 60,000장 학습')}
// ---------- C언어와 알고리즘 장면: maze3d.c 가 점 하나마다 빛을 쏘아 그린다
let C3=null;const setC=x=>{const m=x.memory.buffer,M=new Uint8Array(m,x.map_ptr(),W*H),D2=new Int16Array(m,x.dist_ptr(),W*H),P2=new Int16Array(m,x.path_ptr(),W*H);for(let y=0;y<H;y++)for(let i=0;i<W;i++){M[y*W+i]=wall[y][i];const d=dist.get(key(i,y));D2[y*W+i]=d===undefined?-1:d;P2[y*W+i]=-1}BEST.forEach(([i,y],k)=>P2[y*W+i]=k);C3={x,cv:document.createElement('canvas')}};
const at3=s=>{const f=v=>{v=Math.min(12,Math.max(0,v));const i=Math.min(11,Math.floor(v)),u=v-i;return[mix(BEST[i][0],BEST[i+1][0],u)+.5,mix(BEST[i][1],BEST[i+1][1],u)+.5]};let x=0,y=0;for(let i=-3;i<=3;i++){const q=f(s+i*.17);x+=q[0]/7;y+=q[1]/7}return[x,y]};
const sub=(a,b)=>a.map((v,i)=>v-b[i]),nrm=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const Q3={w:0,max:1590,hq:false,cost:0};
const pickW=()=>{if(Q3.w)return Q3.w;const lim=Math.min(1590,Math.max(480,Q3.max*(Q3.hq?1.7:1))),fit=ms=>Q3.cost?Math.sqrt(ms/Q3.cost*1590/900):0;return Math.round(Math.max(Q3.hq?480:250,Math.min(lim,Q3.hq?fit(260)||lim:fit(12)||480)))};
function view3(w,h,q3,q4){ // q3: 걷기, q4: 떠오르기와 길 찾기
  const s=ease(q3,.02,1)*10.6,e0=at3(s),e1=at3(s+1.25),k=ease(q4,0,.34),eye=[mix(e0[0],13.5,k),mix(e0[1],14.6,k),mix(.36,23,k**1.25)],tg=[mix(e1[0],13.5,k),mix(e1[1],5.75,k),mix(.33,0,k)];
  const f=nrm(sub(tg,eye)),hw=mix(1.02,.655,k),hh=hw*h/w;
  const R1=nrm(crs(f,[0,0,1])).map(v=>-v),fl=R1.map(v=>v*hw),U=nrm(crs(f,R1)).map(v=>v*hh);
  C3.x.render(w,h,...eye,...f,...fl,...U,k,q4>.36?lin(q4,.38,.68)*FAR:-1,q4>.7?12+ease(q4,.7,.96)*(LEN-12):12,6.5,6.5,1-k*.999);
  if(C3.cv.width!==w||C3.cv.height!==h){C3.cv.width=w;C3.cv.height=h}C3.cv.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(C3.x.memory.buffer,C3.x.px_ptr(),w*h*4),w,h),0,0);c.imageSmoothingQuality='high';c.drawImage(C3.cv,0,0,1590,900)}
function flat(ph,q3,q4){const g=1590/W*.94,ox=(1590-g*W)/2,oy=(ph?142:124)+8,cx=x=>ox+x*g+g/2,cy=y=>oy+y*g+g/2,wv=q4>.36?lin(q4,.38,.68)*FAR:-1;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!wall[y][x]){const d=dist.get(key(x,y));R(ox+x*g-.5,oy+y*g-.5,g+1.5,g+1.5,d!==undefined&&d<=wv?'#9fb3c6':'#2c343e')}
  const k=q4>.7?12+ease(q4,.7,.96)*(LEN-12):ease(q3,.02,1)*12,i=Math.floor(k),L=BEST.slice(0,i+1);if(i<LEN){const[a,b]=[BEST[i],BEST[i+1]];L.push([mix(a[0],b[0],k-i),mix(a[1],b[1],k-i)])}line(L.map(([x,y])=>[cx(x),cy(y)]),g*.36,OR)}
function s3D(ph,q3,q4){R(0,0,1590,900,'#0f1217');if(!C3){flat(ph,q3,q4);if(q4<.3)return;}else{const w=pickW(),h=Math.round(w*900/1590),t0=performance.now();view3(w,h,q3,q4);const ms=(performance.now()-t0)/(w*h);Q3.cost=Q3.cost?Q3.cost*.8+ms*.2:ms;const a=1-ease(q4,0,.14);
  if(a>0){c.save();c.translate(0,(1-a)*BAR(ph));strip(ph,[['px[y][x] = ',O],['shade',F],['(',O],['cast',F],['(eye, ray));',O]],'');c.restore()}}
  if(q4>.3){A(ease(q4,.3,.38),()=>{const v=q4>.7?Math.round(12+ease(q4,.7,.96)*(LEN-12)):0,y=ph?74:62,f=ph?58:44;T('가장 짧은 길',36,y,f,'#f4f6f8',600);if(v)T(v+'칸',36+wd('가장 짧은 길',f,600)+30,y,ph?108:92,'#ff6a4a',800,'left',P,-3);const wv=lin(q4,.38,.68)*FAR;let n=0;dist.forEach(d=>n+=d<=wv);const t=n+'칸';T(t,1554,y,f,'#f4f6f8',600,'right');T('살펴본 칸',1554-wd(t,f,600)-20,y,f,'#a3adb8',500,'right')})}}
// ---------- 오른쪽 지도
function line(pts,w,col){c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();pts.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()}
function sBlock(ph,q){const g=ph?116:112,ox=ph?760:774,oy=(ph?44:58)-6*g,cx=x=>ox+x*g+g/2,cy=y=>oy+y*g+g/2;R(0,0,1590,900,WALL);for(let y=6;y<H;y++)for(let x=0;x<7;x++)if(!wall[y][x])R(ox+x*g-.5,oy+y*g-.5,g+1.5,g+1.5,WAY);
  c.strokeStyle=INK;c.lineWidth=g*.07;c.beginPath();c.arc(cx(6),cy(6),g*.27,0,7);c.stroke();const w=walk(lin(q,.38,.88));if(w.pts.length>1)line(w.pts.map(([x,y])=>[cx(x),cy(y)]),g*.24,OR);
  c.save();c.translate(cx(w.x),cy(w.y));c.rotate(w.d*Math.PI/180);c.fillStyle=OR;c.beginPath();c.arc(0,0,g*.33,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(g*.17,0);c.lineTo(-g*.1,-g*.15);c.lineTo(-g*.04,0);c.lineTo(-g*.1,g*.15);c.closePath();c.fill();c.restore();blocks(ph,q)}
// 1→2 옆으로 넘어가고, 2→3 숫자 화면이 갈라지며 지도 안이 열리고, 3→4 그대로 떠오른다
function draw(ctx,ph,p){c=ctx;c.save();c.beginPath();c.rect(0,0,1590,900);c.clip();const sl=(a,b,t,f,g)=>{const e=t*t*(3-2*t);c.save();c.translate(-1590*e,0);f();c.restore();c.save();c.translate(1590*(1-e),0);g();c.restore()};
  if(p<.95)sBlock(ph,p/.95);else if(p<1.12)sl(0,1,(p-.95)/.17,()=>sBlock(ph,1),()=>sAI(ph,0));else if(p<1.94)sAI(ph,(p-1.12)/.78);
  else if(p<2.1){const t=(p-1.94)/.16,e=t*t*(3-2*t);s3D(ph,0,0);[[0,-1],[450,1]].forEach(([y,d])=>{c.save();c.translate(0,d*460*e);c.beginPath();c.rect(0,y,1590,450);c.clip();sAI(ph,1);c.restore()})}
  else s3D(ph,Math.min(1,(p-2.06)/.92),p>2.98?Math.min(1,(p-2.98)/1.0):0);
  c.restore()}
// ---------- 블록코딩 예시: 네 번 반복 { 2칸 앞으로, 오른쪽, 1칸 앞으로, 왼쪽 } — 폰 700×720, PC 1000×480
const EX_WAY=(()=>{const s=new Set();for(let i=0;i<4;i++)[[2*i,i],[2*i+1,i],[2*i+2,i],[2*i+2,i+1]].forEach(p=>s.add(p+''));['0,1','0,2','0,3','0,4','1,4','2,4','2,3','4,0','5,0','6,0','8,0','8,1','8,2','4,4','5,4','6,1'].forEach(p=>s.add(p));return[...s].map(p=>p.split(',').map(Number))})();
function scene(ctx,ph,p){c=ctx;c.save();const N=4,g=ph?74:64,ox=ph?17:407,oy=ph?20:80,cx=x=>ox+x*g+g/2,cy=y=>oy+y*g+g/2,CW=ph?700:1000,CH=ph?720:480;R(0,0,CW,CH,WALL);
  const k=lin(p,.03,.95)*N,q=Math.min(N-1,Math.floor(k)),pts=[[0,0]];let u=k-q,x=2*q,y=q,d=0,row=-1;for(let i=0;i<q;i++)pts.push([2*i+2,i],[2*i+2,i+1]);
  [.46,.12,.3,.12].forEach((a,i)=>{if(u<=0)return;const f=Math.min(1,u/a);row=i;if(i===0){x+=2*f;pts.push([x,y])}else if(i===1)d+=90*f;else if(i===2){y+=f;pts.push([x,y])}else d-=90*f;u-=a});if(k>=N)row=-1;
  // 블록
  const X0=ph?17:20,Y0=ph?424:34,W0=ph?666:346,rh=ph?51:78,s=ph?28:29,gap=ph?4:5;if(ph)R(0,406,700,314,'#e3e7eb');else R(0,0,386,480,'#e3e7eb');
  R(X0,Y0+30,28,rh*5-20,BLUE);piece(X0,Y0,W0,rh-gap,BLUE,1);say([4,'번 반복하기'],X0+20,Y0+rh/2,s);T((k>0?q+1:0)+' / 4',X0+W0-20,Y0+rh/2,s,'#fff',700,'right');
  [[2,'칸 앞으로'],['오른쪽으로 돌기'],[1,'칸 앞으로'],['왼쪽으로 돌기']].forEach((L,i)=>{const Y=Y0+rh*(i+1);piece(X0+32,Y,W0-32,rh-gap,VIO,!i);say(L,X0+130,Y+rh/2,s);if(row===i){c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.roundRect(X0+31,Y-1,W0-30,rh-gap+2,11);c.stroke()}});
  piece(X0,Y0+rh*5,W0,ph?16:20,BLUE,1);
  // 지도
  EX_WAY.forEach(([a,b])=>R(ox+a*g-.5,oy+b*g-.5,g+1,g+1,WAY));c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.arc(cx(8),cy(4),g*.27,0,7);c.stroke();
  if(pts.length>1)line(pts.map(([a,b])=>[cx(a),cy(b)]),g*.24,OR);
  c.translate(cx(x),cy(y));c.rotate(d*Math.PI/180);c.fillStyle=OR;c.beginPath();c.arc(0,0,g*.36,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(g*.18,0);c.lineTo(-g*.11,-g*.16);c.lineTo(-g*.04,0);c.lineTo(-g*.11,g*.16);c.closePath();c.fill();c.restore()}
const STEPS=new Set();for(let i=0;i<6;i++)for(let k=0;k<=2;k++)STEPS.add(key(mix(STEP[i][0],STEP[i+1][0],k/2),mix(STEP[i][1],STEP[i+1][1],k/2)));
const pin=(i,p)=>[[6,1584,6,1584][i]];
const ready=Promise.all([fetch(BASE+'net.json').then(r=>r.json()).then(setNet),fetch(BASE+'maze3d.wasm').then(r=>r.arrayBuffer()).then(b=>WebAssembly.instantiate(b,{})).then(m=>setC(m.instance.exports)).catch(()=>import('./maze3d.js').then(setC))].map(p=>p.catch(e=>console.warn('장면 자료를 읽지 못했습니다',e))));
return{ready,draw,pin,scene,Q3,info:{LEN,ROADS,total:dist.size,ok:BEST.slice(0,13).every(q=>STEPS.has(key(...q)))}}})();
