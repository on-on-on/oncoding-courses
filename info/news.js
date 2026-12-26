{
// 새 소식: 소식 저장소(news.json)와 카드 그림을 그대로 읽는다. 못 읽으면 옆에 둔 사본을 쓴다
const RAW='https://raw.githubusercontent.com/on-on-on/news/main/',nw=$('#nw');
async function get(){if(!/claude/.test(location.hostname)&&self.origin!=='null')try{const r=await fetch(RAW+'news.json',{signal:AbortSignal.timeout(4000),cache:'no-cache'});if(r.ok)return[await r.json(),RAW]}catch(e){}return null}
get().then(v=>{if(!v){nw.innerHTML='<p style="padding:0 var(--x);color:var(--mut)">소식을 불러오지 못했습니다. 잠시 뒤 다시 열어 주시기 바랍니다.</p>';return}const[d,base]=v;
 nw.innerHTML=d.issues.map(i=>`<article class="is"><div class="ih"><div><h2>${esc(i.title)}</h2><p>${esc(i.date)}</p></div><div class="ar"><span></span><button aria-label="앞 카드">${ARROW}</button><button aria-label="다음 카드">${ARROW}</button></div></div><div class="cs" tabindex="0" aria-label="${esc(i.title)} 카드">${i.cards.map((c,n)=>`<img src="${esc(base+i.dir+'/'+c.file)}" alt="${esc(c.alt)}" width="1080" height="1350"${n>3?' loading="lazy"':''}>`).join('')}</div>${i.sources?`<details class="so"><summary>출처 원문</summary><ul>${i.sources.map(s=>`<li>${esc(s.name)}: ${s.url?`<a href="${web(s.url)}" target="_blank" rel="noopener">${esc(s.src)}</a>`:esc(s.src)}</li>`).join('')}</ul></details>`:''}</article>`).join('');
 $$('.is').forEach(a=>{const c=a.querySelector('.cs'),[p,n]=a.querySelectorAll('button'),t=a.querySelector('.ar span'),N=c.children.length,step=()=>c.children[1].offsetLeft-c.children[0].offsetLeft,
  up=()=>{const e=c.scrollLeft>=c.scrollWidth-c.clientWidth-4,i=e?N-1:Math.round(c.scrollLeft/step());t.textContent=innerWidth<900?`${i+1} / ${N}`:`카드 ${N}장`;p.disabled=c.scrollLeft<4;n.disabled=e};
  p.onclick=()=>c.scrollBy({left:-step(),behavior:still?'instant':'smooth'});n.onclick=()=>c.scrollBy({left:step(),behavior:still?'instant':'smooth'});c.addEventListener('scroll',up,{passive:true});addEventListener('resize',up);up()});
 window.ready=1});
}
