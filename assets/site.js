const menu = document.querySelector('#menu');
const toggle = document.querySelector('.hamburger');
const setMenu = open => {
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open ? '메뉴 닫기' : '메뉴 열기');
  menu.classList.toggle('open',open);
};
toggle.addEventListener('click',()=>{
  const opening=!menu.classList.contains('open');
  setMenu(opening);
  if(opening) menu.querySelector('a').focus({preventScroll:true});
});
document.addEventListener('click',e=>{if (!toggle.contains(e.target)) setMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && menu.classList.contains('open')){setMenu(false);toggle.focus()}
});
document.addEventListener('focusin',e=>{ if (!e.target.closest('.header')) setMenu(false) });
const article = document.querySelector('.article');
const anchors = Array.from(document.querySelectorAll(article ? '.toc a' : '#menu a'));
const sections = anchors.map(a=>document.getElementById(a.hash.slice(1)));
const progress = document.querySelector('.progress');
let queued = false;
function update(){
  queued=false;
  const end = document.documentElement.scrollHeight-innerHeight;
  const line = Math.max(112,innerHeight*.26);
  let current=0;
  sections.forEach((el,i)=>{ if(el && el.getBoundingClientRect().top < line) current=i });
  if(scrollY>=end-4) current=sections.length-1;
  anchors.forEach((a,i)=>{
    if(current===i) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
  if(progress) progress.style.transform='scaleX('+ Math.min(1,Math.max(0,scrollY/Math.max(end,1))) +')';
}
function queue(){if(!queued){queued=true;requestAnimationFrame(update)}}
addEventListener('scroll',queue,{passive:true});
addEventListener('resize',queue);
addEventListener('pageshow',queue);
document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',queue));
update();

// Each curve follows the same surface. Draw once at the actual display size.
const wave = document.querySelector('.wave');
if(wave){
  const ctx=wave.getContext('2d');
  function render(){
    const w=wave.clientWidth,h=wave.clientHeight,dpr=Math.min(window.devicePixelRatio||1,2);
    wave.width=Math.round(w*dpr);wave.height=Math.round(h*dpr);
    ctx.scale(dpr,dpr);
    const gradient=ctx.createLinearGradient(0,0,w,0);
    gradient.addColorStop(0,'#508ff4');gradient.addColorStop(.38,'#4796db');
    gradient.addColorStop(.7,'#42e6cf');gradient.addColorStop(1,'#3ab6dc');
    ctx.strokeStyle=ctx.fillStyle=gradient;
    const rows=45,cols=Math.max(80,Math.floor(w/9));
    const point=(t,k)=>{
      const y=.94 - .12*t - .28*Math.exp(-Math.pow((t-.81-.32*k)/.19,2))
        +.071*Math.sin(9*t+2.1*k-.66) + k*(.18*Math.sin(6.8*t-1.1)+.19) -.10*k*k;
      return [t*w,y*h];
    };
    for(let i=0;i<=rows;i++){
      const k=i/rows;
      ctx.beginPath();ctx.lineWidth=.76;
      ctx.globalAlpha=(.13+.14*(1-k))*(i%4===0?1:.62);
      for(let j=0;j<=cols;j++) ctx.lineTo(...point(j/cols,k));
      ctx.stroke();
      if(i%3!==0)continue;
      for(let j=0;j<=cols;j+=2){
        const [x,y]=point(j/cols,k), bright=(j*5+i*3)%53===0;
        ctx.globalAlpha=bright ? .9 : .34;
        ctx.beginPath();ctx.arc(x,y,bright?1.86:.75,0,Math.PI*2);ctx.fill();
        if(bright){ctx.globalAlpha=.26;ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.stroke()}
      }
    }
  }
  if(ctx){
    render();
    if(window.ResizeObserver) new ResizeObserver(render).observe(wave);
    else addEventListener('resize',render);
  }
}

const dialog=document.querySelector('dialog');
if(dialog && dialog.showModal){
  const image=dialog.querySelector('img');
  document.querySelectorAll('.photo').forEach(link=>link.addEventListener('click',e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    image.src=link.href;
    image.alt=link.querySelector('img').alt;
    dialog.showModal();
  }));
  dialog.addEventListener('click',e=>{if(e.target!==image)dialog.close()});
}

const copyEmail=document.querySelector('[data-copy]');
if(copyEmail){
  let reset;
  copyEmail.addEventListener('click',async()=>{
    const addr=copyEmail.previousElementSibling.querySelector('span');
    const feedback=copyEmail.nextElementSibling;
    clearTimeout(reset);
    try{
      await navigator.clipboard.writeText(addr.textContent);
      feedback.textContent='주소를 복사했습니다';
      copyEmail.classList.add('done');
    }catch{
      const range=document.createRange();
      range.selectNodeContents(addr);
      const selection=window.getSelection();
      selection.removeAllRanges();selection.addRange(range);
      feedback.textContent='선택한 주소를 복사해 주세요';
    }
    reset=setTimeout(()=>{copyEmail.classList.remove('done');feedback.textContent=''},2400);
  });
}

function openLinkedProject(){
  if (location.hash !== '#langchain') return;
  const item=document.getElementById('langchain');
  if (item && item.tagName==='DETAILS') item.open=true;
}
openLinkedProject();
window.addEventListener('hashchange',openLinkedProject);
