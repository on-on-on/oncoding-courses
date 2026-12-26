// 모니터 속 엑셀. draw(ctx, 폰인지, p): p가 0→4로 가는 동안 네 작업이 차례로 진행된다. 화면 크기는 1590×900 기준.
const Sheet=(()=>{
const D=[['커피','아메리카노',[412,398,455,501,548,604]],['커피','카페라떼',[286,301,322,340,351,338]],['커피','바닐라라떼',[174,168,190,205,221,214]],['차·에이드','유자차',[205,232,187,142,96,71]],['차·에이드','레몬에이드',[58,64,97,163,248,337]]];
const sum=a=>a.reduce((x,y)=>x+y,0),fmt=v=>v.toLocaleString('en-US');
const tot=D.map(r=>sum(r[2])),rank=tot.map(t=>[...tot].sort((a,b)=>b-a).indexOf(t)+1);
const mon=[0,1,2,3,4,5].map(k=>sum(D.map(r=>r[2][k])));
const SUB=[['커피 요약',[0,1,2]],['차·에이드 요약',[3,4]],['총합계',[0,1,2,3,4]]];
const lin=(p,a,b)=>Math.min(1,Math.max(0,(p-a)/(b-a))),ease=(p,a,b)=>{const t=lin(p,a,b);return t*t*(3-2*t)},out=(p,a,b)=>1-(1-lin(p,a,b))**3,mix=(a,b,t)=>a+(b-a)*t;
const SEL='#8fd6ff',P='Pretendard, "Apple SD Gothic Neo", sans-serif',MO='Mono, monospace';
const heat=v=>.10+.62*(v-58)/546;
function draw(c,ph,p){
 const tp=ph?96:62,fs=ph?42:22,rh=ph?86:47,x0=ph?70:96,y0=tp+(ph?14:22),hy=y0+(ph?0:rh);
 const cols=ph?[['메뉴',330],[5,170],['합계',220],['순위',120]]:[['구분',130],['메뉴',190],...[0,1,2,3,4,5].map(k=>[k,124]),['합계',176],['순위',104]];
 const xs=[x0];cols.forEach(q=>xs.push(xs.at(-1)+q[1]));const ci=k=>cols.findIndex(q=>q[0]===k),N=cols.length,XR=xs[N];
 const A=(a,f)=>{if(a>.003){c.save();c.globalAlpha*=a;f();c.restore()}};
 const T=(t,x,y,size,col='#e3eaf2',w=500,al='left',fam=P)=>{c.font=`${w} ${size}px ${fam}`;c.fillStyle=col;c.textAlign=al;c.textBaseline='middle';c.fillText(t,x,y+size*.045)};
 const R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const G=(x,y,w,h,col='#1b222b')=>{c.strokeStyle=col;c.lineWidth=1.5;c.strokeRect(x+.75,y+.75,w,h)};
 c.fillStyle='#0a0d12';c.fillRect(0,0,1590,900);
 // 수식 입력줄
 R(0,tp-1.5,1590,1.5,'#1b222b');
 const type=(s,a,b)=>s.slice(0,Math.floor(lin(p,a,b)*s.length+.001));
 const [nm,fx]=p<1.12?(ph?['H3','604']:['C3','412']):p<2.4?['I3',type('=SUM(C3:H3)',1.15,1.4)]:p<3.08?['C6','=SUBTOTAL(9,C3:C5)']:['I3','=SUM(C3:H3)'];
 T(nm,34,tp/2,ph?34:22,'#e3eaf2',600);T('fx',ph?150:120,tp/2,ph?36:24,'#6c7784',500,'left',MO);T(fx,ph?220:176,tp/2,ph?36:24,SEL,500,'left',MO);
 if(!ph)T('메뉴별 판매 현황',x0+14,y0+rh/2,26,'#e3eaf2',700);
 // 빈 칸
 for(let r=0;hy+rh*(r+1)<=(ph?900:556);r++)for(let i=0;i<N;i++)G(xs[i],hy+rh*r,cols[i][1],rh,'#12181f');
 // 줄이 벌어지는 정도
 const g=[ease(p,2.2,2.42),ease(p,2.42,2.6),ph?0:ease(p,2.58,2.72)];
 const rowY=r=>hy+rh*(r+1+(r>=3?g[0]:0));                      // 자료 줄
 const subY=[hy+rh*4,hy+rh*(6+g[0]),hy+rh*(6+g[0]+g[1])];      // 요약 줄
 const calc=ease(p,1.02,1.16);
 const fill=1+4*ease(p,1.52,1.74);                              // 채우기 손잡이가 내려간 줄 수
 // 머리글
 cols.forEach(([k,w],i)=>{const num=typeof k==='number',t=num?k+1+'월':k,f=num?ease(p,.2+.09*(ph?0:k),.32+.09*(ph?0:k)):k==='합계'||k==='순위'?calc:1;
  if(!num&&f<.003)return;
  A(f,()=>{R(xs[i],hy,w,rh,'#121c27');G(xs[i],hy,w,rh);T(t,xs[i]+w/2,hy+rh/2,fs,'#dbe3ec',600,'center')});
  if(num)A(1-f,()=>{G(xs[i],hy,w,rh);T(t,xs[i]+14,hy+rh/2,fs,'#97a3af',400)})});
 // 자료
 D.forEach(([gr,m,v],r)=>{const y=rowY(r),my=y+rh/2;R(x0,y,XR-x0,rh,'#0a0d12');
  cols.forEach(([k,w],i)=>{const x=xs[i],rx=x+w-14;
   if(typeof k==='number'){const f=ph?ease(p,.24+.11*r,.36+.11*r):ease(p,.2+.09*k,.32+.09*k);R(x,y,w,rh,`rgba(46,146,204,${heat(v[k])*f})`);G(x,y,w,rh);T(String(v[k]),rx,my,fs,f>.5?'#e3eaf2':'#97a3af',500,'right')}
   else if(k==='구분'){G(x,y,w,rh);T(gr,x+14,my,fs,'#9aa6b3')}
   else if(k==='메뉴'){G(x,y,w,rh);T(m,x+14,my,fs)}
   else if(k==='합계'){G(x,y,w,rh,calc>.5?'#1b222b':'#12181f');if(p>1.42&&fill>=r+.62)T(fmt(tot[r]),rx,my,fs,'#fff',700,'right')}
   else{G(x,y,w,rh,calc>.5?'#1b222b':'#12181f');A(ease(p,1.78+.03*r,1.84+.03*r),()=>T(String(rank[r]),x+w/2,my,fs,'#e3eaf2',500,'center'))}})});
 // 부분합 줄
 SUB.forEach(([t,L],s)=>{const k=g[s];if(k<.01)return;const y=subY[s],h=rh*k;c.save();c.beginPath();c.rect(x0-2,y,XR-x0+5,h+1.5);c.clip();
  R(x0,y,XR-x0,rh,'#0f1a24');const my=y+rh/2;
  cols.forEach(([q,w],i)=>{const x=xs[i];if(q==='구분')return;if(q==='메뉴'){G(x0,y,x+w-x0,rh);T(t,x0+14,my,fs,'#fff',700);return}
   G(x,y,w,rh);if(q!=='순위')T(fmt(sum(L.map(j=>q==='합계'?tot[j]:D[j][2][q]))),x+w-14,my,fs,'#fff',700,'right')});c.restore()});
 // 묶음 표시
 [[0,3],[4,6]].forEach(([a,b],j)=>{const t=ease(p,2.6+.08*j,2.76+.08*j);if(t<.01)return;const bx=ph?26:36,y=hy+rh*(1+a)+8,h=rh*(b-a)+rh/2-22;c.strokeStyle='#7d8b98';c.lineWidth=3;
  c.beginPath();c.moveTo(bx+14,y);c.lineTo(bx+1.5,y);c.lineTo(bx+1.5,y+h*t);c.stroke();
  A(ease(t,.8,1),()=>{const cy=hy+rh*(1+b)+rh/2,q=bx-12;R(q,cy-13.5,27,27,'#0a0d12');c.strokeStyle='#aab6c1';c.lineWidth=2.5;c.strokeRect(q+1.25,cy-12.25,24.5,24.5);R(q+7,cy-1.25,13,2.5,'#dbe3ec')})});
 // 선택 상자: 자료 → 합계 칸 → 아래로 채우기 → 요약 줄 → 합계 칸
 const cI=ci('합계'),k0=ph?1:2,k5=ci(5);let q=[xs[k0],hy+rh,xs[k5+1],hy+rh*6];
 const to=(b,t)=>{q=q.map((v,i)=>mix(v,b[i],t))};
 to([xs[cI],hy+rh,xs[cI+1],hy+rh*2],ease(p,1.04,1.18));if(p>1.5)q[3]=hy+rh*(1+fill);
 to([x0,subY[0],XR,subY[0]+rh],ease(p,2.06,2.24));to([xs[cI],hy+rh,xs[cI+1],hy+rh*2],ease(p,3.04,3.18));
 A(ease(p,1.16,1.24)*(1-ease(p,1.8,1.9)),()=>{c.strokeStyle=SEL;c.lineWidth=3;c.setLineDash([9,6]);c.lineDashOffset=-p*160;c.strokeRect(xs[k0]+1,hy+rh+1,xs[k5+1]-xs[k0]-2,rh-1)});
 A(p<.02?0:ease(p,.02,.14),()=>{c.strokeStyle=SEL;c.lineWidth=4;c.strokeRect(q[0]+1,q[1]+1,q[2]-q[0],q[3]-q[1]);
  const hs=(ph?24:14)*(1-ease(p,2.0,2.1));if(hs>1){R(q[2]-hs/2-1,q[3]-hs/2-1,hs+4,hs+4,'#0a0d12');R(q[2]-hs/2+1,q[3]-hs/2+1,hs,hs,SEL)}});
 A(ease(p,1.44,1.5)*(1-ease(p,1.78,1.84)),()=>{const s=ph?16:10,x=q[2]+(ph?14:9),y=q[3]+(ph?14:9);for(const[w,col]of[[ph?10:7,'#0a0d12'],[ph?5:3.4,'#fff']]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x-s,y);c.lineTo(x+s,y);c.moveTo(x,y-s);c.lineTo(x,y+s);c.stroke()}});
 // 작업마다 쓰는 도구
 const zx=ph?1000:96,zy=ph?137:601,LB='#97a3af';
 const pan=(a,ttl,f)=>A(a,()=>{T(ttl,zx,zy,ph?34:22,'#c6d0da',600);f()});
 const items=(L,at,wd)=>L.forEach(([l,v],i)=>A(at<0?1:ease(p,at+.07*i,at+.16+.07*i),()=>{const x=ph?zx:zx+wd*i,y=ph?190+(L.length>3?166:210)*i:650;R(x,y,ph?520:wd-28,2,'#26313b');T(l,x,y+(ph?39:34),ph?32:21,LB);typeof v==='string'?T(v,x,y+(ph?100:89),ph?52:46,'#fff',600):v(x,y+(ph?100:89))}));
 pan(1-ease(p,1,1.1),'셀 서식',()=>items([['글꼴','굵게'],['맞춤','가운데'],['채우기',(x,y)=>{const w=ph?62:46,s=ph?78:58;[.18,.36,.54,.72].forEach((a,i)=>R(x+s*i,y-w/2,w,w,`rgba(46,146,204,${a})`));const u=x+s*3*ease(p,.22,.74);c.strokeStyle=SEL;c.lineWidth=4;c.strokeRect(u-5,y-w/2-5,w+10,w+10)}],['표시 형식',(x,y)=>T('#,##0',x,y,ph?52:44,'#fff',500,'left',MO)]],-1,322));
 const big=type('=SUM(C3:H3)',1.15,1.4),dn=p>1.42;
 pan(ease(p,1.08,1.18)*(1-ease(p,2.02,2.12)),'함수',()=>{
  if(ph){T(big,zx,232,62,SEL,500,'left',MO);if(dn)T('2,918',zx,344,118,'#fff',700);A(ease(p,1.68,1.76),()=>{R(zx,470,520,2,'#26313b');T('=RANK.EQ(I3,$I$3:$I$7)',zx,524,36,'#9fb0bf',500,'left',MO)});A(ease(p,1.78,1.84),()=>T('1위',zx,628,104,'#fff',700))}
  else{T(big,zx,684,66,SEL,500,'left',MO);if(dn)T('2,918',1090,678,84,'#fff',700);A(ease(p,1.68,1.76),()=>T('=RANK.EQ(I3,$I$3:$I$7)',zx,762,40,'#9fb0bf',500,'left',MO));A(ease(p,1.78,1.84),()=>T('1위',1090,762,50,'#fff',700))}});
 pan(ease(p,2.08,2.2)*(1-ease(p,3,3.1)),'부분합',()=>items([['그룹화할 항목','구분'],['사용할 함수','합계'],['부분합 계산 항목','1월~6월, 합계']],2.12,430));
 // 차트와 매크로
 const cx=ph?1000:120,cb=ph?596:790,cw=ph?520:860,ch=ph?400:150,bw=ph?64:82,st=cw/6,mx=Math.max(...mon);
 pan(ease(p,3.08,3.2),'월별 판매량',()=>{
  mon.forEach((m,k)=>{const t=out(p,3.16+.055*k,3.42+.055*k),h=ch*m/mx*.92*t,x=cx+st*k+(st-bw)/2;R(x,cb-h,bw,h,k===5?'#a9e4ff':'#1f78a8');T(k+1+'월',x+bw/2,cb+(ph?28:22),ph?30:19,LB,500,'center');if(!ph)A(ease(t,.8,1),()=>T(fmt(m),x+bw/2,cb-h-17,19,'#e3eaf2',600,'center'))});
  R(cx,cb,cw,2,'#33404d');if(!ph)T('매크로 단추',1090,zy,22,'#c6d0da',600);
  const on=p>3.72,b=ph?[1000,690,520,96,38]:[1090,660,300,66,25];
  (ph?['서식 적용']:['합계 구하기','서식 적용']).forEach((t,j)=>{const hit=on&&j===0,y=b[1]+j*(b[3]+22);c.beginPath();c.roundRect(b[0]+1.25,y+1.25,b[2]-2.5,b[3]-2.5,6);c.fillStyle=hit?'#a9e4ff':'#1a232d';c.fill();c.strokeStyle=hit?'#a9e4ff':'#55636f';c.lineWidth=2.5;c.stroke();T(t,b[0]+b[2]/2,y+b[3]/2,b[4],hit?'#07131b':'#e3eaf2',600,'center')});
  A(ease(p,3.4,3.48),()=>{const t=ease(p,3.44,3.7),e=ph?[1420,738]:[1335,696],x=mix(ph?1540:1500,e[0],t),y=mix(870,e[1],t),s=ph?3.9:2.3;c.translate(x,y);c.scale(s,s);c.beginPath();[[2,1.5],[2,21],[7,16.6],[10.4,24.6],[14,23],[10.6,15.2],[17.2,15.2]].forEach((v,i)=>i?c.lineTo(...v):c.moveTo(...v));c.closePath();c.lineJoin='round';c.lineWidth=1.8;c.strokeStyle='#0a0d12';c.fillStyle='#fff';c.fill();c.stroke()})});
}
return{draw,lin,ease}})();
