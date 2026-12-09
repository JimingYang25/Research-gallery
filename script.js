(() => {
  // 1. Category filter pills
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));

      projectItems.forEach((item) => {
        const cats = (item.dataset.categories || '').split(/\s+/);
        const visible = target === 'all' || cats.includes(target);
        item.classList.toggle('is-hidden', !visible);
      });
    });
  });

  // 2. Lightbox modal for full-res technical figures
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const backdrop = lightbox.querySelector('.lightbox-backdrop');

  const openLightbox = (src, caption, alt) => {
    lightboxImg.src = src;
    lightboxImg.alt = alt || caption || 'Expanded figure';
    lightboxCaption.textContent = caption || '';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    lightboxImg.src = '';
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.fig-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const img = btn.querySelector('img');
      openLightbox(btn.dataset.lightbox, btn.dataset.caption, img ? img.alt : '');
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  backdrop.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
  });

  // 3. Pause off-screen looping videos to keep interviewer browsers snappy
  const videos = document.querySelectorAll('.gallery-video');
  if ('IntersectionObserver' in window && videos.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const vid = entry.target;
          if (entry.isIntersecting) {
            if (vid.muted && vid.paused) vid.play().catch(() => {});
          } else if (!vid.paused) {
            vid.pause();
          }
        });
      },
      { threshold: 0.15 }
    );
    videos.forEach((v) => io.observe(v));
  }
})();
