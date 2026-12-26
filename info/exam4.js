{
// 시험 일정: 종이 한 장 위에 자격증 네 줄. 같은 날짜 축에 접수(막대), 시험(자석), 발표(고리)를 놓는다
const CAT=['GTQ','전산회계·세무','컴퓨터활용능력','ITQ'],ORG={ITQ:'한국생산성본부',GTQ:'한국생산성본부','전산회계·세무':'한국세무사회','컴퓨터활용능력':'대한상공회의소'},CO={ITQ:'https://oncoding.oncoding.co.kr/itq/index.html',GTQ:'https://oncoding.oncoding.co.kr/design/index.html','전산회계·세무':'https://oncoding.oncoding.co.kr/acc/index.html','컴퓨터활용능력':'https://oncoding.oncoding.co.kr/comhwal/index.html'};
// 상시검정: 새해 접수와 첫 시험 날짜만 적어 둔다
const CH={cat:'컴퓨터활용능력',name:'컴퓨터활용능력',round:'상시검정',regStart:'2027-01-04',exam:'2027-01-08',url:'https://license.korcham.net',any:1};
const nm=e=>esc(e.name).replace('·',' · '),FROM=-5,DAYS=78,ax=$('#ax');let cat='전체',all=false,EV=[];
const X=n=>clamp((n-FROM)/DAYS*100,0,100);
// 막대는 양 끝을 그대로 두고 가운데만 늘려 한 장으로 그린다
const BAR=new Image();BAR.onload=()=>draw();BAR.src='../info/p_bar.png';
function draw(L){if(!BAR.naturalWidth)return;(L||$$('#ax .br')).forEach(c=>{if(!(+c.dataset.w>1))return;const d=Math.max(2,Math.min(3,devicePixelRatio)),k=+c.dataset.k*d,w=Math.round(+c.dataset.w*d),h=Math.round(1.6*k),q=k/240,l=Math.round(150*q),r=Math.round(170*q),g=c.getContext('2d');c.width=w;c.height=h;c.style.width=w/d+'px';c.style.height=h/d+'px';g.imageSmoothingQuality='high';g.drawImage(BAR,0,0,150,384,0,0,l,h);g.drawImage(BAR,150,0,1600,384,l,0,w-l-r,h);g.drawImage(BAR,1750,0,170,384,w-r,0,r,h)})}
function plan(){
 const E=DATA.exams,ph=innerWidth<900,N=[...['GTQ','전산회계·세무','ITQ'].map(c=>E.filter(e=>e.cat===c&&df(e.regEnd)>=0).sort((a,b)=>a.regEnd<b.regEnd?-1:1)[0]).filter(Boolean),CH].sort((a,b)=>a.regStart<b.regStart?-1:1);
 const t=day(TODAY),M=[];for(let i=0;i<4;i++){const d=new Date(t.getFullYear(),t.getMonth()+i,1),n=Math.round((d-t)/864e5);if(n<FROM+DAYS-4)M.push([Math.max(n,FROM),d.getMonth()+1])}
 const k=innerWidth*(ph?.08333:.03528),W=ax.clientWidth,px=n=>X(n)/100*W;
 ax.innerHTML=M.map(m=>`<div class="mk" style="left:${X(m[0])}%">${m[1]}월</div>`).join('')+N.map((e,i)=>{
  const a=df(e.regStart),b=e.any?FROM+DAYS:df(e.regEnd)+1,x=df(e.exam),r=e.any?0:df(e.result),op=a<=0,z=e.any?0:df(e.regEnd),st=e.any&&op?'상시 접수':op?(z?`접수 마감 D-${z}`:'오늘 접수 마감'):`접수 시작 D-${a}`;
  const L0=px(a),L1=Math.max(px(b),L0+(ph?26:40)),pl=120/240*k,pr=120/240*k; // 그림 안에서 막대 앞뒤의 여백
  const span=e.any?`<small>접수</small>${md(e.regStart)}부터 상시`:`<small>접수</small>${md(e.regStart)} ~ ${md(e.regEnd)}`;
  // 이름표: 물건 바로 아래에 두되, 서로 닿으면 벌리고 종이 밖으로 나가지 않게 당긴다
  const w0=ph?112:e.any?190:172,w1=ph?56:112,G=ph?12:18,T=[[L0,span,w0]];
  if(e.any){if(x>0)T.push([L0+w0+G,`<small>시험</small>${md(e.exam)}부터`,ph?70:130])}
  else{T.push([px(x)-(ph?10:15),`<small>시험</small>${md(e.exam)} ${wd(e.exam)}`,w1]);if(r<FROM+DAYS)T.push([px(r)-7,`<small>발표</small>${md(e.result)} ${wd(e.result)}`,w1])}
  for(let n=T.length-1,lim=W;n>=0;n--){T[n][0]=Math.min(T[n][0],lim-T[n][2]);lim=T[n][0]-G}
  T[0][0]=Math.max(0,T[0][0]);for(let n=1;n<T.length;n++)T[n][0]=Math.max(T[n][0],T[n-1][0]+T[n-1][2]+G);
  const at=[L0,...(e.any?(x>0?[px(x)]:[]):[px(x),px(r)])],lb=T.map((t,n)=>`<span class="lb" data-x="${at[n]}" style="left:${t[0]}px">${t[1]}</span>`).join('');
  return`<article class="q" style="top:${(ph?5:7.4)+i*(ph?23.7:23.2)}%"><h2>${nm(e)}<small class="${op&&!e.any?'hot':''}">${st}${ph?'':' · '+esc(e.round)}</small></h2><div class="go"><a class="c" href="${CO[e.cat]}">과정 보기</a><a class="w0" href="${web(e.url)}" target="_blank" rel="noopener" aria-label="${ORG[e.cat]}에서 접수">접수 ${ARROW}</a></div><i class="ln0"></i>${M.filter(m=>{const p=px(m[0]),c=ph?14:26;return !(p>L0-6&&p<L1+8||Math.abs(p-px(x))<c||r&&Math.abs(p-px(r))<c)}).map(m=>`<i class="tk" style="left:${X(m[0])}%"></i>`).join('')}<canvas class="br" data-k="${k}" data-w="${L1-L0+pl+pr}" data-f="${L1-L0+pl+pr}" data-a="${L0}" data-b="${L1}" style="left:${L0-pl}px"></canvas>${x>=0&&x<FROM+DAYS?`<i class="sh" data-x="${px(x)}" style="left:${px(x)}px"></i><i class="dc" data-x="${px(x)}" style="left:${px(x)}px"></i>`:''}${!e.any&&r<FROM+DAYS?`<i class="rg" data-x="${px(r)}" style="left:${px(r)}px"></i>`:''}${lb}</article>`}).join('');
 draw();lay();
 EV=[];E.forEach(e=>EV.push({s:e.regStart,e,k:'g'},{s:e.exam,e,k:'x'},{s:e.result,e,k:'p'}));EV.push({s:CH.regStart,e:CH,k:'g'},{s:CH.exam,e:CH,k:'x'});EV=EV.filter(v=>v.s&&df(v.s)>=0).sort((a,b)=>a.s<b.s?-1:a.s>b.s?1:0);
}
// ---------- 놓이는 움직임: 날짜가 왼쪽에서 오른쪽으로 지나가고, 그 날짜에 닿은 것부터 종이에 놓인다
const SEC=2.5,FALL=.36,RUN=new Map();let raf=0;
const out=t=>1-Math.pow(1-t,3),inn=t=>t*t;
function pose(q,t){ // t: 이 줄이 시작된 뒤 지난 시간(초). Infinity면 다 놓인 모양
 const W=ax.clientWidth,hx=t===Infinity?1e6:W*1.04*(t/SEC),after=x=>t===Infinity?9:t-x/W/1.04*SEC;
 q.querySelectorAll('.br').forEach(c=>{const A=+c.dataset.a,B=+c.dataset.b,F=+c.dataset.f,k=+c.dataset.k,g=clamp((hx-A)/Math.max(1,B-A),0,1),w=g<=0?0:Math.max(F-(B-A)+Math.min(B-A,.2*k),F-(1-g)*(B-A));c.style.visibility=g>0?'visible':'hidden';if(g>0&&Math.abs(+c.dataset.w-w)>.4){c.dataset.w=w;draw([c])}});
 q.querySelectorAll('.dc').forEach(d=>{const u=clamp(after(+d.dataset.x)/FALL,0,1),h=1-inn(u),s=d.previousElementSibling,K=(innerWidth<900?26:34)*(+d.dataset.x<(innerWidth<900?115:300)?.42:1);d.style.visibility=s.style.visibility=u>0?'visible':'hidden';d.classList.toggle('up',u<1);d.style.transform=u<1?`translate(-50%,-50%) translate(${-h*K*.35}px,${-h*K}px) scale(${1+h*.34})`:'';s.style.opacity=u<1?.16+.5*(1-h):0;s.style.transform=`translate(-50%,-50%) translate(${h*K*.75}px,${h*K*.55}px) scale(${1+h*.16})`});
 q.querySelectorAll('.rg').forEach(d=>{const u=clamp(after(+d.dataset.x)/.3,0,1);d.style.transform=u<1?`translate(-50%,-50%) scale(${out(u)})`:''});
 q.querySelectorAll('.lb').forEach(d=>{const u=clamp((after(+d.dataset.x)-.12)/.32,0,1);d.style.opacity=u<1?out(u):'';d.style.transform=u<1?`translateY(${(1-out(u))*7}px)`:''});
 return t>=SEC+.6;
}
const seen=new IntersectionObserver(L=>L.forEach(v=>{const i=v.target.dataset.i;if(v.isIntersecting&&!RUN.has(i)){RUN.set(i,performance.now());tick()}}),{threshold:.55});
function tick(){cancelAnimationFrame(raf);raf=requestAnimationFrame(now=>{let go=false;$$('#ax .q').forEach(q=>{const a=RUN.get(q.dataset.i);if(a===undefined||a===1)return;if(pose(q,Math.max(0,(now-a)/1000))){pose(q,Infinity);RUN.set(q.dataset.i,1)}else go=true});if(go)tick()})}
function lay(){seen.disconnect();$$('#ax .q').forEach((q,i)=>{q.dataset.i=i;const a=RUN.get(''+i);if(still||a===1)return;pose(q,a===undefined?0:Math.max(0,(performance.now()-a)/1000));if(window.ready)seen.observe(q)});if(window.ready)tick()}
$('#tabs').innerHTML=['전체',...CAT].map(t=>`<button data-c="${t}">${t.replace('·',' · ')}</button>`).join('');
function list(){
 $$('#tabs button').forEach(b=>b.ariaPressed=b.dataset.c===cat);
 // 전체에서는 접수와 시험만. 발표는 자격증을 골랐을 때 함께 보인다
 const M={};EV.filter(v=>cat==='전체'?v.k!=='p':v.e.cat===cat).forEach(v=>(M[v.s.slice(0,7)]=M[v.s.slice(0,7)]||[]).push(v));
 const K=Object.keys(M),show=all?K:K.slice(0,2);
 $('#ms').innerHTML=show.map(m=>`<section class="mo"><h3 class="m">${+m.slice(5)}<small>월</small></h3><ul>${M[m].map(({s,e,k})=>`<li class="${k}"><span class="d">${md(s)}<em>${wd(s)}</em></span><b>${nm(e)}<small>${esc(e.round)}</small></b><span class="k">${k==='g'?(e.any?'접수 시작':`접수 ${md(e.regStart)} ~ ${md(e.regEnd)}`):k==='x'?(e.any?'시험 시작':'시험'):'발표'}</span></li>`).join('')}</ul></section>`).join('');
 $('#more').hidden=K.length<=show.length;
}
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){cat=b.dataset.c;all=false;list()}});
$('#more').addEventListener('click',()=>{all=true;list()});
const go=()=>{plan();list()};go();let vw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==vw){vw=innerWidth;plan()}});Promise.all([fonts(['600 20px Pretendard']),photo('../info/'+(innerWidth<900?'paper_p.jpg':'paper_w.jpg')),photo('../info/p_disc.png'),photo('../info/p_bar.png'),shown]).then(()=>{window.ready=1;$('#plan').classList.add('on');plan()});fresh('exams').then(ok=>ok&&go());
}
