
(function(){
 const b=document.getElementById('heroFlip'),tip=document.getElementById('flipTip'),front=document.getElementById('sp37Front'),back=document.getElementById('sp37Back'),turn=document.getElementById('sp38Turn');
 if(!b||!tip||!front||!back||!turn)return;
 let isBack=false,locked=false,lastTouch=-Infinity;
 function render(){front.hidden=isBack;back.hidden=!isBack;b.setAttribute('aria-pressed',String(isBack));b.setAttribute('aria-label',isBack?'Volver a la fotografía':'Girar fotografía de Paty Chiluiza');tip.textContent=isBack?'↻ Volver a la fotografía':'↻ Girar fotografía en 3D';}
 function phase(from,to,ms){return new Promise(resolve=>{let done=false;function finish(){if(done)return;done=true;resolve();}try{if(turn.animate){const a=turn.animate([{transform:from},{transform:to}],{duration:ms,easing:'ease-in-out',fill:'both'});a.onfinish=()=>{turn.style.transform=to;a.cancel();finish();};setTimeout(()=>{if(!done){turn.style.transform=to;a.cancel();finish();}},ms+80);return;}}catch(_){}turn.style.transition='none';turn.style.transform=from;void turn.offsetWidth;turn.style.transition='transform '+ms+'ms ease-in-out';turn.style.transform=to;setTimeout(finish,ms+20);});}
 const angle=n=>'perspective(1000px) rotateY('+n+'deg)';
 async function flip(){if(locked)return;locked=true;const next=!isBack;try{await phase(angle(0),angle(88),300);isBack=next;render();await phase(angle(-88),angle(0),380);}finally{isBack=next;render();turn.style.transition='none';turn.style.transform=angle(0);locked=false;}}
 function activate(e){e.preventDefault();e.stopImmediatePropagation();if(e.type==='touchend'){lastTouch=performance.now();flip();}else if(performance.now()-lastTouch>750){flip();}}
 [b,tip].forEach(el=>{el.addEventListener('touchend',activate,{capture:true,passive:false});el.addEventListener('click',activate,true);});render();
})();
