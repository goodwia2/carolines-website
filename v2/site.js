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
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

// ---------- Enquiry form ----------
// NOTE: this form doesn't send anything yet. It only shows a thank-you message.
// Hook it up to a form service (e.g. Formspree) before relying on it.
const enquiry = document.createElement('dialog');
enquiry.className = 'enquiry';
enquiry.setAttribute('aria-label', 'Enquiry form');
document.body.appendChild(enquiry);

function openEnquiry(art) {
  const options = artworks.map(a =>
    `<option value="${a.id}"${art === a ? ' selected' : ''}>${a.title}${a.sold ? ' (sold)' : ''}</option>`).join('');

  enquiry.innerHTML = `
    <div class="enquiry__inner">
      <div class="enquiry__top">
        <span class="eyebrow">Enquiry</span>
        <button class="icon-btn" data-close aria-label="Close">✕</button>
      </div>
      <h2>${art ? (art.sold ? 'Ask about similar work' : 'Enquire to purchase') : 'Get in touch'}</h2>
      <p class="enquiry__lede">Fill in a few details and Caroline will get back to you personally.</p>

      ${art ? `
        <div class="enquiry__piece">
          <img src="${img(art)}" alt="">
          <div><strong>${art.title}</strong><span>${art.sold ? 'Sold' : `${price(art)} AUD`}${size(art) ? ` · ${size(art)}` : ''}</span></div>
        </div>` : ''}

      <form class="form">
        ${art ? `<input type="hidden" name="painting" value="${art.id}">` : `
          <label class="field">
            <span>Painting <small>(optional)</small></span>
            <select name="painting"><option value="">General enquiry or commission</option>${options}</select>
          </label>`}

        <fieldset>
          <legend>I'd like to</legend>
          <div class="choices">
            ${[
              [art && art.sold ? 'Ask about similar work' : 'Buy this painting', true],
              ['Arrange a viewing'],
              ['Ask about delivery or framing'],
              ['Commission a painting'],
              ['Something else'],
            ].map(([label, checked]) => `
              <label><input type="radio" name="reason" value="${label}"${checked ? ' checked' : ''}><span>${label}</span></label>`).join('')}
          </div>
        </fieldset>

        <div class="form__row">
          <label class="field"><span>First name</span><input name="first" autocomplete="given-name" required></label>
          <label class="field"><span>Last name</span><input name="last" autocomplete="family-name" required></label>
        </div>

        <label class="field"><span>Email</span><input type="email" name="email" autocomplete="email" required></label>

        <div class="form__row">
          <label class="field"><span>Phone <small>(optional)</small></span><input type="tel" name="phone" autocomplete="tel"></label>
          <label class="field"><span>Suburb &amp; state <small>(for delivery)</small></span><input name="location" autocomplete="address-level2"></label>
        </div>

        <fieldset>
          <legend>Best way to reach you</legend>
          <div class="choices">
            <label><input type="radio" name="contact" value="Email" checked><span>Email</span></label>
            <label><input type="radio" name="contact" value="Phone"><span>Phone</span></label>
          </div>
        </fieldset>

        <label class="field">
          <span>Message <small>(optional)</small></span>
          <textarea name="message" placeholder="Any questions about the painting, framing, delivery or timing?"></textarea>
        </label>

        <label class="check"><input type="checkbox" name="updates"> Let me know when new paintings are available</label>

        <button class="button" type="submit">Send enquiry <span aria-hidden="true">→</span></button>
      </form>
    </div>`;

  enquiry.querySelector('form').addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(e.target);
    const chosen = artworks.find(a => a.id === data.get('painting'));
    enquiry.querySelector('.enquiry__inner').innerHTML = `
      <div class="enquiry__top"><span class="eyebrow">Enquiry</span><button class="icon-btn" data-close aria-label="Close">✕</button></div>
      <div class="enquiry__done">
        <h2>Thank you, ${data.get('first').replace(/[<>&"]/g, '')}.</h2>
        <p>Your enquiry${chosen ? ` about <strong>${chosen.title}</strong>` : ''} is with Caroline, and she'll be in touch soon.
           If you don't hear back in a few days, message her on <a href="${INSTAGRAM}" target="_blank" rel="noopener">Instagram</a>.</p>
        <button class="button button--ghost" data-close>Keep browsing</button>
      </div>`;
  });

  enquiry.showModal();
}

