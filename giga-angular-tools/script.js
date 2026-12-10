
const grid=document.querySelector('.grid');
function puzzle(){
  const k=Math.min(24,grid.clientWidth*.07),T=k+6,G=5;
  grid.style.setProperty('--t',T+'px');
  grid.querySelectorAll('.tool').forEach((el,i)=>{
    const w=el.offsetWidth,h=el.offsetHeight,x0=i?T:w-T,c=[[0,0]];
    const add=(x,y)=>c.push([x*k,y*h]);
    const arc=(y,d)=>{for(let n=0;n<=16;n++){const a=Math.PI*n/16;c.push([d*k*Math.sin(a),y*h-k*Math.cos(a)])}};
    arc(.14,1);
    add(0,.25);add(-1,.32);add(-1,.39);add(0,.39);
    add(0,.45);add(1,.52);add(0,.59);
    add(0,.64);add(-1,.64);add(-1,.73);add(0,.73);
    for(let n=0;n<=24;n++)add(Math.sin(n/24*Math.PI*2),.77+.18*n/24);
    add(0,1);
    const q=c.filter((p,n)=>!n||Math.hypot(p[0]-c[n-1][0],p[1]-c[n-1][1])>.5);
    const normal=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);return [dy/l,-dx/l]};
    const side=i?G:-G;
    const edge=q.map((p,n)=>{
      const a=normal(q[n-1]||p,q[n-1]?p:q[n+1]),b=q[n+1]?normal(p,q[n+1]):a;
      const m=Math.max(.5,1+a[0]*b[0]+a[1]*b[1]);
      return [x0+p[0]+side*(a[0]+b[0])/m,p[1]+side*(a[1]+b[1])/m];
    });
    const outer=[[0,1],[0,.91],[.65,.85],[0,.76],[.9,.68],[0,.59],[.45,.52],[0,.43],[.85,.34],[0,.25],[.55,.16],[0,.08],[0,0]];
    const top=[[0,0],[.12,0],[.19,.55],[.27,0],[.36,.85],[.44,0],[.57,0],[.64,.65],[.72,0],[.83,.45],[.91,0],[1,0]];
    const end=edge[0][0];
    const outerEdge=outer.map(([d,y])=>[i?w-d*k:d*k,y*h]);
    const topEdge=top.map(([f,d])=>[i?w+(end-w)*f:end*f,d*k]);
    const poly=edge.concat(outerEdge,topEdge);
    el.style.clipPath='polygon('+poly.map(p=>p[0].toFixed(1)+'px '+p[1].toFixed(1)+'px').join()+')';
  });
}
puzzle();
let raf=0;const queue=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(puzzle)};
if('ResizeObserver' in window)new ResizeObserver(queue).observe(grid);else addEventListener('resize',queue);
const s=document.getElementById('soon');let t;
document.querySelectorAll('.tool').forEach(a=>a.addEventListener('click',e=>{
  if(a.getAttribute('href')!=='#')return;
  e.preventDefault();
  s.textContent=a.dataset.name+' — লিংক শীঘ্রই যুক্ত হবে';
  s.classList.add('show');clearTimeout(t);t=setTimeout(()=>s.classList.remove('show'),2200);
}));
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('off',!e.isIntersecting)));
  document.querySelectorAll('.hero,.grid,.contribute').forEach(x=>io.observe(x));
}
