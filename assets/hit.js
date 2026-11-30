// atticlab.app 방문 집계 → Chu 통계 서버 site_hit (실패는 조용히 무시)
(function(){try{
  if(navigator.webdriver)return;
  var v;try{v=localStorage.getItem('al_vid');if(!v){v=crypto.randomUUID();localStorage.setItem('al_vid',v)}}catch(e){v=crypto.randomUUID()}
  var r='';try{if(document.referrer){var u=new URL(document.referrer);r=u.host===location.host?'(내부)':u.host}}catch(e){}
  var c=((navigator.language||'').split('-')[1]||'').toUpperCase();
  var K='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im96cGhsa3NybWd6dW10dnFwZHBwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQzOTczNjksImV4cCI6MjEwOTk3MzM2OX0.pFBr51_UMirXHDd5tS3qL2wNohyBtmn1DF_9oYInIHU';
  fetch('https://ozphlksrmgzumtvqpdpp.supabase.co/rest/v1/rpc/site_hit',{method:'POST',keepalive:true,
    headers:{apikey:K,Authorization:'Bearer '+K,'Content-Type':'application/json'},
    body:JSON.stringify({p_vid:v,p_path:location.pathname,p_ref:r,p_country:c})}).catch(function(){});
}catch(e){}})();
