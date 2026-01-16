/* Blogify – Minimal JS for menu + theme toggle */
(function(){
  const nav = document.querySelector('.nav-links');
  const burger = document.querySelector('[data-burger]');
  const themeBtn = document.querySelector('[data-theme]');
  const root = document.documentElement;

  // Mobile menu
  if(burger && nav){
    burger.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      const clickedInside = nav.contains(e.target) || burger.contains(e.target);
      if(!clickedInside) nav.classList.remove('open');
    });
  }

  // Theme toggle (remember)
  const stored = localStorage.getItem('blogify-theme');
  if(stored){
    root.setAttribute('data-theme', stored);
  }

  if(themeBtn){
    themeBtn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      if(next === 'light'){
        root.removeAttribute('data-theme');
        localStorage.setItem('blogify-theme','light');
      } else {
        root.setAttribute('data-theme','dark');
        localStorage.setItem('blogify-theme','dark');
      }
    });
  }

  // Demo search (filters cards by title)
  const search = document.querySelector('[data-search]');
  if(search){
    const cards = Array.from(document.querySelectorAll('[data-post-card]'));
    search.addEventListener('input', () => {
      const q = search.value.trim().toLowerCase();
      cards.forEach(c => {
        const t = (c.getAttribute('data-title') || '').toLowerCase();
        c.style.display = (!q || t.includes(q)) ? '' : 'none';
      });
    });
  }
})();
