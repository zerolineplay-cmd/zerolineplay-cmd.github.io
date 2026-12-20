document.documentElement.classList.add('js');
const button=document.querySelector('.toggle'), nav=document.getElementById('navigation');
button?.addEventListener('click',()=>{const open=nav.classList.toggle('open');button.setAttribute('aria-expanded',String(open));button.textContent=open?'Close':'Menu';});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('open')){nav.classList.remove('open');button.setAttribute('aria-expanded','false');button.textContent='Menu';button.focus();}});
