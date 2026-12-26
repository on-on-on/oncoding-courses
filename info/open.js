{
// 개강안내: 모니터는 자리를 지키고 과정 줄이 지나간다. 화면 속도 줄과 같이 넘어가고, 도착하면 그 과정의 작업이 진행된다
const CAM={w:{src:'../info/desk_fw.jpg',w:2560,h:1440,m:[[.7840550,.0295093,656.67627],[0,.7964917,75.602097],[0,2.3054152e-5,1]]},p:{src:'../info/desk_fp.jpg',w:1260,h:2730,m:[[.7350847,.0236266,45.607609],[0,.7675577,575.996033],[0,3.7502552e-5,1]]}};
const cv=$('#sheet'),ctx=cv.getContext('2d'),desk=$('#desk'),root=document.documentElement.style,cost='https://www.work24.go.kr/hr/a/a/3100/selectTracseDetl.do';
let C=[],R=[],SC=[],ph=false,RH=1,LEAD=0,q=0,on=-1,key='';
const url=c=>`${cost}?tracseId=${encodeURIComponent(c.id)}&tracseTme=${encodeURIComponent(c.tme)}&crseTracseSe=C0061&trainstCstmrId=${DATA.inst}`;
// ---------- 과정마다 모니터에 띄울 화면. draw(p), from: 시작할 때 이미 되어 있는 만큼, sec: 끝까지 걸리는 시간
const off=document.createElement('canvas');
function both(p){ // 필기·실기: 왼쪽 필기 문항, 오른쪽 실기 엑셀
 const c=ctx,k=cv.width/1590,W=ph?1010:940,sx=ph?66:80;
 if(off.width!==cv.width){off.width=cv.width;off.height=cv.height}
 const o=off.getContext('2d');o.setTransform(k,0,0,k,0,0);o.fillStyle='#0a0d12';o.fillRect(0,0,1590,900);Sheet.draw(o,ph,p);
 c.drawImage(off,sx*k,0,(1590-W)*k,900*k,W,0,1590-W,900);
 c.fillStyle='#f6f7f9';c.fillRect(0,0,W,900);
 const t=(s,x,y,z,w,col)=>{c.font=`${w} ${z}px Pretendard`;c.fillStyle=col;c.textBaseline='middle';c.textAlign='left';c.letterSpacing=-z*.02+'px';c.fillText(s,x,y);c.letterSpacing='0px'};
 const m=ph?1.2:1,X=ph?56:58,pick=smooth(2.5,2.8,p);
 t('필기 CBT',X,66*m,27*m,600,'#59616c');c.fillStyle='#0d0f14';c.fillRect(X,102*m,W-X*2,2.5);
 t('Windows 11에서 새 프린터를',X,160*m,38*m,600,'#0d0f14');t('추가하는 메뉴 경로로 옳은 것은?',X,212*m,38*m,600,'#0d0f14');
 ['Bluetooth 및 장치','장치','개인 정보 및 보안','앱'].forEach((a,i)=>{const h=ph?122:128,y=(ph?320:290)+i*(ph?138:144);
  c.lineWidth=2;c.fillStyle='#fff';c.strokeStyle='#d3d8de';c.beginPath();c.roundRect(X,y,W-X*2,h,6);c.fill();c.stroke();
  if(!i&&pick>0){c.save();c.beginPath();c.roundRect(X,y,W-X*2,h,6);c.clip();c.fillStyle='#0d0f14';c.fillRect(X,y,(W-X*2)*pick,h);c.restore()}
  const l=!i&&pick>.5;t(String(i+1),X+30,y+h/2,30*m,600,l?'#ff5a3c':'#59616c');t('설정  →  '+a,X+80,y+h/2,31*m,500,l?'#fff':'#0d0f14')});
}
const plain=p=>{ctx.fillStyle='#0a0d12';ctx.fillRect(0,0,1590,900);ctx.font='600 54px Pretendard';ctx.fillStyle='#f4f6f8';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(C[Math.max(0,on)]?.name||'',795,450)};
const kind=n=>/한글|파워포인트|ITQ/.test(n)?{draw:p=>Suite.draw(ctx,ph,p),from:2.25,sec:3.2}:/전산|회계|세무/.test(n)?{draw:p=>Flow.draw(ctx,ph,p),from:1.3,sec:6,hold:[1.97,2.95]}:/필기/.test(n)?{draw:both,from:1.1,sec:4.2}:/컴퓨터활용|엑셀/.test(n)?{draw:p=>Sheet.draw(ctx,ph,p),from:1.1,sec:4.6}:{draw:plain,from:4,sec:1};
// ---------- 상시모집: 한 줄이 자리를 지키고, 내리는 만큼 여섯 과정이 넘어간다
let art=false;const dark=()=>{ctx.fillStyle='#0a0d12';ctx.fillRect(0,0,1590,900)},wait=f=>p=>art?f(p):dark();
const PM=[
 {n:'컴퓨터활용능력',s:'2급 필기 · 실기',k:'comhwal',draw:p=>Sheet.draw(ctx,ph,p),from:1.1,sec:4.6},
 {n:'ITQ',s:'한글 · 엑셀 · 파워포인트',k:'itq',draw:p=>Suite.draw(ctx,ph,p),from:2.25,sec:3.2},
 {n:'코딩',s:'엔트리 · 파이썬 · C언어',k:'code',draw:wait(p=>Road.draw(ctx,ph,p)),from:3.24,sec:3.4},
 {n:'AI 활용',s:'문서 · 자료 · 이미지',k:'ai',draw:wait(p=>Talk.draw(ctx,ph,p)),from:3.4,sec:3},
 {n:'디자인',s:'GTQ · GTQi',k:'design',draw:wait(p=>Gtq.draw(ctx,ph,p)),from:2.2,to:2.88,sec:3.2},
 {n:'캐드',s:'2D 도면 · CAT 2급',k:'cad',draw:wait(p=>Cad.draw(ctx,ph,p)),from:2.5,sec:4.4}];
let HOLD=0,STEP=1,OVER=0,LI=[];
// ---------- 과정 줄
// 수료한 뒤 가장 가까운 시험
const after=c=>{const n=c.name,k=/한글|ITQ/.test(n)?'ITQ':/전산|회계|세무/.test(n)?'전산회계·세무':/컴퓨터활용/.test(n)?'any':'';if(k==='any')return'수료 후 시험 <b>상시검정</b>';const e=k&&DATA.exams.filter(e=>e.cat===k&&e.exam>c.end).sort((a,b)=>a.exam<b.exam?-1:1)[0];return e?`수료 후 시험 <b>${md(e.exam)} ${wd(e.exam)}</b>`:''};
function rows(){
 C=DATA.courses.filter(c=>c.start&&df(c.start)>=0).sort((a,b)=>a.start<b.start?-1:1);
 const k=JSON.stringify([C,C.map(after)]);if(k===key)return;key=k;SC=[...C.map(c=>kind(c.name)),...PM].map(s=>({to:4,...s}));SC.forEach(s=>s.p=still?s.to:s.from);
 $('#rows').innerHTML=C.map(c=>{const n=df(c.start);return `<article class="r"><i class="rl"></i><i class="rr"></i><div class="L"><div class="dt">${md(c.start)}</div><div class="bd"><span class="${n<=7?'hot':''}">${n?`개강 D-${n}`:'오늘 개강'}</span><span>${esc(c.slot)}</span></div><h2 class="nm">${esc(c.name).replace('능력 ','능력<br class="w"> ').replaceAll('·',' · ')}</h2><p class="sb">${esc(c.sub).replace('+','·')}</p><p class="af">${after(c)}</p></div><div class="G"><div><span class="lb">훈련기간</span><b class="vl">${md(c.start)} ~ ${md(c.end)}</b><span class="sm">${esc(c.days)}일, 총 ${esc(c.hours)}시간</span></div><div><span class="lb">수업시간</span><b class="vl">${esc(c.time).replace(' – ',' ~ ')}</b><span class="sm">${esc(c.dow).replace('–','~')}</span></div><a class="btn" href="${esc(url(c))}" target="_blank" rel="noopener">고용24에서 신청 ${ARROW}</a></div></article>`}).join('');
 $('#rows').insertAdjacentHTML('beforeend',`<div class="pmw" id="always"><article class="r pm"><i class="rl"></i><i class="rr"></i><div class="L"><div class="dt">상시모집</div><div class="bd"><span>일반과정</span><span>개인별 진도</span></div><h2 class="nm">상담 후 일정을<br class="w"> 조율해 시작합니다</h2>${C.length?'':'<p class="af">지금 모집 중인 국비과정이 없습니다. 다음 개강일은 학원으로 문의하시기 바랍니다.</p>'}</div><div class="G"><ul class="pl">${PM.map(m=>`<li><a href="https://oncoding.oncoding.co.kr/${m.k}/index.html" target="_blank" rel="noopener">${m.n}<span>${m.s}</span></a></li>`).join('')}</ul><a class="btn" href="https://talk.naver.com/w4dam6" target="_blank" rel="noopener">네이버 톡톡 문의 ${ARROW}</a></div></article></div>`);
 LI=$$('.pl li');
 R=$$('.r');on=-1;
}
// ---------- 배치
function layout(){
 const vw=document.documentElement.clientWidth,vh=$('#stage').clientHeight||innerHeight;ph=vw<900;
 const flat=innerHeight<560;$('#list').className=flat?'flat':'';const cam=ph?CAM.p:CAM.w,m=cam.m;
 const W=ph?Math.min(vw,vh*.62):Math.min(vw*.985,vh*1.8),s=W/cam.w,at=(x,y)=>{const d=m[2][1]*y+1;return[(m[0][0]*x+m[0][1]*y+m[0][2])/d*s,(m[1][1]*y+m[1][2])/d*s]};
 const L=ph?(vw-W)/2:vw/2+22-at(795,450)[0],mh=at(0,900)[1]-at(0,0)[1],AX=ph?146:vh*.55-mh/2,T=AX-at(0,0)[1],H=cam.h*s;
 if(!desk.src.endsWith(cam.src))desk.src=cam.src;
 desk.style.cssText=`left:${L}px;top:${T}px;width:${W}px;height:${H}px`;
 const a=i=>[m[0][i]*s+L*m[2][i],m[1][i]*s+T*m[2][i],m[2][i]],[c0,c1,c2]=[a(0),a(1),a(2)];
 cv.style.width='1590px';cv.style.height='900px';cv.style.transform=`matrix3d(${c0[0]},${c0[1]},0,${c0[2]},${c1[0]},${c1[1]},0,${c1[2]},0,0,1,0,${c2[0]},${c2[1]},0,${c2[2]})`;
 const ml=at(0,450)[0]+L,mr=at(1590,450)[0]+L,mb=AX+mh,k=clamp((mr-ml)/1590*Math.min(devicePixelRatio||1,3)*1.08,.4,1.6);
 cv.width=Math.round(1590*k);cv.height=Math.round(900*k);
 root.setProperty('--ml',ml+'px');root.setProperty('--mr',mr+16+'px');
 const li=$('#light').style,vg=$('#vig').style;vg.cssText=`top:${mb+(ph?0:8)}px`;
 if(ph){li.webkitMask=li.mask='none';vg.background='linear-gradient(rgba(2,2,2,0) 10px,#020202 108px)';vg.bottom='auto';vg.height='110px';desk.style.clipPath=`inset(0 0 ${H-(mb-T)-108}px 0)`;$('#stage').style.background=`linear-gradient(#020202 ${mb+108}px,rgba(2,2,2,0) 0)`;if(vw>W+4)li.webkitMask=li.mask=`linear-gradient(90deg,#0000 ${L}px,#000 ${L+W*.05}px,#000 ${L+W*.95}px,#0000 ${L+W}px)`}
 else{li.webkitMask=li.mask=`linear-gradient(90deg,#0000 ${ml-18}px,#000 ${ml-6}px,#000 ${mr+6}px,#0000 ${mr+18}px)`;$('#stage').style.background='none';vg.background=`linear-gradient(90deg,#020202 ${ml+20}px,rgba(2,2,2,0) ${ml+230}px,rgba(2,2,2,0) ${mr-230}px,#020202 ${mr-20}px),linear-gradient(rgba(2,2,2,0) 60px,#020202 ${Math.min(vh-mb+30,300)}px)`}
 RH=ph?332:Math.max(mh*.98,300);LEAD=ph?70:0;root.setProperty('--rh',RH+'px');const PH=ph?(C.length?450:510):RH;STEP=ph?230:Math.min(RH*.7,360);root.setProperty('--pmh',PH+'px');
 const t0=flat?(ph?150:210):ph?mb+108:AX+mh*.06;root.setProperty('--t0',t0+'px');OVER=ph&&!flat?Math.max(0,t0-LEAD+PH-74-vh):0;HOLD=flat?0:STEP*(PM.length-1)+OVER;root.setProperty('--hold',HOLD+'px');root.setProperty('--pt',t0-LEAD-OVER+'px'); // 낮은 폰에서는 줄이 조금 더 올라와 목록이 다 보이는 자리에서 멈춘다
$('#rows').style.paddingTop=t0+'px';$('#flow').style.paddingBottom=(ph?Math.max(40,vh-t0-PH+70):Math.max(0,vh-t0-PH))+'px';
 dirty=true;hue();
}
const pos=()=>{const n=C.length,y=scrollY-LEAD-n*RH;return y>0?n+(HOLD?clamp((y-OVER)/STEP,0,PM.length-1):0):clamp(LEAD&&scrollY<LEAD?scrollY/(RH+LEAD):(scrollY-LEAD)/RH,0,n)};
const spot=h=>h==='#always'?LEAD+C.length*RH:0;
// ---------- 매 화면
let t0=0,dirty=true,ready=false,up=false;shown.then(()=>up=true);
function tick(t){
 const dt=Math.min(.05,(t-t0)/1000);t0=t;requestAnimationFrame(tick);
 if(scrollY>$('#list').offsetHeight)return;
 const want=pos();q=still||!moved||Math.abs(want-q)<.0006?want:q+(want-q)*(1-Math.exp(-dt*13));
 const n=C.length,near=Math.round(q),qr=Math.min(q,n);if(near!==on){on=near;R.forEach((e,j)=>e.classList.toggle('on',j===Math.min(near,n)));LI.forEach((e,j)=>e.classList.toggle('now',j===Math.max(0,near-n)));dirty=true}
 R.forEach((e,j)=>{const o=(.3+.7*(1-smooth(.3,.72,Math.abs(j-qr)))).toFixed(3);if(e.dataset.o!==o){e.dataset.o=o;e.style.opacity=o}});
 // 화면은 도착 직전까지 머물다가 줄과 함께 위로 넘어간다
 const i=Math.floor(q),s=i+smooth(.24,.76,q-i),a=Math.floor(s),f=s-a;
 const cur=SC[near];if(ready&&up&&cur.p<cur.to&&(art||near<n+2)&&Math.abs(s-near)<.2){ // 전표와 원장은 다 채운 뒤 읽을 틈을 두고 넘어간다
  if(cur.hold&&cur.p>=cur.hold[0]){cur.w=(cur.w||0)+dt;if(cur.w>1.1){cur.hold=cur.hold.slice(1);if(!cur.hold.length)cur.hold=null;cur.w=0}}
  else cur.p=Math.min(cur.to,cur.p+dt*(cur.to-cur.from)/cur.sec);dirty=true}
 if(f!==last){last=f;dirty=true}
 if(!dirty)return;dirty=false;
 const k=cv.width/1590;ctx.setTransform(k,0,0,k,0,0);
 const put=(n,y)=>{if(!SC[n])return;ctx.save();ctx.translate(0,y);ctx.beginPath();ctx.rect(0,0,1590,900);ctx.clip();ctx.fillStyle='#0a0d12';ctx.fillRect(0,0,1590,900);SC[n].draw(SC[n].p);ctx.restore()};
 if(f<.002)put(a,0);else{put(a,-f*900);put(a+1,(1-f)*900)}
}
let last=-1;
rows();layout();
let w0=0,h0=0;new ResizeObserver(()=>{const w=innerWidth,h=$('#stage').clientHeight;if(w===w0&&Math.abs(h-h0)<2)return;w0=w;h0=h;layout()}).observe($('#stage'));
fonts(['600 20px Pretendard','500 20px Mono','500 20px Doc','700 20px Doc','500 20px DocA','700 20px DocA']).then(()=>Promise.all([photo(desk.src),calm])).then(()=>{ready=true;dirty=true;$('#light').classList.add('lit');window.ready=1;return Promise.all([Gtq.load(),Talk.load(),Cad.load(),Road.ready])}).then(()=>{art=true;dirty=true;window.art=1});
if(location.hash==='#always')scrollTo({top:spot('#always'),behavior:'instant'});
requestAnimationFrame(tick);
Promise.all([fresh('courses'),fresh('exams')]).then(o=>{if(o.some(Boolean)){rows();layout()}});
window.go=n=>{moved=true;scrollTo(0,n<=C.length?n*RH+(LEAD&&n?LEAD:0):LEAD+C.length*RH+OVER+(n-C.length)*STEP)};
}
