// Shared bits for the redesigned pages. Painting details come from ../js/artworks.js.

document.documentElement.classList.add('js');

const img = a => '../' + a.image;

const inches = cm => (cm / 2.54).toFixed(1).replace(/\.0$/, '');

const size = a => a.width && a.height ? `${a.height} × ${a.width} cm` : '';

const price = a => a.sold ? 'Sold' : `$${a.price.toLocaleString('en-AU')}`;

const enquireLink = a => CONTACT_EMAIL
  ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(a ? `Enquiry: ${a.title}` : 'Painting enquiry')}`
  : INSTAGRAM;

// One painting with its caption, used on every page
function card(a, lazy = true) {
  return `
    <a class="card" href="painting.html?p=${a.id}">
      <div class="card__frame"><img src="${img(a)}" alt="${a.title} by ${ARTIST}"${lazy ? ' loading="lazy"' : ''}></div>
      <div class="card__caption">
        <div>
          <div class="card__title">${a.title}</div>
          ${size(a) ? `<div class="card__meta">${size(a)}</div>` : ''}
        </div>
        <div class="card__price${a.sold ? ' card__price--sold' : ''}">${price(a)}</div>
      </div>
    </a>`;
}

// Fade things in as they scroll into view
function reveal(root = document) {
  const items = root.querySelectorAll('.reveal:not(.is-in)');
  if (!('IntersectionObserver' in window)) return items.forEach(el => el.classList.add('is-in'));
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  items.forEach(el => io.observe(el));
}

// Header turns solid once you scroll past the top
const header = document.querySelector('.header');
const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

document.querySelectorAll('[data-instagram]').forEach(a => a.href = INSTAGRAM);
document.querySelectorAll('[data-enquire]').forEach(a => a.href = enquireLink());
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
