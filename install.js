(()=>{
let installPrompt=null,b=document.querySelector('#app-install');
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;b.hidden=false});
b.addEventListener('click',async()=>{if(!installPrompt)return;try{await installPrompt.prompt();await installPrompt.userChoice}finally{installPrompt=null;b.hidden=true}});
window.addEventListener('appinstalled',()=>{b.hidden=true;ReviewHQ.toast('Review HQ installed.')});
if('serviceWorker' in navigator&&location.protocol!=='file:'){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(e=>console.warn('Offline setup failed:',e)))}
if(window.lucide)lucide.createIcons();
})();
