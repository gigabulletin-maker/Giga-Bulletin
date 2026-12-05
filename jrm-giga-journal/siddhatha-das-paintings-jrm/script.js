(function(){
 const art=document.querySelector('.hero-art.preview');
 if(!art)return;
 const full=new Image();
 full.decoding='async';
 art.style.opacity='0';
 full.onload=()=>{
   art.src=full.src;
   const reveal=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{art.style.opacity='';art.classList.add('loaded')}));
   if(art.decode){art.decode().catch(()=>{}).then(reveal)}
   else reveal();
 };
 full.src='https://lh3.googleusercontent.com/d/1IquCG-K7udFPiHjZtMqfwAhHaTwm4h4D=w1800';
})();
;

const IDS=['1eeDEZ_vXae1v_o0Rd5qP3ontYFXXc51X','1pmc8qV_GnDc2B1aoN3ViKItTRUMzvS6p','1_Cj9lp4uhl1rLzvYKZDYJJDYp6Rts6pl','1rbpZiSFJpe2Ck3aDTq-9FZLyso1LPaST','1dRdgctJYR-N2N2ffUcUhkG6v52ZKbK34','1kOTyTJtJPm0V5e4oLdowuzCxz0vlEaOc','1WDaZ8D8_XeMCRpACWY26F1Y1E2dtsLHi','1koDZrWcpFrvgiashe_mYEqPYcR70_3p-','19yvXLeBdGli_rGadmv7yBUFc1rLmEmWr','11DT7hCtc7vb9jbNtaomlHp6p3ME-WHQ6','1LDSY7t3QSJH8rBYQs3iTIWRn1Hhh1cx6','1PfWtkQb7BZmxd8e1vG-MYjJOOy3_Jh9N','1ROZGJNd1La6LgAeeG7vDNh1DAk4D8Ceg'];const src=(id,w)=>`https://lh3.googleusercontent.com/d/${id}=w${w}`;const gal=document.getElementById('gallery'),lb=document.getElementById('lightbox'),large=document.getElementById('large');let current=0;function show(i){current=(i+IDS.length)%IDS.length;large.src=src(IDS[current],1600);large.alt='সিদ্ধার্থ দাসের ড্রইং';}function openAt(i){show(i);lb.classList.add('open');document.body.style.overflow='hidden';document.getElementById('close').focus()}function close(){lb.classList.remove('open');document.body.style.overflow=''}IDS.forEach((id,i)=>{const fig=document.createElement('figure');fig.className='canvas';fig.tabIndex=0;fig.setAttribute('role','button');fig.setAttribute('aria-label','ড্রইং বড় করে দেখুন');const im=document.createElement('img');im.src=src(id,1100);im.alt='সিদ্ধার্থ দাসের ড্রইং';im.loading=i===0?'eager':'lazy';im.decoding='async';fig.appendChild(im);fig.onclick=()=>openAt(i);fig.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openAt(i)}};gal.appendChild(fig)});document.getElementById('close').onclick=close;document.getElementById('prev').onclick=()=>show(current-1);document.getElementById('next').onclick=()=>show(current+1);lb.addEventListener('click',e=>{if(e.target===lb)close()});document.addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1)});let sx=0;lb.addEventListener('touchstart',e=>{sx=e.changedTouches[0].clientX},{passive:true});lb.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>55)show(current+(dx<0?1:-1))},{passive:true});
