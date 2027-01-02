const all=s=>[...document.querySelectorAll(s)]
const root=document.documentElement, motion=matchMedia('(prefers-reduced-motion: reduce)')
document.querySelector('#download').append(document.querySelector('.stores').cloneNode(true))
const clips=all('video'), disabled=new Set(motion.matches?clips:[])
function label(v){
 const ko=root.lang==='ko',b=v.nextElementSibling
 b.textContent=v.paused?'▶':'Ⅱ'
 b.setAttribute('aria-label',(v.paused?(ko?'재생':'Play'):(ko?'일시정지':'Pause'))+' '+v.getAttribute('aria-label'))
}
function language(l){
 root.lang=l
 all('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l))
 all('.brand').forEach(a=>a.href='../index.html?lang='+l)
 clips.forEach(label)
}
all('[data-lang]').forEach(b=>b.onclick=()=>{language(b.dataset.lang);try{localStorage.setItem('al_lang',root.lang)}catch{}})
language(root.lang)
let manual=null
function visible(v){
 const r=v.getBoundingClientRect()
 return Math.max(0,Math.min(innerHeight,r.bottom)-Math.max(0,r.top))/Math.min(r.height,innerHeight)
}
function sync(){
 const near=clips.filter(v=>visible(v)>.38)
 if(manual&&visible(manual)===0)manual=null
 const active=manual||near.sort((a,b)=>visible(b)-visible(a))[0]
 for(const v of clips){
  if(v===active&&!document.hidden&&!disabled.has(v)){if(v.paused)v.play().catch(()=>label(v))}
  else if(!v.paused)v.pause()
 }
}
for(const v of clips){
 v.onplaying=v.onpause=()=>label(v)
 v.nextElementSibling.onclick=()=>{manual=v;if(v.paused&&visible(v)<.38)v.scrollIntoView({block:"center"});if(v.paused)disabled.delete(v);else disabled.add(v);sync()}
 if(v!==clips[0]){v.loop=false;v.onended=()=>{v.currentTime=0;const next=clips[clips.indexOf(v)%3+1];manual=visible(next)>.38&&!disabled.has(next)?next:v;sync()}}
}
motion.onchange=()=>{clips.forEach(v=>motion.matches?disabled.add(v):disabled.delete(v));sync()}
addEventListener('scroll',sync,{passive:true});addEventListener('resize',sync);document.addEventListener('visibilitychange',sync);sync()
