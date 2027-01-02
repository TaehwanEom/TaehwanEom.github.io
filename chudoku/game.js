const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const video=$('video'),motion=matchMedia('(prefers-reduced-motion:reduce)')
let lang=new URLSearchParams(location.search).get('lang'),state=0,enabled=!motion.matches
try{lang=lang||localStorage.getItem('al_lang')}catch{}
lang=(lang||navigator.language).startsWith('ko')?'ko':'en'
const tr=(ko,en)=>lang==='ko'?ko:en
const colors=['ooooos','pooooo','booooo','booogg','bbbggg','bbbrgg']
const cells=Array.from({length:36},(_,i)=>{
 const b=document.createElement('button')
 $('#board').append(b)
 b.onclick=()=>{if(state===3)return;state=i===6?3:1;draw()}
 return b
})
function statusVideo(){
 $('#pause').textContent=video.paused?'▶':'Ⅱ'
 $('#pause').ariaLabel=video.paused?tr('재생','Play'):tr('일시정지','Pause')
}
function draw(){
 document.documentElement.lang=lang
 all('[data-ko]').forEach(el=>el.textContent=el.dataset[lang])
 all('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.lang===lang))
 all('.brand').forEach(a=>a.search='?lang='+lang)
 const names={s:tr('파랑','blue'),p:tr('분홍','pink'),b:tr('회색','gray'),o:tr('주황','orange'),g:tr('초록','green'),r:tr('빨강','red')}
 cells.forEach((b,i)=>{let r=Math.floor(i/6),c=i%6;b.ariaLabel=tr((r+1)+'행 '+(c+1)+'열','Row '+(r+1)+' column '+(c+1))+' '+names[colors[r][c]];b.disabled=state===3})
 cells[6].className=state===2?'hint':state===3?'found':''
 $('#msg').textContent=[tr('X는 사탕이 없는 칸이에요.','An X rules out a square.'),tr('왼쪽에서 분홍색 한 칸을 찾아보세요.','Look for a single pink square on the left.'),tr('두 번째 줄 맨 왼쪽을 눌러 보세요.','Tap the first square in row two.'),tr('정답이에요! 분홍색 칸에 사탕이 숨어 있었어요.','You found the candy in the pink square!')][state]
 $('#help').textContent=state>=2?tr('다시 풀기','Reset'):tr('힌트 보기','Hint')
 statusVideo()
}
$('#help').onclick=()=>{state=state>=2?0:2;draw()}
all('[data-lang]').forEach(b=>b.onclick=()=>{lang=b.dataset.lang;try{localStorage.setItem('al_lang',lang)}catch{}draw()})
function sync(){if(enabled&&!document.hidden&&video.getBoundingClientRect().bottom>0)video.play().catch(statusVideo);else video.pause()}
video.onplaying=video.onpause=statusVideo
$('#pause').onclick=()=>{enabled=video.paused;sync()}
motion.onchange=()=>{enabled=!motion.matches;sync()}
new IntersectionObserver(sync).observe(video)
document.addEventListener('visibilitychange',sync)
draw();sync()
