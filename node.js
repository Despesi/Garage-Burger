// ── Tab Filter
    const tabs = document.querySelectorAll('.tab-btn');
    const cards = document.querySelectorAll('.menu-card');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const filter = tab.dataset.filter;
        cards.forEach(card => {
          card.classList.toggle('visible', card.dataset.category === filter);
        });
      });
    });

    // ── Add to cart feedback
    document.querySelectorAll('.add-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const original = this.textContent;
        this.textContent = '✓';
        this.style.background = '#2a9d5c';
        setTimeout(() => {
          this.textContent = original;
          this.style.background = '';
        }, 1200);
      });
    });

    // ── Scroll reveal
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.step-card, .menu-card, .info-box, .contact-item').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity .5s ease, transform .5s ease';
      observer.observe(el);
    });