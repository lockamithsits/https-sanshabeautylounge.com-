function forwardOldPriceLink() {
  const match = location.hash.match(/^#pricing(?:[/](hair|nails|brows-lashes|makeup|waxing))?$/);
  if (match) location.replace(match[1] ? 'prices.html?category=' + match[1] : 'prices.html');
}

forwardOldPriceLink();
window.addEventListener('hashchange', forwardOldPriceLink);

const header = document.querySelector('.header');
const menu = document.querySelector('#menu');
const menuToggle = document.querySelector('.menu-toggle');
header.classList.add('is-enhanced');

function setMenu(open) {
  menu.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
}

menuToggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', event => {
  if (event.target.closest('a') && menu.classList.contains('open')) {
    setMenu(false);
    menuToggle.focus();
  }
});
header.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    menuToggle.focus();
  }
});

const dialog = document.querySelector('#photo-dialog');
if (dialog) {
  const photos = [...document.querySelectorAll('.gallery a')];
  const image = dialog.querySelector('figure img');
  const caption = dialog.querySelector('figcaption');
  let active = 0;
  let trigger;

  function showPhoto(index) {
    active = (index + photos.length) % photos.length;
    const photo = photos[active];
    image.src = photo.href;
    image.alt = photo.querySelector('img').alt;
    caption.textContent = image.alt;
  }

  photos.forEach((photo, index) => photo.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    trigger = photo;
    showPhoto(index);
    dialog.showModal();
  }));
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('[aria-label="Previous photo"]').addEventListener('click', () => showPhoto(active - 1));
  dialog.querySelector('[aria-label="Next photo"]').addEventListener('click', () => showPhoto(active + 1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showPhoto(active - 1);
    if (event.key === 'ArrowRight') showPhoto(active + 1);
  });
  dialog.addEventListener('close', () => trigger?.focus());
}

if (window.IntersectionObserver && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const entrances = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.dataset.entered = '';
        entrances.unobserve(entry.target);
      }
    }
  }, { threshold: 0.2 });
  document.querySelectorAll('.section-heading, .studio-copy').forEach(section => entrances.observe(section));
}

