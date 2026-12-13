
document.addEventListener('DOMContentLoaded',function(){
 const button=document.getElementById('fullscreenBtn'),root=document.documentElement;
 if(!button)return;
 const current=()=>document.fullscreenElement||document.webkitFullscreenElement||null;
 const sync=()=>{const active=!!current(),label=active?'Salir de pantalla completa':'Pantalla completa';button.setAttribute('aria-pressed',String(active));button.setAttribute('aria-label',label);button.title=label;window.fitScreen?.();};
 const notice=()=>{const msg='Tu navegador no permite pantalla completa aquí. En computadora puedes usar F11; en iPhone, abre Safari o añade la tarjeta a la pantalla de inicio.';if(typeof toast==='function')toast(msg);else window.alert(msg);};
 button.addEventListener('click',async()=>{try{if(current()){const exit=document.exitFullscreen||document.webkitExitFullscreen;if(!exit){notice();return;}await exit.call(document);}else{const enter=root.requestFullscreen||root.webkitRequestFullscreen;if(!enter){notice();return;}await enter.call(root);}sync();}catch(e){notice();}});
 document.addEventListener('fullscreenchange',sync);document.addEventListener('webkitfullscreenchange',sync);sync();
});
