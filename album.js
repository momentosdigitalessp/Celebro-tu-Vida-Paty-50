
(()=>{
 const D=window.SORPRESA,$=s=>document.querySelector(s);
 const stage=$('#albumStage'), book=$('#book');
 const base=$('#bookBase'), leaf=$('#bookPage'), front=$('#leafFront'), back=$('#leafBack');
 const prev=$('#prevPhoto'), next=$('#nextPhoto');
 const count=$('#albumCount'), tip=$('#albumTip'), nextStep=$('#albumNext');
 const pages=[{kind:'cover',title:'Hermanas',subtitle:'Historias que nos unen',foto:D.fotoFinal},...D.album.map((x,i)=>({kind:'photo',num:i+1,...x})),{kind:'end',title:'Siempre juntas',subtitle:'Con cariño, Sandra',foto:D.fotoFinal}];
 let pos=0, turning=false, dragStart=null, activeAnim=null, serial=0, unlocking=false;
 const clasp=stage.querySelector('.premium-clasp'), zoom=stage.querySelector('.premium-zoom'), petals=stage.querySelector('.premium-petals'), photoDialog=$('#patyPhotoDialog');
 function showPhoto(){if(turning||pages[pos].kind!=='photo')return;$('#patyPhotoFull').src=pages[pos].foto;$('#patyPhotoCaption').textContent=pages[pos].frase;photoDialog.showModal()}
 zoom.onclick=showPhoto;$('#patyPhotoClose').onclick=()=>photoDialog.close();photoDialog.addEventListener('close',()=>startFX());photoDialog.addEventListener('click',e=>{if(e.target===photoDialog)photoDialog.close()});
 function roseAt(where){const r=document.createElement('span');r.className='premium-rose '+where;r.setAttribute('aria-hidden','true');r.innerHTML=`<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 22Q3 24 2 36Q17 36 23 26M24 23Q38 22 39 10Q26 10 21 20" fill="#61704b" stroke="#b8aa71" stroke-width=".6"/><g stroke="#df777b" stroke-width=".65"><path d="M20 4C34 -1 38 17 31 23C37 35 18 38 12 29C-1 31 -3 12 8 10C6 3 15 1 20 4Z" fill="#8f233a"/><path d="M19 9C27 3 34 13 27 19C36 28 23 33 17 27C5 30 3 16 13 15C10 10 15 7 19 9Z" fill="#ad3045"/><path d="M19 13C28 8 30 22 22 22C15 30 10 18 17 17C13 13 18 10 19 13Z" fill="#bc4051"/><path d="M21 16C26 14 27 22 20 23C15 21 16 16 21 16Z" fill="#742035"/></g></svg>`;return r;}
 function fall(){if(matchMedia('(prefers-reduced-motion: reduce)').matches||$('#effectsBtn').getAttribute('aria-pressed')==='true')return;petals.replaceChildren();for(let i=0;i<5;i++){const p=document.createElement('i');if(i%3===0)p.className='spark';p.style.cssText=`--x:${8+Math.random()*84}%;--delay:${Math.random()*.28}s;--drift:${Math.random()*50-25}px`;petals.append(p);setTimeout(()=>p.remove(),2100)}}
 function requestTurn(dir){if(turning||unlocking)return;if(pos===0&&dir===1&&!clasp.hidden){unlocking=true;clasp.classList.add('unlocking');setTimeout(()=>{clasp.hidden=true;clasp.classList.remove('unlocking');unlocking=false;turn(dir)},450)}else turn(dir)}
 clasp.onclick=()=>requestTurn(1);
 book.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||turning||pos===0||pos===pages.length-1)return;const f=base.querySelector('.album-image-frame');if(!f)return;const r=f.getBoundingClientRect();f.style.setProperty('--px',`${Math.max(-3,Math.min(3,(.5-(e.clientY-r.top)/r.height)*6))}deg`);f.style.setProperty('--py',`${Math.max(-3,Math.min(3,((e.clientX-r.left)/r.width-.5)*6))}deg`)});
 book.addEventListener('pointerleave',()=>{const f=base.querySelector('.album-image-frame');f?.style.setProperty('--px','0deg');f?.style.setProperty('--py','0deg')});
 function albumImage(obj,alt){
   const frame=document.createElement('div');frame.className='album-image-frame';
   const img=document.createElement('img');img.src=obj.foto.replace('.jpg','-album.jpg');img.alt=alt;img.decoding='async';
   if(obj.kind==='photo' && (obj.num===2 || obj.wide)){frame.classList.add('wide-photo');frame.style.setProperty('--photo-bg',`url("${obj.foto.replace('.jpg','-album.jpg')}")`);}
   frame.append(img);return frame;
 }
 function pageEl(obj){
   const wrap=document.createElement('div');
   wrap.className='album-paper '+(obj.kind==='photo'?'photo-paper':'hard-cover');
   if(obj.kind==='cover' || obj.kind==='end'){
      const star=document.createElement('span'); star.className='book-ornament'; star.textContent=obj.kind==='cover'?'✧ CELEBRO TU VIDA ✧':'✧ PARA TODA LA VIDA ✧';
      const title=document.createElement('strong'); title.textContent=obj.title;
      const img=albumImage(obj,obj.title);
      const sub=document.createElement('i'); sub.textContent=obj.subtitle;
      wrap.append(star,title,img,sub,roseAt('tl'),roseAt('br'));if(obj.kind==='cover'){const age=document.createElement('span');age.className='premium-age';age.innerHTML='50<small>AÑOS</small>';img.append(age)}else{wrap.classList.add('premium-end');sub.textContent='Unidas por el corazón · Sandra';}
   } else {
      const img=albumImage(obj,obj.frase);
      const cap=document.createElement('span'); cap.className='paper-caption'; cap.textContent=obj.frase;const folio=document.createElement('span');folio.className='folio';folio.textContent=String(obj.num).padStart(2,'0');cap.append(folio);
      wrap.append(img,cap);
   }
   return wrap;
 }
 function fill(el,obj){ el.replaceChildren(pageEl(obj)); }
 function sync(){
   count.textContent = pos===0 ? 'Portada' : (pos===pages.length-1 ? 'Contraportada' : `${pos} / ${D.album.length}`);
   prev.disabled = turning || pos===0;
   next.disabled = turning || pos===pages.length-1;
   nextStep.disabled = pos===0;
   tip.textContent = pos===0 ? 'Toca la portada o desliza para abrir el libro.' : (pos===pages.length-1 ? 'Un recuerdo para toda la vida.' : 'Desliza la hoja o usa las flechas para seguir recorriendo el álbum.');
   book.classList.toggle('closed', pos===0 || pos===pages.length-1);clasp.hidden=pos!==0||turning;zoom.hidden=turning||pages[pos].kind!=='photo';if(pos===0)tip.textContent='Toca el broche dorado para abrir nuestros recuerdos.';else if(pages[pos].kind==='photo')tip.textContent='Desliza para pasar la hoja · Toca la foto para ampliarla.';
 }
 function render(){
   fill(base,pages[pos]);
   leaf.style.visibility='hidden'; leaf.style.transform='rotateY(0deg)';
   sync(); window.fitScreen?.();
 }
 // A flexible leaf is divided into narrow strips. Each strip is projected
 // from a cylindrical 3D fold into a 2D projective matrix. This avoids the
 // mobile compositor flattening a nested preserve-3d scene.
 let curlLayer=null, curlRAF=0;
 function clearCurl(){cancelAnimationFrame(curlRAF);curlRAF=0;curlLayer?.remove();curlLayer=null;book.classList.remove('turning');}
 function turn(dir){
   if(turning)return;
   const target=pos+dir;if(target<0||target>=pages.length)return;
   const id=++serial;turning=true;sync();fall();
   const W=base.clientWidth,H=base.clientHeight;
   if(!W||!H){pos=target;turning=false;render();return;}
   const physical=pages[dir>0?pos:target];
   const source=pageEl(physical);
   const layer=document.createElement('div');layer.className='flex-curl';layer.setAttribute('aria-hidden','true');
   const shadow=document.createElement('div');shadow.className='curl-cast';layer.append(shadow);
   const n=14,step=W/n, strips=[];
   for(let k=0;k<n;k++){
     const strip=document.createElement('div');strip.className='flex-strip';
     strip.style.width=`${step+.75}px`;strip.style.height=`${H}px`;
     const content=source.cloneNode(true);content.classList.add('strip-content');
     content.style.width=`${W}px`;content.style.height=`${H}px`;content.style.left=`${-k*step}px`;
     const reverse=document.createElement('div');reverse.className='strip-reverse';
     const shade=document.createElement('div');shade.className='strip-light';
     strip.append(content,reverse,shade);layer.append(strip);strips.push({strip,content,reverse,shade});
   }
   fill(base,pages[dir>0?target:pos]);book.append(layer);curlLayer=layer;
   // Front is flat to the left of the moving crease; the remainder bends
   // continuously through 180 degrees, with the back of the paper exposed.
   const radius=W*.18, camera=W*2.8, cx=W/2,cy=H/2;
   function geometry(x,crease){
     const u=x-crease;if(u<=0)return [x,0,0];
     const ang=Math.min(Math.PI,u/radius);
     return [crease+radius*Math.sin(ang)-Math.max(0,u-Math.PI*radius),radius*(1-Math.cos(ang)),ang];
   }
   function draw(progress){
     const t=dir>0?progress:1-progress;
     const crease=W-(W+radius*1.4)*t;
     shadow.style.opacity=String(Math.sin(Math.PI*t)*.8);
     shadow.style.left=`${Math.max(-W*.2,crease-12)}px`;
     shadow.style.width=`${W*.32}px`;
     for(let k=0;k<n;k++){
       const {strip,content,reverse,shade}=strips[k];
       const [x0,z0,a0]=geometry(k*step,crease),[x1,z1,a1]=geometry(Math.min(W,(k+1)*step),crease);
       const dx=(x1-x0)/step,dz=(z1-z0)/step,q=camera-z0;
       const a=(camera*dx-cx*dz)/q,b=-cy*dz/q,d=camera/q,e=(camera*x0-cx*z0)/q,f=-cy*z0/q,g=-dz/q;
       strip.style.transform=`matrix3d(${a},${b},0,${g},0,${d},0,0,0,0,1,0,${e},${f},0,1)`;
       strip.style.zIndex=String(5+Math.round((z0+z1)*10)+k);
       const angle=(a0+a1)/2,backside=a<0;
       content.style.visibility=backside?'hidden':'visible';reverse.style.visibility=backside?'visible':'hidden';
       reverse.style.background=physical.kind==='photo'?'#eee3d1':'#8f414b';
       shade.style.background=backside?`rgba(80,43,30,${.06+.31*Math.sin(angle)})`:`rgba(54,28,19,${.3*Math.sin(angle)})`;
     }
     if(t>.82)layer.style.opacity=String(Math.max(0,1-(t-.82)/.18));else layer.style.opacity='1';
   }
   draw(0);const start=performance.now(),duration=pos===0||target===pages.length-1?1200:850;
   function frame(now){if(id!==serial)return;const u=Math.min(1,(now-start)/duration);const t=u*u*(3-2*u);draw(t);if(u<1)curlRAF=requestAnimationFrame(frame);else{clearCurl();pos=target;turning=false;render();}}
   curlRAF=requestAnimationFrame(frame);
 }
 prev.onclick=()=>requestTurn(-1); next.onclick=()=>requestTurn(1);
 book.addEventListener('pointerdown',e=>{if(turning||e.button!==0)return;dragStart={x:e.clientX,y:e.clientY,photo:!!e.target.closest(".album-image-frame")};book.setPointerCapture?.(e.pointerId)});
 book.addEventListener('pointerup',e=>{if(!dragStart)return;const dx=e.clientX-dragStart.x,dy=e.clientY-dragStart.y,photo=dragStart.photo;dragStart=null;if(Math.abs(dx)>25&&Math.abs(dx)>Math.abs(dy))requestTurn(dx<0?1:-1);else if(Math.abs(dx)<15&&Math.abs(dy)<15){if(photo&&pages[pos].kind==='photo'){showPhoto();return}const r=book.getBoundingClientRect();requestTurn(pos===0||e.clientX>r.left+r.width*.38?1:-1)}});
 book.addEventListener('pointercancel',()=>dragStart=null);
 window.enterAlbum=()=>{sync();window.fitScreen?.()};
 window.resetAlbum=()=>{++serial;clearCurl();activeAnim?.cancel();activeAnim=null;pos=0;turning=false;dragStart=null;book.classList.remove('turning');render()};
 render();
})();

