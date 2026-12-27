const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menuButton.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(open));
});
document.querySelectorAll('.nav a').forEach(link=>link.addEventListener('click',()=>{
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded','false');
}));
const sections=document.querySelectorAll('main section[id]');
const navLinks=document.querySelectorAll('.nav a');
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')===`#${entry.target.id}`));
    }
  });
},{rootMargin:'-35% 0px -55% 0px'});
sections.forEach(section=>observer.observe(section));

const filterButtons=document.querySelectorAll('.filter-btn');
const projectCards=document.querySelectorAll('.project-card');
filterButtons.forEach(button=>button.addEventListener('click',()=>{
  const filter=button.dataset.filter;
  filterButtons.forEach(item=>item.classList.toggle('active',item===button));
  projectCards.forEach(card=>card.hidden=filter!=='all'&&card.dataset.category!==filter);
}));

const copyButton=document.querySelector('.copy-email');
const toast=document.querySelector('.toast');
copyButton.addEventListener('click',async()=>{
  const email=copyButton.dataset.email;
  try{
    await navigator.clipboard.writeText(email);
    toast.textContent='Email address copied';
  }catch{
    toast.textContent=email;
  }
  toast.classList.add('show');
  window.setTimeout(()=>toast.classList.remove('show'),2200);
});
