const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => nav.classList.toggle('sh', window.scrollY > 40));

  const revEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('vis');
      e.target.querySelectorAll('.bar-fill[data-w]').forEach(b => b.style.width = b.dataset.w + '%');
    });
  }, { threshold: 0.1 });
  revEls.forEach(el => io.observe(el));

  document.querySelectorAll('.bar-fill[data-w]').forEach(b => {
    const bio = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { b.style.width = b.dataset.w + '%'; bio.unobserve(b); }});
    }, { threshold: 0.4 });
    bio.observe(b);
  });