// Play the slide-out before actually closing
function closeEnquiry() {
  if (!enquiry.open || enquiry.classList.contains('is-closing')) return;
  let timer;
  const done = e => { if (!e || e.animationName === 'slide-out') finish(); };
  const finish = () => {
    clearTimeout(timer);
    enquiry.removeEventListener('animationend', done);
    enquiry.classList.remove('is-closing');
    enquiry.close();
  };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();
  enquiry.classList.add('is-closing');
  enquiry.addEventListener('animationend', done);
  timer = setTimeout(finish, 900);   // backup in case the animation never reports finishing
}

enquiry.addEventListener('click', e => {
  if (e.target === enquiry || e.target.closest('[data-close]')) closeEnquiry();
});

// Esc key: slide out too, instead of vanishing
enquiry.addEventListener('cancel', e => { e.preventDefault(); closeEnquiry(); });

// Any link or button marked data-enquire opens the form (data-enquire="<painting id>" to preselect one)
document.addEventListener('click', e => {
  const trigger = e.target.closest('[data-enquire]');
  if (!trigger) return;
  e.preventDefault();
  openEnquiry(artworks.find(a => a.id === trigger.dataset.enquire));
});

// ---------- Heading font picker ----------
// Add ?fonts to the address to compare heading fonts. The choice is remembered in
// this browser only; visitors always see the default set at the top of style.css.
const headingFonts = [
  { name: 'Alte Haas Grotesk', css: 'var(--sans)', weight: 700, tracking: '-.02em' },
  { name: 'Fraunces', css: '"Fraunces", serif', weight: 600, tracking: '-.02em', google: 'Fraunces:opsz,wght@9..144,600' },
  { name: 'Instrument Serif', css: '"Instrument Serif", serif', weight: 400, tracking: '-.01em', google: 'Instrument+Serif' },
  { name: 'Playfair Display', css: '"Playfair Display", serif', weight: 600, tracking: '-.01em', google: 'Playfair+Display:wght@600' },
  { name: 'Cormorant Garamond', css: '"Cormorant Garamond", serif', weight: 600, tracking: '-.01em', google: 'Cormorant+Garamond:wght@600' },
  { name: 'DM Serif Display', css: '"DM Serif Display", serif', weight: 400, tracking: '-.01em', google: 'DM+Serif+Display' },
  { name: 'Bricolage Grotesque', css: '"Bricolage Grotesque", sans-serif', weight: 700, tracking: '-.03em', google: 'Bricolage+Grotesque:opsz,wght@12..96,700' },
];

function useHeadingFont(name) {
  const f = headingFonts.find(f => f.name === name) || headingFonts[0];
  if (f.google && !document.querySelector(`link[data-font="${f.name}"]`)) {
    document.head.insertAdjacentHTML('beforeend',
      `<link rel="stylesheet" data-font="${f.name}" href="https://fonts.googleapis.com/css2?family=${f.google}&display=swap">`);
  }
  const root = document.documentElement.style;
  root.setProperty('--heading', f.css);
  root.setProperty('--heading-weight', f.weight);
  root.setProperty('--heading-tracking', f.tracking);
  localStorage.setItem('headingFont', f.name);
  document.querySelectorAll('.font-picker button').forEach(b => b.setAttribute('aria-pressed', b.dataset.font === f.name));
}

if (new URLSearchParams(location.search).has('fonts')) sessionStorage.setItem('fontPicker', '1');
if (sessionStorage.getItem('fontPicker')) {
  // Load every option once so each button previews in its own font
  document.head.insertAdjacentHTML('beforeend',
    `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${headingFonts.filter(f => f.google).map(f => 'family=' + f.google).join('&')}&display=swap">`);
  const picker = document.createElement('div');
  picker.className = 'font-picker';
  picker.innerHTML = `<p>Heading font</p>${headingFonts.map(f =>
    `<button data-font="${f.name}" style="font-family:${f.css.replace(/"/g, "'")};font-weight:${f.weight}">${f.name}</button>`).join('')}
    <small>Only you can see this. It follows you to every page.</small>`;
  picker.addEventListener('click', e => e.target.dataset.font && useHeadingFont(e.target.dataset.font));
  document.body.appendChild(picker);
  useHeadingFont(localStorage.getItem('headingFont'));
}
