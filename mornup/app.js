const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],v=$('video'),motion=matchMedia('(prefers-reduced-motion:reduce)')
let l=new URLSearchParams(location.search).get('lang'),run=!motion.matches
try{l=l||localStorage.getItem('al_lang')}catch{}
const notes={
 MissionPick:['흔들기, 사진, 수학, 타이핑 등 나에게 맞는 미션을 고르세요.','Choose from shaking, photos, math, typing and more.'],
 AlarmEdit:['기상 시간과 반복할 요일을 정하고, 미션을 원하는 순서로 추가하세요.','Set a wake-up time and repeat days, then add missions in order.'],
 home_rain_sky:['알람이 울리기 전 한 시간 안에 일어났다면 ‘I’m up’을 눌러 오늘 알람만 건너뛸 수 있어요.','Up in the last hour before your alarm? Tap “I’m up” to skip just today.'],
 SleepClips:['녹음 파일은 기기에 보관되며 7일 후 자동으로 삭제돼요.','Recordings stay on your device and are automatically deleted after seven days.'],
 SleepStages:['Apple 건강을 연결하면 기록된 수면 단계와 심박수를 함께 볼 수 있어요.','Connect Apple Health to view recorded sleep stages and heart rate.']
}
function choose(b){
 const section=b.closest('section'),img=section.querySelector('.screen img')
 section.querySelectorAll('button').forEach(other=>other.setAttribute('aria-pressed',other===b))
 img.src=b.dataset.img+'.jpg';img.alt=b.textContent
 section.querySelector('.note').textContent=notes[b.dataset.img][+(l==='en')]
}
function statusVideo(){
 $('#pause').textContent=v.paused?'▶':'Ⅱ'
 $('#pause').ariaLabel=v.paused?(l==='ko'?'재생':'Play'):(l==='ko'?'일시정지':'Pause')
}
function sync(){if(run&&!document.hidden&&v.getBoundingClientRect().bottom>0)v.play().catch(statusVideo);else v.pause()}
function translate(lang){
 l=lang;document.documentElement.lang=l
 all('[data-ko]').forEach(el=>el.textContent=el.dataset[l])
 all('.brand').forEach(a=>a.search='?lang='+l)
 all('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l))
 all('.options').forEach(el=>choose(el.querySelector('[aria-pressed=true]')||el.firstElementChild))
 const t=v.hasAttribute('src')?v.currentTime:3.5
 v.poster=l+'.jpg';v.src=l+'.mp4';v.currentTime=t;sync();statusVideo()
}
v.ontimeupdate=()=>all('[data-time]').forEach((b,i)=>b.setAttribute('aria-pressed',i===(v.currentTime<3?-1:v.currentTime<6?0:v.currentTime<10?1:2)))
v.onplaying=v.onpause=statusVideo
all('[data-time]').forEach(b=>b.onclick=()=>{v.currentTime=+b.dataset.time;run=true;sync()})
all('[data-img]').forEach(b=>b.onclick=()=>choose(b))
all('[data-lang]').forEach(b=>b.onclick=()=>{translate(b.dataset.lang);try{localStorage.setItem('al_lang',l)}catch{}})
$('#pause').onclick=()=>{run=v.paused;sync()}
motion.onchange=()=>{run=!motion.matches;sync()}
new IntersectionObserver(sync).observe(v)
document.addEventListener('visibilitychange',sync)
translate((l||navigator.language).startsWith('ko')?'ko':'en')
