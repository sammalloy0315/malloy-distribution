document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]');
  if(!link) return;
  e.preventDefault();
  document.querySelector(link.getAttribute('href'))?.scrollIntoView({behavior:'smooth'});
});