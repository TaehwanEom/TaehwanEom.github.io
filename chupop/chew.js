const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const names={15:['막대사탕','Lollipop'],28:['수정구 마법사','Crystal wizard'],71:['가마솥 마녀','Cauldron witch'],90:['마법책','Spellbook'],0:['마녀 모자','Witch hat']}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const pop=one('#pop'),fire=one('#fire'),clips=[pop,fire],hint=one('.hint')
const enabled=new Map(clips.map(v=>[v,!reduced.matches]))
let active,selected=15
function labels(){
 const en=document.documentElement.lang==='en'
 for(const b of all('[data-lang]'))b.setAttribute('aria-pressed',String(b.dataset.lang===document.documentElement.lang))
 for(const b of all('[data-id]'))b.setAttribute('aria-label',names[b.dataset.id][+en])
 for(const b of all('[data-video]')){
  const paused=one('#'+b.dataset.video).paused
  b.classList.toggle('on',!paused)
  b.setAttribute('aria-label',paused?(en?'Play':'재생'):(en?'Pause':'일시정지'))
 }
 one('#star').alt=names[selected][+en]
 document.title=en?'CHEW POP | AtticLab':'츄팝 · CHEW POP | AtticLab'
}
for(const b of all('[data-lang]'))b.onclick=()=>{
 document.documentElement.lang=b.dataset.lang
 try{localStorage.setItem('al_lang',b.dataset.lang)}catch{}
 labels()
}
function sync(){
 let best=.24,winner
 for(const v of clips){
  const r=v.getBoundingClientRect()
  const fraction=Math.max(0,Math.min(innerHeight,r.bottom)-Math.max(0,r.top))/r.height
  if(fraction>best){winner=v;best=fraction}
 }
 active=winner
 for(const v of clips){
  if(v===active&&enabled.get(v)&&!document.hidden){if(v.paused)v.play().catch(labels)}
  else if(!v.paused)v.pause()
 }
}
for(const v of clips){v.onplaying=labels;v.onpause=labels}
pop.ontimeupdate=()=>hint.hidden=pop.currentTime>1.55
for(const b of all('[data-id]'))b.onclick=()=>{
 const id=b.dataset.id;selected=id
 all('[data-id]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)))
 one('#star').src='art/g'+(id==='0'?'00':id)+'.png'
 pop.poster='art/board.jpg';pop.src='art/pop'+id+'.mp4'
 hint.hidden=false;enabled.set(pop,true);labels();sync()
}
for(const b of all('[data-video]'))b.onclick=()=>{
 const v=one('#'+b.dataset.video)
 enabled.set(v,v.paused)
 if(v.paused){clips.filter(c=>c!==v).forEach(c=>c.pause());v.play().catch(labels)}
 else v.pause()
}
let pending=false
function refresh(){if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;sync()})}}
addEventListener('resize',refresh);addEventListener('scroll',refresh,{passive:true});document.addEventListener('visibilitychange',sync)
reduced.addEventListener('change',()=>{clips.forEach(v=>enabled.set(v,!reduced.matches));sync()})
labels();sync()
