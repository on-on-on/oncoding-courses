// 모니터 속 회계 흐름. draw(ctx, 폰인지, p): 0→1 영수증, 1→2 전표, 2→3 장부, 3→4 재무제표. 화면은 1590×900 기준.
// 주황색은 영수증의 30,000원 하나를 끝까지 따라가는 표시다.
const Flow=(()=>{
const lin=(p,a,b)=>Math.min(1,Math.max(0,(p-a)/(b-a))),ease=(p,a,b)=>{const t=lin(p,a,b);return t*t*(3-2*t)},out=(p,a,b)=>1-(1-lin(p,a,b))**3,mix=(a,b,t)=>a+(b-a)*t;
const P='Pretendard, "Apple SD Gothic Neo", sans-serif',SE='"DocA", "Batang", serif',MO='Mono, monospace';
const INK='#14171c',OR='#f0472a',GR='#59616c',SEL='#8fd6ff';
// ---------- 한 달치 거래. 화면의 모든 합계는 여기서 계산한다 [날, 차변[계정, 금액], 대변[계정, 금액]]
const OPEN={현금:500000,보통예금:8000000,비품:1500000,자본금:-10000000};
const TX=[[5,[['보통예금',3300000]],[['상품매출',3000000],['부가세예수금',300000]]],[8,[['소모품비',30000]],[['현금',30000]]],[9,[['복리후생비',48000]],[['미지급금',48000]]],[10,[['상품',1200000],['부가세대급금',120000]],[['외상매입금',1320000]]],[12,[['보통예금',550000]],[['상품매출',500000],['부가세예수금',50000]]],[15,[['통신비',66000]],[['보통예금',66000]]],[20,[['여비교통비',25000]],[['현금',25000]]],[25,[['급여',2400000]],[['예수금',210000],['보통예금',2190000]]]];
const COST=800000; // 결산: 팔린 상품의 원가
const sum=a=>a.reduce((x,y)=>x+y,0),fm=v=>v.toLocaleString('en-US');
const B={...OPEN};TX.forEach(([,d,c])=>{d.forEach(([k,v])=>B[k]=(B[k]||0)+v);c.forEach(([k,v])=>B[k]=(B[k]||0)-v)});
const DR=sum(TX.flatMap(t=>t[1].map(x=>x[1]))),CR=sum(TX.flatMap(t=>t[2].map(x=>x[1])));
B.상품-=COST;const EXP=['급여','복리후생비','여비교통비','통신비','소모품비'],SGA=sum(EXP.map(k=>B[k])),SALE=-B.상품매출,GP=SALE-COST,NI=GP-SGA;
const CA=B.현금+B.보통예금+B.상품+B.부가세대급금,TA=CA+B.비품,TL=-(B.외상매입금+B.미지급금+B.예수금+B.부가세예수금),TE=-B.자본금+NI;
let c;
const A=(a,f)=>{if(a>.003){c.save();c.globalAlpha*=Math.min(1,a);f();c.restore()}};
const T=(t,x,y,s,col=INK,w=500,al='left',f=P,ls=0)=>{c.font=`${w} ${s}px ${f}`;c.letterSpacing=ls+'px';c.fillStyle=col;c.textAlign=al;c.textBaseline='middle';c.fillText(t,x,y+s*.045);c.letterSpacing='0px'};
const wd=(t,s,w=500,f=P)=>{c.font=`${w} ${s}px ${f}`;return c.measureText(t).width};
const R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
const at=(x,y,s,f)=>{c.save();c.translate(x,y);c.scale(s,s);f();c.restore()};
const dash=(x,y,w,col='#9a9fa6')=>{c.strokeStyle=col;c.lineWidth=2;c.setLineDash([7,6]);c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y);c.stroke();c.setLineDash([])};
const type=(t,q,a,b)=>t.slice(0,Math.floor(lin(q,a,b)*t.length+.001));
const bar=(ph,name,right,bg,ink,ln)=>{const h=ph?92:60;R(0,0,1590,h,bg);R(0,h-2,1590,2,ln);T(name,34,h/2,ph?38:25,ink,700);T(right,1556,h/2,ph?34:22,ink,500,'right');return h};
const M={},mark=(k,x,y,z)=>M[k]=[x,y,z];let hide='';
// ---------- 1. 영수증 (480×780 종이)
function receipt(){
  c.save();c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=50;c.shadowOffsetY=18;c.fillStyle='#f6f5f1';c.beginPath();c.moveTo(0,0);c.lineTo(480,0);c.lineTo(480,772);for(let i=0;i<=24;i++)c.lineTo(480-i*20,772+(i%2?12:0));c.closePath();c.fill();c.restore();
  T('영 수 증',240,74,46,INK,700,'center');T('1월 8일 14:20',240,128,25,GR,500,'center');dash(40,170,400);
  T('복사용지 A4',40,214,28);T('18,000',440,214,28,INK,500,'right');T('토너',40,262,28);T('12,000',440,262,28,INK,500,'right');dash(40,306,400);
  T('합계',40,366,36,INK,700);T('30,000',440,364,54,INK,800,'right',P,-1);T('결제',40,430,28);T('현금 30,000',440,430,28,INK,500,'right');dash(40,474,400);
  let x=60,k=7;while(x<420){k=k*73%101;const w=2+k%5;R(x,520,w,120,INK);x+=w+3+k%4}
  T('이용해 주셔서 감사합니다',240,694,23,GR,500,'center')}
function scene1(ph,q){
  R(0,0,1590,900,'#0b0e13');const s=ph?1.28:1.02,x=ph?56:170,y0=ph?52:52,y=mix(430,y0,out(q,0,.24));at(x,y,s,receipt);
  // 영수증에서 읽어 내는 네 가지: 가리키는 줄이 종이에서 바깥으로 뻗는다
  const L=[['날짜','1월 8일',128],['내용','복사용지, 토너',238],['금액','30,000원',365],['결제','현금',430]],fx=ph?760:860,fr=ph?1540:1480,rh=ph?196:184,fy=ph?96:112;
  L.forEach(([k,v,ry],i)=>{const a=.26+i*.13,l=ease(q,a,a+.09),Y=fy+rh*i,sy=y+ry*s,sx=x+(i===0?i===0?330:0:452)*s,mx=ph?718:790,hot=i===2,col=hot?OR:'#7d8894';if(l<.01)return;
    c.strokeStyle=col;c.lineWidth=hot?4:2;c.beginPath();const pts=[[sx,sy],[mx-(3-i)*(ph?14:22),sy],[mx-(3-i)*(ph?14:22),Y],[fr,Y]];let tot=0;for(let j=1;j<4;j++)tot+=Math.abs(pts[j][0]-pts[j-1][0])+Math.abs(pts[j][1]-pts[j-1][1]);let left=tot*l;c.moveTo(...pts[0]);for(let j=1;j<4&&left>0;j++){const d=Math.abs(pts[j][0]-pts[j-1][0])+Math.abs(pts[j][1]-pts[j-1][1]),t=Math.min(1,left/(d||1));c.lineTo(mix(pts[j-1][0],pts[j][0],t),mix(pts[j-1][1],pts[j][1],t));left-=d}c.stroke();
    c.fillStyle=hot?OR:'#dfe5ec';c.beginPath();c.arc(sx,sy,ph?11:7,0,7);c.fill();
    A(ease(q,a+.06,a+.12),()=>{T(k,fx,Y+(ph?46:44),ph?34:28,'#97a3af',500);if(hot){const z=ph?84:80;mark('a',fx+wd('30,000',z,800)-9,Y+(ph?112:106),z);if(hide==='a')return}T(v,fx,Y+(ph?112:106),ph?(hot?84:64):(hot?80:58),hot?'#ff6a4a':'#f4f6f8',hot?800:600,'left',P,-1.5)})});
}
// ---------- 2. 일반전표입력
function scene2(ph,q){
  R(0,0,1590,900,'#eef0f2');const h=bar(ph,'일반전표입력','1월',INK,'#f4f6f8',INK);
  const C=ph?[['일',90],['구분',150],['계정과목',420],['차변',440],['대변',440]]:[['일',84],['구분',130],['계정과목',330],['적요',446],['차변',260],['대변',260]],x0=ph?25:40,y0=h+(ph?22:26),rh=ph?84:58,fs=ph?42:29,X=[x0];C.forEach(v=>X.push(X.at(-1)+v[1]));const XR=X.at(-1),n=ph?3:4;
  R(x0,y0,XR-x0,rh,'#d9dee4');C.forEach(([t,w],i)=>T(t,X[i]+w/2,y0+rh/2,fs*.86,'#3a424c',600,'center'));
  for(let r=1;r<=n;r++)R(x0,y0+rh*(r+1),XR-x0,1.5,'#c9cfd6');
  const rows=[['8','차변','소모품비','복사용지, 토너','30,000',''],['8','대변','현금','복사용지, 토너','','30,000'],['9','차변','복리후생비','점심 식사','48,000','']];
  rows.slice(0,ph?2:3).forEach((r,k)=>{const a=(k?.2:.02),v=ph?r.filter((_,i)=>i!==3):r,y=y0+rh*(k+1)+rh/2;if(k===2&&q<.86)return;
    v.forEach((t,i)=>{if(!t)return;const num=C[i][0]==='차변'||C[i][0]==='대변',b=k===2?.86:a;if(num&&!k){mark('b',X[i+1]-22,y,fs);if(hide==='b')return}const s=num&&!k?t:type(t,q,b+i*.022,b+.03+i*.022);if(s)T(s,num?X[i+1]-22:i<2?X[i]+C[i][1]/2:X[i]+22,y,fs,num&&k<2?OR:INK,num?700:500,num?'right':i<2?'center':'left')})});
  // 지금 입력하는 줄
  const cur=q<.17?0:q<.36?1:2;if(cur<(ph?2:3)&&q>=0){const y=y0+rh*(cur+1);c.strokeStyle='#1f78b8';c.lineWidth=ph?5:3.5;c.strokeRect(x0,y,XR-x0,rh)}
  // 분개: 왼쪽 차변, 오른쪽 대변
  const ty=ph?y0+rh*3+44:y0+rh*5+34,by=ph?880:868,mx=795,k=ease(q,.4,.5);A(k,()=>{R(mx-2,ty,4,(by-ty)*k,INK);R(x0,ty,(XR-x0)*k,4,INK)});
  [['차변','소모품비','비용의 발생',.46],['대변','현금','자산의 감소',.58]].forEach(([d,n2,w,a],i)=>{const L=i?mx+(ph?46:60):x0+(ph?14:20),E=i?XR-(ph?30:40):mx-(ph?66:64),H=by-ty;A(ease(q,a,a+.08),()=>{T(d,L,ty+H*.15,ph?38:27,GR,600);T(n2,L,ty+H*.41,ph?78:62,INK,700,'left',P,-2)});
    {const z=ph?116:112,Y=ty+H*(ph?.78:.72);mark('c'+i,E,Y,z);if(hide!=='c')A(ease(q,a+.06,a+.14),()=>T('30,000',E,Y,z,OR,800,'right',P,-4))};A(ease(q,a+.14,a+.22),()=>T(w,E,ty+H*.15,ph?36:27,INK,600,'right'))});
  A(ease(q,.74,.82),()=>{const cy=ty+(by-ty)*(ph?.78:.72),r=ph?40:34;c.fillStyle='#eef0f2';c.beginPath();c.arc(mx,cy,r+6,0,7);c.fill();c.fillStyle=INK;c.beginPath();c.arc(mx,cy,r,0,7);c.fill();R(mx-r*.42,cy-r*.26,r*.84,r*.15,'#fff');R(mx-r*.42,cy+r*.13,r*.84,r*.15,'#fff')});
}
// ---------- 3. 총계정원장: 계정마다 왼쪽 차변, 오른쪽 대변
const led=k=>{const d=[],r=[];if(OPEN[k])d.push(['이월',OPEN[k]]);TX.forEach(([n,a,b])=>{a.forEach(([q,v])=>q===k&&d.push(['1/'+n,v]));b.forEach(([q,v])=>q===k&&r.push(['1/'+n,v]))});return[d,r]};
function scene3(ph,q){
  R(0,0,1590,900,'#f3ecdc');for(let y=ph?150:104;y<900;y+=ph?62:52)R(0,y,1590,1.5,'#e6dcc6');const h=bar(ph,'총계정원장','1월','#1f3a34','#f3ecdc','#1f3a34');
  const N=ph?['소모품비','현금','상품매출','보통예금']:['소모품비','현금','보통예금','상품매출','급여','상품'],co=ph?2:3,x0=ph?40:44,gx=ph?50:56,w=(1590-x0*2-gx*(co-1))/co,H=ph?328:330,y0=h+(ph?14:22);
  N.forEach((k,i)=>{const x=x0+(w+gx)*(i%co),y=y0+H*(i/co|0),a=(i-2)*.06+.03,t=i<2?1:ease(q,a,a+.09),fs=ph?39:28,rh=ph?60:52,ly=y+(ph?74:62),mx=x+w/2;if(t<.01)return;
    A(t,()=>T(k,mx,y+(ph?36:30),ph?46:36,INK,700,'center',P,-.5));R(mx-w/2*t,ly,w*t,4,INK);R(mx-1.5,ly,3,(H-(ph?84:86))*t,INK);
    led(k).forEach((E,s)=>E.slice(0,ph?3:4).forEach(([d,v],j)=>{const hot=v===30000,b=.14+i*.07+j*.05,g=hot?1:out(q,b,b+.1);if(g<.01)return;const Y=ly+rh*(j+.62)+(1-g)*-46;A(g*1.6,()=>{const l=s?mx+(ph?16:12):x+2,r=s?x+w-2:mx-(ph?16:12);T(d,l,Y,fs*.8,hot?OR:'#7b7462',500);if(hot){mark('d'+(i?1:0),r,Y,fs);if(hide==='d'||(hide==='D'&&!i))return}T(fm(v),r,Y,fs,hot?OR:INK,hot?800:600,'right',P,-.5)})}))});
  // 차변 합계와 대변 합계
  const by=ph?h+14+H*2+8:h+22+H*2+16,bh=900-by,g=ease(q,.74,.82);if(g>.01){R(0,by+(1-g)*bh,1590,bh,'#1f3a34');A(ease(q,.8,.86),()=>{const y=by+bh/2,run=out(q,.79,.9);[['차변 합계',DR,ph?40:60],['대변 합계',CR,ph?830:850]].forEach(([t,v,x])=>{T(t,x,y,ph?36:32,'#cfdcd4',500);T(fm(Math.round(v*run/1000)*1000),x+(ph?710:650),y,ph?70:70,'#fff',700,'right',P,-2)})})}
}
// ---------- 4. 재무제표
function scene4(ph,q){
  R(0,0,1590,900,'#0b0e13');
  const pl=ph?[['매출액',SALE],['매출원가',COST],['매출총이익',GP,1],['판매비와관리비',SGA],['소모품비',B.소모품비,2],['당기순이익',NI,3]]:[['매출액',SALE],['매출원가',COST],['매출총이익',GP,1],['판매비와관리비',SGA],...EXP.map(k=>[k,B[k],2]),['영업이익',NI,1],['당기순이익',NI,3]];
  const bs=ph?[['유동자산',CA],['비유동자산',B.비품],['자산총계',TA,1],['부채총계',TL],['자본총계',TE],['부채와 자본 총계',TL+TE,3]]:[['현금',B.현금,2],['보통예금',B.보통예금,2],['상품',B.상품,2],['부가세대급금',B.부가세대급금,2],['비품',B.비품,2],['자산총계',TA,1],['부채총계',TL],['자본금',-B.자본금],['이익잉여금',NI,4],['부채와 자본 총계',TL+TE,3]];
  const W=ph?750:706,H=ph?856:828,y0=ph?22:36,X=ph?[30,810]:[72,812],pos={};
  [['손익계산서','1월 1일부터 1월 31일까지',pl],['재무상태표','1월 31일 현재',bs]].forEach(([t,s,L],i)=>{const a=i?.3:-.2,g=i?out(q,a,a+.22):1,x=X[i],y=y0+(1-g)*920;if(g<.01)return;c.save();c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=40;R(x,y,W,H,'#fbfaf7');c.restore();
    const hy=ph?72:66,ty=ph?176:172,rh=(H-ty-(ph?26:34))/L.length,fs=ph?39:28,m=ph?34:48;T(t,x+W/2,y+hy,ph?60:46,INK,700,'center',SE,ph?6:8);T(s,x+W/2,y+hy+(ph?58:50),ph?29:22,GR,500,'center',SE);R(x+m,y+ty-4,W-m*2,4,INK);
    L.forEach(([k,v,f],j)=>{const b=(i?.52:.03)+j*(i?(ph?.055:.036):(ph?.07:.036)),u=k==='소모품비'?1:ease(q,b,b+.05),Y=y+ty+rh*(j+.5),hot=k==='소모품비',big=f===1||f===3;if(u<.01)return;pos[i+k]=[x,Y];A(u,()=>{T(k,x+m+(f===2&&!i?(ph?34:30):4),Y,fs,hot?OR:INK,big||hot?700:500);if(hot){mark('e',x+W-m-4,Y,fs);if(hide==='e')return}T(fm(Math.round(v*u/1000)*1000),x+W-m-4,Y,big?fs*1.1:fs,hot?OR:INK,big||hot?700:500,'right',P,-.5)});R(x+m,y+ty+rh*(j+1)-1,(W-m*2)*u,f===1||f===3?3:1.5,f===1||f===3?INK:'#d5d1c8')})});
  // 순이익이 자본으로 이어진다
  const p1=pos['0당기순이익'],p2=pos['1이익잉여금'];if(p1&&p2){const l=ease(q,.9,.98),x1=p1[0]+W-(ph?0:0),x2=p2[0],mx=(x1+x2)/2;c.strokeStyle='#8fd6ff';c.lineWidth=4;const D=[[x1-40,p1[1]],[mx,p1[1]],[mx,p2[1]],[x2+40,p2[1]]];let tot=0;for(let j=1;j<4;j++)tot+=Math.abs(D[j][0]-D[j-1][0])+Math.abs(D[j][1]-D[j-1][1]);let left=tot*l;if(l>.01){c.beginPath();c.moveTo(...D[0]);for(let j=1;j<4&&left>0;j++){const d=Math.abs(D[j][0]-D[j-1][0])+Math.abs(D[j][1]-D[j-1][1]),t=Math.min(1,left/(d||1));c.lineTo(mix(D[j-1][0],D[j][0],t),mix(D[j-1][1],D[j][1],t));left-=d}c.stroke()}}
}
// 화면이 바뀌는 동안: 앞 화면은 왼쪽으로 나가고, 주황색 숫자는 다음 화면의 제자리로 간다
const SC=[scene1,scene2,scene3,scene4],OUT=['a','c','D'],IN=['b','d','e'],WAY=[[['a','b']],[['c0','d0'],['c1','d1']],[['d0','e']]];
function swap(ph,i,t){const e=t*t*(3-2*t);c.save();c.translate(-1590*e,0);hide=OUT[i];SC[i](ph,1);c.restore();c.save();c.translate(1590*(1-e),0);hide=IN[i];SC[i+1](ph,0);c.restore();hide='';
 WAY[i].forEach(([a,b],k)=>{const f=M[a],g=M[b],y=mix(f[1],g[1],e)-Math.sin(Math.PI*t)*46,z=mix(f[2],g[2],e);T('30,000',mix(f[0],g[0],e),y,z,i===0&&t<.5?'#ff6a4a':OR,800,'right',P,-z*.03)})}
function draw(ctx,ph,p){c=ctx;c.save();c.beginPath();c.rect(0,0,1590,900);c.clip();let i=Math.min(3,p|0);const f=p-i;
 if(i<3&&f>=.97)swap(ph,i,(f-.97)/.17);else if(i&&i<4&&f<.14&&p<4)swap(ph,i-1,(f+.03)/.17);else SC[i](ph,p>=4?1:i?Math.max(0,(f-.14)/(i<3?.81:.84)):Math.min(1,f/.95));c.restore()}
const still=ctx=>{c=ctx;c.save();SC[1](0,1);c.restore()};
const pin=(i,p)=>{const on=[170,1572,40,1518][i],off=i%2?1584:6;return[i===3?on:mix(on,off,ease(p,i+.98,i+1.1))]};
return{draw,still,pin,lin,ease,data:{B,DR,CR,SALE,GP,SGA,NI,TA,TL,TE,CA}}})();
