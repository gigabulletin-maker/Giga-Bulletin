
(function(){
  const blocks=document.querySelectorAll('.fragment p');
  blocks.forEach(p=>{
    const lines=p.textContent.split('\n');
    p.textContent='';
    lines.forEach(line=>{
      const span=document.createElement('span');
      span.className='poetry-line';
      span.textContent=line;
      p.appendChild(span);
    });
  });
  function fit(){
    blocks.forEach(p=>{
      const available=p.clientWidth;
      const base=parseFloat(getComputedStyle(p).fontSize);
      p.querySelectorAll('.poetry-line').forEach(line=>{
        line.style.fontSize='';
        const natural=line.scrollWidth;
        if(natural>available && available>0){
          line.style.fontSize=(base*available/natural*.985)+'px';
        }
      });
    });
  }
  fit();
  window.addEventListener('resize',fit,{passive:true});
  if(document.fonts)document.fonts.ready.then(fit);
})();
