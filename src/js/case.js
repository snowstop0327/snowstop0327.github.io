import '../scss/snow.scss';
import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

// ── 返回頂部按鈕 ───────────────────────────────
const goTop = document.querySelector('.go-top');
const OFFSET = 200;
const FADE_OFFSET = 1200;

window.addEventListener('scroll', () => {
  if (!goTop) return;
  const scrollY = window.scrollY;
  goTop.classList.toggle('is-visible', scrollY > OFFSET);
  goTop.classList.toggle('fade-out', scrollY > FADE_OFFSET);
}, { passive: true });

goTop?.addEventListener('click', e => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── 燈箱（GLightbox 接管 data-featherlight 元素）──
GLightbox({
  selector: 'a[data-featherlight="image"]',
  touchNavigation: true,
  loop: true,
  closeButton: true,
});
