// Update these public contact links before sharing your portfolio.
const portfolioConfig = {
  email: "",
  linkedin: "",
  github: "https://github.com/diposr"
};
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
const emailLink = document.querySelector('#email-link');
const linkedinLink = document.querySelector('#linkedin-link');
const githubLink = document.querySelector('#github-link');
if (portfolioConfig.email) emailLink.href = 'mailto:' + portfolioConfig.email;
else emailLink.addEventListener('click', event => { event.preventDefault(); alert('Add your preferred public email address in script.js first.'); });
if (portfolioConfig.linkedin) linkedinLink.href = portfolioConfig.linkedin;
else linkedinLink.addEventListener('click', event => { event.preventDefault(); alert('Add your LinkedIn profile URL in script.js first.'); });
githubLink.href = portfolioConfig.github;
document.querySelector('#year').textContent = new Date().getFullYear();
