import '../scss/snow.scss';

// ── 漢堡菜單 ──────────────────────────────────
const burger = document.getElementById('navbarBurger');
const menu = document.querySelector('.navbar-menu');

burger?.addEventListener('click', () => {
  burger.classList.toggle('close');
  menu?.classList.toggle('is-active');
});
document.querySelectorAll('.top-nav > li').forEach(li => {
  li.addEventListener('click', () => {
    menu?.classList.remove('is-active');
    burger?.classList.remove('close');
  });
});

// ── Header 固定/隱藏（捲過首屏後顯示 sticky nav）──
window.addEventListener('scroll', () => {
  document.body.classList.toggle('fixed-hide', window.scrollY < window.innerHeight + 2);
}, { passive: true });

// ── 平滑捲動（補償固定 navbar 80px 高度）──────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
    }
  });
});

// ── 導航 Highlight（IntersectionObserver）──────────
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(({ target, isIntersecting }) => {
    const link = document.querySelector(`.scroll-target[href="#${target.id}"]`);
    if (link) link.classList.toggle('is-active', isIntersecting);
  });
}, {
  rootMargin: '-80px 0px -50% 0px',
  threshold: 0,
});
['about', 'skill', 'portfolio'].forEach(id => {
  const el = document.getElementById(id);
  if (el) navObserver.observe(el);
});

// ── 進度條（IntersectionObserver，只觸發一次）──────
const skillSection = document.getElementById('skill');
if (skillSection) {
  const progressObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      document.querySelectorAll('#skill .progress > span').forEach(span => {
        span.style.width = (span.dataset.progress || '0') + '%';
      });
      progressObserver.disconnect();
    }
  }, { threshold: 0.3 });
  progressObserver.observe(skillSection);
}

// ── Timeline 進場動畫（IntersectionObserver）──────
const timelineObserver = new IntersectionObserver(entries => {
  entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) {
      target.classList.remove('is-visibility-hidden');
      target.classList.add('is-move-in');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.timeline-block').forEach(block => {
  block.classList.add('is-visibility-hidden');
  timelineObserver.observe(block);
});
