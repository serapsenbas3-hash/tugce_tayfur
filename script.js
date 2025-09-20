// countdown
const countdownEl = document.getElementById('countdown');
if(countdownEl){
  const wedding = new Date('Oct 4, 2025 19:00:00').getTime();
  setInterval(()=>{
    const now = Date.now();
    const dist = wedding - now;
    if(dist<=0){countdownEl.textContent='Mutlu Gün Geldi!';return;}
    const d = Math.floor(dist/(1000*60*60*24));
    const h = Math.floor((dist%(1000*60*60*24))/(1000*60*60));
    const m = Math.floor((dist%(1000*60*60))/(1000*60));
    const s = Math.floor((dist%(1000*60))/1000);
    countdownEl.textContent = d+' gün '+h+' saat '+m+' dk '+s+' sn';
  },1000);
}