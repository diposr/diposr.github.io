// Public contact channels are intentionally limited to the verified GitHub profile.
const portfolioConfig = { github: "https://github.com/diposr" };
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
const githubLink=document.querySelector('#github-link');
if(githubLink) githubLink.href=portfolioConfig.github;
const year=document.querySelector('#year');
if(year) year.textContent=new Date().getFullYear();
