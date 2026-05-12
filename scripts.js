const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const faqButtons = document.querySelectorAll('.faq-item');

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    siteNav.classList.toggle('open');
  });
}

faqButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const isOpen = button.classList.contains('active');
    faqButtons.forEach((item) => item.classList.remove('active'));
    if (!isOpen) {
      button.classList.add('active');
    }
  });
});
