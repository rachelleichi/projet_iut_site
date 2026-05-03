 /* ── Counter animation ── */
  function animateCounter(el, target, duration) {
    let start = null;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(ease * target);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  let countersStarted = false;
  function startCounters() {
    if (countersStarted) return;
    countersStarted = true;
    animateCounter(document.getElementById('cnt-years'), 6, 1200);
    animateCounter(document.getElementById('cnt-projects'), 43, 1400);
    animateCounter(document.getElementById('cnt-engineers'), 4, 1600);
  }

  /* ── Scroll reveal ── */
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        if (e.target.closest('#hero') || document.querySelector('.hero-cards').contains(e.target)) startCounters();
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => observer.observe(el));

  /* Start counters when hero cards are visible */
  const heroCards = document.querySelector('.hero-cards');
  const heroObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) startCounters();
  }, { threshold: 0.5 });
  heroObs.observe(heroCards);

 /* ── Gestion de la Modale Corrigée ── */
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById("topicModal");
    const btn = document.getElementById("openModal");
    const span = document.getElementById("closeModal");

    if (btn && modal && span) {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.style.display = "flex";
            // SUPPRIME LA LIGNE : document.body.style.overflow = "hidden"; 
        });

        const closeModalFunc = () => {
            modal.style.display = "none";
            // SUPPRIME LA LIGNE : document.body.style.overflow = "auto";
        };

        span.addEventListener('click', closeModalFunc);

        modal.addEventListener('click', (event) => {
            if (event.target === modal) {
                closeModalFunc();
            }
        });
    }
});

