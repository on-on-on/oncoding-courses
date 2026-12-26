// 세 페이지가 같이 쓰는 것: 날짜 계산, 최신 자료 불러오기, 메뉴, 링크
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const web=u=>/^https:\/\//.test(u)?esc(u):'#';
// 오늘은 한국 날짜
const TODAY=window.TODAY||new Date(Date.now()+324e5).toISOString().slice(0,10);
const day=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)},df=s=>Math.round((day(s)-day(TODAY))/864e5);
const md=s=>{const x=day(s);return x.getMonth()+1+'.'+String(x.getDate()).padStart(2,'0')},wd=s=>'일월화수목금토'[day(s).getDay()];
const ARROW='<svg class="ic" aria-hidden="true"><use href="#arr"/></svg>';
// 공개 자료를 읽을 수 있으면 최신으로 바꾼다. 못 읽으면(미리보기 등) data.js 그대로
async function fresh(kind){
 if(/claude/.test(location.hostname)||self.origin==='null'||window.TODAY)return false;
 const U={courses:'oncoding-courses/main/courses.json',exams:'exam/main/exams.json',jobs:'job/main/briefings.json'}[kind];
 try{
  const r=await fetch('https://raw.githubusercontent.com/on-on-on/'+U,{signal:AbortSignal.timeout(4000),cache:'no-cache'}),d=await r.json();
  if(kind==='courses'){if(!Array.isArray(d.courses))return false;DATA.courses=d.courses}
  if(kind==='exams'){const k=e=>e.cat+e.exam+e.round,m=new Map(DATA.exams.map(e=>[k(e),e]));(d.exams||[]).forEach(e=>e.cat&&e.exam&&m.set(k(e),e));DATA.exams=[...m.values()]}
  if(kind==='jobs'){const w=Object.keys(d).filter(k=>/^\d{4}-\d\d-\d\d$/.test(k)).sort().at(-1);if(!w||w<=DATA.jobDate)return false;DATA.jobDate=w;DATA.jobs=d[w].jobs}
  return true;
 }catch(e){return false}
}
// ---------- 메뉴와 위 버튼 색
const mb=$('#mb'),mn=$('#menu'),hr=$('.hr');
const hue=()=>{const l=$('#after'),y=hr.getBoundingClientRect().top+22,r=l&&l.getBoundingClientRect();hr.classList.toggle('day',!!l&&!mn.classList.contains('o')&&r.top<=y&&r.bottom>y)};
const menu=o=>{mn.classList.toggle('o',o);hue();mb.ariaExpanded=o;mb.lastElementChild.textContent=o?'닫기':'메뉴'};
mb.addEventListener('click',()=>menu(!mn.classList.contains('o')));
mn.addEventListener('click',e=>e.target.closest('a')&&menu(false));
addEventListener('keydown',e=>e.key==='Escape'&&menu(false));
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#menu,.hr'))menu(false)});
addEventListener('scroll',hue,{passive:true});addEventListener('resize',hue);hue();
const cap=$("#cap")||{style:{}},shade=()=>{cap.style.opacity=Math.min(1,scrollY/160)};addEventListener('scroll',shade,{passive:true});shade();
// 들어오는 순간에는 버튼 색이나 장면이 처음 모양에서 미끄러지지 않게 전환을 잠깐 멈춘다
const html=document.documentElement;html.classList.add('hold');
const calm=new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>{html.classList.remove('hold');r()})));
// 직접 스크롤하기 전(뒤로 가기, 새로고침으로 보던 자리에 돌아왔을 때)에는 장면을 훑지 않고 그 자리로 바로 간다
let moved=false;['wheel','touchstart','keydown','pointerdown'].forEach(e=>addEventListener(e,()=>moved=true,{passive:true,once:true}));
const photo=u=>Promise.race([new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=u}),new Promise(r=>setTimeout(r,4000))]);
const fonts=l=>Promise.race([Promise.all(l.map(x=>document.fonts.load(x,'가1손'))),new Promise(r=>setTimeout(r,2500))]);
// 모래가 걷혀 화면이 보일 때까지는 움직임을 시작하지 않는다
const veiled=()=>{try{if(window.Sand&&Sand.on)return true;if(parent!==window){if(frameElement&&frameElement.style.visibility==='hidden')return true;if(parent.Sand&&parent.Sand.on)return true}}catch(e){}return false};
const shown=new Promise(r=>{const a=Date.now(),f=()=>!veiled()||Date.now()-a>14000?r():setTimeout(f,60);f()});
// 모래로 넘어오고 넘어가기: 다른 안내 페이지와 같은 방식
if(window.Sand){
 if(Sand.on)Promise.race([document.fonts.load('600 60px Pretendard',$('h1').textContent),new Promise(r=>setTimeout(r,1500))]).then(()=>requestAnimationFrame(()=>{if(scrollY>40)return Sand.fade();const h=$('h1');h.style.color='#f4f6f8';const q=Sand.glyphs(h);h.style.color='';Sand.gather(q,{ms:950,amp:60})}));
 // 과정·공고 목록은 자료를 새로 읽으면 다시 그려지므로 문서 전체에서 받는다
 document.addEventListener('click',e=>{const a=e.target.closest('a[href^="../"]');if(!a||!Sand.plain(e))return;const h=a.getAttribute('href'),home=h.startsWith('../index.html');let up=null;
  try{up=parent!==window&&(home?parent.__back:parent.__go)}catch(e){}
  if(up){e.preventDefault();home?up(a.hash.slice(1)):up(h.split('/')[1],a.hash);return}
  if(home&&!Sand.can())return;e.preventDefault();Sand.leave(Sand.texts(document.body),()=>location.href=a.href)});
}
