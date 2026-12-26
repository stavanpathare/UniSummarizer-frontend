(() => {
  const P = {
    upload: 'M12 16V4m-5 5 5-5 5 5M4 20h16',
    book: 'M12 6c-2-2-5-2-9-1v14c4-1 7-1 9 1 2-2 5-2 9-1V5c-4-1-7-1-9 1zm0 0v14',
    cards: 'M8 8h13v12H8zM4 16V4h13',
    quiz: 'M9 11l3 3 9-9M20 12v8H4V4h11',
    out: 'M9 4H4v16h5M16 8l4 4-4 4M20 12H9',
    text: 'M5 6h14M5 12h14M5 18h9',
    mic: 'M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3'
  };
  const add = (sel, name) => document.querySelectorAll(sel).forEach(el =>
    el.insertAdjacentHTML('afterbegin', `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[name]}"/></svg>`));

  add('.nav a[href="upload.html"], .nav-links a[href="upload.html"], .hero-actions a[href="upload.html"], .page-upload .upload-container > .card:first-child h2', 'upload');
  add('a.nav-link[href="dashboard.html"], .nav-links a[href="dashboard.html"], .grid-3 .card:nth-child(1) h3, .result-box:nth-child(1) h2', 'book');
  add('.nav-links a[href="flashcards.html"], .grid-3 .card:nth-child(2) h3, .result-box:nth-child(3) h2', 'cards');
  add('.nav-links a[href="mcqs.html"], .grid-3 .card:nth-child(3) h3, .result-box:nth-child(4) h2', 'quiz');
  add('.nav-links .logout', 'out');
  add('a[href="upload.html#paste"], #paste h2, .result-box:nth-child(2) h2', 'text');
  add('a[href="upload.html#audio"], #audio h2', 'mic');

  const bar = document.querySelector('.header, .auth-topbar');
  if (bar) addEventListener('scroll', () => bar.classList.toggle('scrolled', scrollY > 8), { passive: true });

  // Skeletons for containers that fill after an API call
  document.querySelectorAll('#stats-root, #recent-list, #flashcards-root, #mcq-root').forEach(el => {
    if (el.children.length) return;
    el.classList.add('skeleton');
    const done = () => { el.classList.replace('skeleton', 'sk-done'); };
    const watch = new MutationObserver(() => { if (el.children.length) { done(); watch.disconnect(); } });
    watch.observe(el, { childList: true });
    setTimeout(done, 60000); // allows for a slow backend cold start
  });
})();
