const cursor = document.getElementById('cursor');
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });
  document.querySelectorAll('a, button, .proj-card, .skill-pill, .stat-box').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('expand'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('expand'));
  });

  // Nav scroll
  window.addEventListener('scroll', () => {
    document.querySelector('nav').style.background =
      scrollY > 40 ? 'rgba(10,10,10,0.9)' : 'transparent';
  });

  // Reveal on scroll
  const obs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 120);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

  // Send button
  document.getElementById('send-btn').addEventListener('click', function() {
    this.textContent = 'Message Sent ✓';
    this.style.background = '#00ff88';
    setTimeout(() => {
      this.textContent = 'Send Message →';
      this.style.background = '';
    }, 2500);
  });