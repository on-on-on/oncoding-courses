{
// 취업안내: 자격증별로 묶은 공고 명단
const ROLE={'세무법인티유부산진':'세무법인 신입 직원','세무사최종화세무회계사무소':'회계사무원','세무회계 정도':'세무회계 직원','현대아이엠':'경리회계 사원','미성종합물산':'영업관리','유니포트':'총무 · 일반 사무','비씨앤텍':'사무관리 · 사무보조','씨스카이푸드':'수발주 담당','한국석고':'경리 · 행정','매일산업':'총무 · 경리','성림글로벌':'회계 · 세무 · 재무 신입','에스더블유그레이팅':'경리 · 총무','항도에스티':'수출입 통관 담당','보림로지스틱스부산냉장':'입출고 · 재고관리','준서':'사무직 (AI 활용, 서류)','성원화학상사':'사무직','동남이에이':'사무관리','디에이치오토메이션':'영업관리 · 지원'};
const G=[['회계 · 세무',/전산회계 ?1급|전산세무 ?2급/,'전산회계 1급 · 전산세무 2급','https://oncoding.oncoding.co.kr/acc/index.html'],['컴퓨터활용능력',/컴퓨터활용능력/,'컴퓨터활용능력 자격증','https://oncoding.oncoding.co.kr/comhwal/index.html'],['엑셀 활용',/엑셀/,'엑셀 활용 능력','https://oncoding.oncoding.co.kr/comhwal/index.html'],['그 밖의 회계직','회계·세무','자격 조건은 공고마다 다름'],['그 밖의 사무직','사무','자격 조건은 공고마다 다름']];
const need=j=>[...(j.required||[]),...(j.certs||[])].join(' '),open=j=>!j.deadline||df(j.deadline)>3,role=j=>esc(j.role||ROLE[j.company]||j.title.replace(/^\[.*?\]\s*/,'').replace(/\s*\([^)]{8,}\)/,''));
function load(){
 const x=day(DATA.jobDate);$('#jd').textContent=`${x.getFullYear()}년 ${x.getMonth()+1}월 ${x.getDate()}일에 고른 공고`;let id=0;
 $('#jl').innerHTML=G.map(([t,re,sub,href])=>{
  const L=DATA.jobs.filter(j=>open(j)&&(typeof re==='string'?j.cat===re&&!G.some(g=>g[1].test&&g[1].test(need(j))):re.test(need(j)))).sort((a,b)=>/강서구/.test(b.loc)-/강서구/.test(a.loc));if(!L.length)return'';
  const etc=typeof re==='string',must=!etc&&L.every(j=>re.test((j.required||[]).join(' ')));
  return`<section class="g"><div><h2>${t}</h2><p>${etc?sub:sub+(must?' 필수':' 우대')}</p>${etc?'':`<a href="${href}" target="_blank" rel="noopener">과정 보기 ${ARROW}</a>`}</div><ul>${L.map(j=>{const i=id++,ce=(j.certs||[]).filter(c=>!/운전/.test(c)),n=j.deadline?df(j.deadline):null,row=(t,v,h)=>v?`<div><dt>${t}</dt><dd${h?' class="h"':''}>${esc(v)}</dd></div>`:'';
   return`<li><button class="ln" aria-expanded="false" aria-controls="b${i}"><b>${role(j)}</b><span class="lo">${esc(j.loc)}</span><span class="pa">${esc(j.pay).replace('만~','만 ~ ')}</span><span class="dl${n!==null&&n<=7?' hot':''}">${n===null?'상시 채용':`마감 D-${n}`}</span><i class="pm"></i></button><div class="bx" id="b${i}"><div class="mr"><dl>${row('회사',j.company)}${row('업무',(j.desc||'').split(' · ')[0])}${row('우대',ce.join(', '),1)}${row('필수',(j.required||[]).join(', '),1)}${row('형태',j.type)}${row('조건',j.cond)}</dl><a class="btn" href="${web(j.url)}" target="_blank" rel="noopener">원문 보기 ${ARROW}</a></div></div></li>`}).join('')}</ul></section>`}).join('')||'<p class="none">새 공고는 매주 골라 올립니다.</p>';
}
$('#jl').addEventListener('click',e=>{const b=e.target.closest('.ln');if(!b)return;const li=b.parentNode,o=!li.classList.contains('o');li.classList.toggle('o',o);b.ariaExpanded=o});
load();fonts(['600 20px Pretendard']).then(()=>window.ready=1);fresh('jobs').then(ok=>ok&&load());
}
