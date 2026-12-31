const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const tabs=[...document.querySelectorAll('.demo-tabs button')],img=document.getElementById('demo-img');
let cur=0;function show(i){cur=(i+tabs.length)%tabs.length;tabs.forEach((t,j)=>t.setAttribute('aria-selected',j===cur));img.src='assets/'+tabs[cur].dataset.screen+'.jpg'}
tabs.forEach((t,i)=>t.addEventListener('click',()=>show(i)));
document.querySelector('.demo').addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
let last=0;function pad(){const g=navigator.getGamepads?.()[0];if(g&&Date.now()-last>350){if(g.buttons[15]?.pressed){show(cur+1);last=Date.now()}if(g.buttons[14]?.pressed){show(cur-1);last=Date.now()}}requestAnimationFrame(pad)}pad();
const clock=document.getElementById('clock');const tick=()=>clock.textContent=new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});tick();setInterval(tick,30000);
addEventListener('scroll',()=>{const h=document.documentElement;document.getElementById('progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
document.querySelectorAll('#faq .cards article').forEach(a=>{a.style.cursor='pointer';a.addEventListener('click',()=>a.classList.toggle('open'))});
document.getElementById('copy-sha')?.addEventListener('click',e=>{navigator.clipboard?.writeText('ffd09b3aef3693445d91f107373d203d9d0f47c2be6069c03187666a00022e03');e.target.textContent='Copied ✓'});
document.querySelectorAll('.stats strong').forEach(el=>{const end=+el.textContent;if(!end)return;let v=0;const step=()=>{v+=Math.ceil(end/40);if(v>=end)v=end;el.textContent=v;if(v<end)requestAnimationFrame(step)};step()});
const navLinks=[...document.querySelectorAll('.nav nav a')];
const secObs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}})},{rootMargin:'-40% 0px -55% 0px'});
document.querySelectorAll('section[id]').forEach(s=>secObs.observe(s));
addEventListener('scroll',()=>{document.querySelector('.nav')?.classList.toggle('shrink',scrollY>120)},{passive:true});
document.getElementById('send-pc')?.addEventListener('click',e=>{e.preventDefault();const url=location.href;if(navigator.share)navigator.share({title:'WIRIPER',url});else{navigator.clipboard?.writeText(url);e.target.textContent='Link copied ✓'}});
document.querySelector('#faq .cards article')?.classList.add('open');
// Demo keyboard: Esc resets to Home
addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelector('[data-demo="home"]')?.click()});

navLinks.forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');const t=document.querySelector(id);if(t){e.preventDefault();navLinks.forEach(x=>x.classList.toggle('active',x===a));t.scrollIntoView({behavior:'smooth',block:'start'});history.replaceState(null,'',id)}}));
if(!document.querySelector('.nav nav a.active'))navLinks[0]?.classList.add('active');
