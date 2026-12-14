// Public contact channels: email, LinkedIn, and Instagram.
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!open));
    menuToggle.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
    siteNav.classList.toggle('is-open', !open);
  });
  siteNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    siteNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  }));
}
const year=document.querySelector('#year');
if(year) year.textContent=new Date().getFullYear();

// Dark / light theme toggle (preference persisted; initial value set in <head>)
const themeToggle=document.querySelector('.theme-toggle');
if(themeToggle){
  const syncPressed=()=>themeToggle.setAttribute('aria-pressed',String(document.documentElement.getAttribute('data-theme')==='dark'));
  syncPressed();
  themeToggle.addEventListener('click',()=>{
    const next=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';
    document.documentElement.setAttribute('data-theme',next);
    const meta=document.querySelector('meta[name=theme-color]');
    if(meta) meta.setAttribute('content',next==='dark'?'#0f110c':'#f6f6f2');
    try{localStorage.setItem('theme',next);}catch(e){}
    syncPressed();
  });
}

// Scroll-reveal for major content blocks
const revealTargets=document.querySelectorAll('.hero-copy,.hero-art,.intro-strip-inner,.section-heading,.project-card,.experience-heading,.timeline-item,.recognition-block,.award-card,.award-gallery-card,.certification-strip,.deck-card,.about-grid,.contact-inner');
if('IntersectionObserver' in window && revealTargets.length){
  revealTargets.forEach(el=>el.classList.add('reveal'));
  const revealObserver=new IntersectionObserver((entries,obs)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');obs.unobserve(entry.target);}
    });
  },{threshold:0.12,rootMargin:'0px 0px -7% 0px'});
  revealTargets.forEach(el=>revealObserver.observe(el));
}

// Highlight the nav link for the section currently in view
const navLinks=[...document.querySelectorAll('.site-nav a[href^="#"]')];
const spiedSections=navLinks.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
if('IntersectionObserver' in window && spiedSections.length){
  const navObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const id='#'+entry.target.id;
        navLinks.forEach(a=>a.classList.toggle('is-active',a.getAttribute('href')===id));
      }
    });
  },{rootMargin:'-20% 0px -55% 0px'});
  spiedSections.forEach(s=>navObserver.observe(s));
}

// Pitch deck viewer: slides are pre-rendered WebP images in assets/decks/<slug>/NN.webp
const deckViewer=document.querySelector('.deck-viewer');
if(deckViewer && typeof deckViewer.showModal==='function'){
  const img=deckViewer.querySelector('.deck-viewer-img');
  const titleEl=deckViewer.querySelector('.deck-viewer-title');
  const countEl=deckViewer.querySelector('.deck-viewer-count');
  const bar=deckViewer.querySelector('.deck-viewer-progress span');
  const prev=deckViewer.querySelector('.deck-prev');
  const next=deckViewer.querySelector('.deck-next');
  let deck='',total=0,index=0,title='';
  const src=i=>`assets/decks/${deck}/${String(i+1).padStart(2,'0')}.webp`;
  const show=i=>{
    index=Math.max(0,Math.min(total-1,i));
    img.src=src(index);
    img.alt=`${title}, slide ${index+1} of ${total}`;
    countEl.textContent=`${String(index+1).padStart(2,'0')} / ${String(total).padStart(2,'0')}`;
    bar.style.width=`${(index+1)/total*100}%`;
    prev.disabled=index===0; next.disabled=index===total-1;
    if(index+1<total) new Image().src=src(index+1);
  };
  document.querySelectorAll('.deck-cover[data-deck]').forEach(btn=>btn.addEventListener('click',()=>{
    deck=btn.dataset.deck; total=+btn.dataset.count; title=btn.dataset.title;
    titleEl.textContent=title; show(0); deckViewer.showModal();
  }));
  prev.addEventListener('click',()=>show(index-1));
  next.addEventListener('click',()=>show(index+1));
  deckViewer.querySelector('.deck-viewer-close').addEventListener('click',()=>deckViewer.close());
  deckViewer.addEventListener('click',e=>{if(e.target===deckViewer) deckViewer.close();});
  deckViewer.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'){e.preventDefault();show(index+1);}
    if(e.key==='ArrowLeft'){e.preventDefault();show(index-1);}
  });
  let startX=null;
  img.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;},{passive:true});
  img.addEventListener('touchend',e=>{
    if(startX===null) return;
    const dx=e.changedTouches[0].clientX-startX; startX=null;
    if(Math.abs(dx)>40) show(index+(dx<0?1:-1));
  });
}

// Hero portrait: hover shows a smirk, each click/tap cycles to another expression
const portraitToy=document.querySelector('.portrait-toy');
if(portraitToy){
  const img=portraitToy.querySelector('img');
  const hint=document.querySelector('.portrait-hint');
  const set=name=>{
    img.srcset=`assets/expressions/dipo-${name}-600.webp 600w, assets/expressions/dipo-${name}.webp 857w`;
    img.src=`assets/expressions/dipo-${name}.webp`;
  };
  const wide=matchMedia('(min-width: 641px)').matches;
  ['focused','smirk','laugh','fingerguns'].forEach(n=>{const p=new Image();p.src=`assets/expressions/dipo-${n}${wide?'':'-600'}.webp`;});
  const cycle=['laugh','fingerguns','smirk'];
  let step=-1,resetTimer=null;
  const scheduleReset=ms=>{clearTimeout(resetTimer);resetTimer=setTimeout(()=>{set('focused');portraitToy.classList.remove('is-active');step=-1;},ms);};
  portraitToy.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(resetTimer);if(step<0)set('smirk');}});
  portraitToy.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')scheduleReset(step<0?0:900);});
  portraitToy.addEventListener('click',()=>{
    step=(step+1)%cycle.length; set(cycle[step]);
    portraitToy.classList.add('is-active');
    portraitToy.classList.remove('is-pop'); void portraitToy.offsetWidth; portraitToy.classList.add('is-pop');
    if(hint) hint.classList.add('is-hidden');
    if(!portraitToy.matches(':hover')) scheduleReset(4000);
  });
  portraitToy.addEventListener('animationend',e=>{if(e.animationName==='portrait-pop')portraitToy.classList.remove('is-pop');});
}
