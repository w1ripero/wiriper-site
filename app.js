const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const tabs=[...document.querySelectorAll('.demo-tabs button')],img=document.getElementById('demo-img');
let cur=0;function show(i){cur=(i+tabs.length)%tabs.length;tabs.forEach((t,j)=>t.setAttribute('aria-selected',j===cur));img.src='assets/'+tabs[cur].dataset.screen+'.jpg'}
tabs.forEach((t,i)=>t.addEventListener('click',()=>show(i)));
document.querySelector('.demo').addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
let last=0;function pad(){const g=navigator.getGamepads?.()[0];if(g&&Date.now()-last>350){if(g.buttons[15]?.pressed){show(cur+1);last=Date.now()}if(g.buttons[14]?.pressed){show(cur-1);last=Date.now()}}requestAnimationFrame(pad)}pad();
