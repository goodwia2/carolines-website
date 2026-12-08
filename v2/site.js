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

// ---------- Font picker ----------
// Add ?fonts to the address to compare heading and logo fonts. Choices are remembered in
// this browser only; visitors always see the defaults set at the top of style.css.
const fontGroups = [
  {
    title: 'Heading font',
    key: 'headingFont',
    options: [
      { name: 'Alte Haas Grotesk', css: 'var(--sans)', vars: { '--heading-weight': 700, '--heading-tracking': '-.02em' } },
      { name: 'Fraunces', css: '"Fraunces", serif', google: 'Fraunces:opsz,wght@9..144,600', vars: { '--heading-weight': 600, '--heading-tracking': '-.02em' } },
      { name: 'Instrument Serif', css: '"Instrument Serif", serif', google: 'Instrument+Serif', vars: { '--heading-weight': 400, '--heading-tracking': '-.01em' } },
      { name: 'Playfair Display', css: '"Playfair Display", serif', google: 'Playfair+Display:wght@600', vars: { '--heading-weight': 600, '--heading-tracking': '-.01em' } },
      { name: 'Cormorant Garamond', css: '"Cormorant Garamond", serif', google: 'Cormorant+Garamond:wght@600', vars: { '--heading-weight': 600, '--heading-tracking': '-.01em' } },
      { name: 'DM Serif Display', css: '"DM Serif Display", serif', google: 'DM+Serif+Display', vars: { '--heading-weight': 400, '--heading-tracking': '-.01em' } },
      { name: 'Bricolage Grotesque', css: '"Bricolage Grotesque", sans-serif', google: 'Bricolage+Grotesque:opsz,wght@12..96,700', vars: { '--heading-weight': 700, '--heading-tracking': '-.03em' } },
      { name: 'Gloock', css: '"Gloock", serif', google: 'Gloock', vars: { '--heading-weight': 400, '--heading-tracking': '-.01em' } },
      { name: 'Young Serif', css: '"Young Serif", serif', google: 'Young+Serif', vars: { '--heading-weight': 400, '--heading-tracking': '-.02em' } },
      // Your fonts: only on your Mac (v2/local-fonts.css), not licensed for the live site
      ...['American Scribe', 'Hey Pencil', 'Modern Prestige', 'Herencia'].map(name =>
        ({ name, css: `"${name}", cursive`, local: true, vars: { '--heading-weight': 400, '--heading-tracking': '0' } })),
    ],
    apply: f => ({ '--heading': f.css, ...f.vars }),
  },
  {
    title: 'Logo font',
    key: 'logoFont',
    // scale evens out how big each font looks at the same size
    options: [
      { name: 'Miss Fajardose', css: 'var(--script)', scale: 1 },
      { name: 'Pinyon Script', css: '"Pinyon Script", cursive', google: 'Pinyon+Script', scale: .62 },
      { name: 'Great Vibes', css: '"Great Vibes", cursive', google: 'Great+Vibes', scale: .66 },
      { name: 'Italianno', css: '"Italianno", cursive', google: 'Italianno', scale: .9 },
      { name: 'Mrs Saint Delafield', css: '"Mrs Saint Delafield", cursive', google: 'Mrs+Saint+Delafield', scale: .88 },
      { name: 'Cormorant italic', css: '"Cormorant Garamond", serif', google: 'Cormorant+Garamond:ital,wght@1,500', scale: .62, style: 'italic', weight: 500 },
      { name: 'Fraunces italic', css: '"Fraunces", serif', google: 'Fraunces:ital,opsz,wght@1,9..144,400', scale: .54, style: 'italic' },
      { name: 'Spaced capitals', css: 'var(--sans)', scale: .34, weight: 700, tracking: '.28em', caps: true },
      // Your fonts: only on your Mac (v2/local-fonts.css), not licensed for the live site
      { name: 'American Scribe', css: '"American Scribe", cursive', scale: .86, local: true },
      { name: 'Hey Pencil', css: '"Hey Pencil", cursive', scale: .76, local: true },
      { name: 'Modern Prestige', css: '"Modern Prestige", cursive', scale: .7, local: true },
      { name: 'Herencia', css: '"Herencia", cursive', scale: .84, local: true },
    ],
    apply: f => ({
      '--logo-font': f.css, '--logo-scale': f.scale, '--logo-weight': f.weight || 400,
      '--logo-tracking': f.tracking || 0, '--logo-case': f.caps ? 'uppercase' : 'none', '--logo-style': f.style || 'normal',
    }),
  },
];

function useFont(group, name) {
  const f = group.options.find(f => f.name === name) || group.options[0];
  Object.entries(group.apply(f)).forEach(([k, v]) => document.documentElement.style.setProperty(k, v));
  localStorage.setItem(group.key, f.name);
  document.querySelectorAll(`.font-picker [data-group="${group.key}"]`).forEach(b =>
    b.setAttribute('aria-pressed', b.dataset.font === f.name));
}

if (new URLSearchParams(location.search).has('fonts')) sessionStorage.setItem('fontPicker', '1');
if (sessionStorage.getItem('fontPicker')) {
  // Load every option once so each button previews in its own font
  const families = fontGroups.flatMap(g => g.options).filter(f => f.google).map(f => 'family=' + f.google);
  document.head.insertAdjacentHTML('beforeend',
    `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${families.join('&')}&display=swap">`);

  const picker = document.createElement('div');
  picker.className = 'font-picker';
  picker.innerHTML = '<button class="font-picker__toggle" aria-expanded="true">Fonts <span>Hide</span></button>' + fontGroups.map(g => `<p>${g.title}</p>${g.options.map((f, i, all) => `
    ${f.local && !all[i - 1].local ? '<small class="is-local">Your fonts (only on your Mac)</small>' : ''}
    <button${f.local ? ' class="is-local"' : ''} data-group="${g.key}" data-font="${f.name}" style="font-family:${f.css.replace(/"/g, "'")};font-weight:${f.weight || (f.vars && f.vars['--heading-weight']) || 400};font-style:${f.style || 'normal'}${f.scale ? `;font-size:${Math.max(15, Math.round(34 * f.scale))}px` : ''}">${f.name}</button>`).join('')}`).join('<hr>')
    + '<small>Only you can see this. It follows you to every page.</small>';
  picker.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.classList.contains('font-picker__toggle')) return setCollapsed(!picker.classList.contains('is-collapsed'));
    useFont(fontGroups.find(g => g.key === b.dataset.group), b.dataset.font);
  });
  // Tuck the picker away to see the whole page; remembered across pages
  const setCollapsed = on => {
    picker.classList.toggle('is-collapsed', on);
    picker.querySelector('.font-picker__toggle').setAttribute('aria-expanded', !on);
    picker.querySelector('.font-picker__toggle span').textContent = on ? 'Show' : 'Hide';
    sessionStorage.setItem('fontPickerCollapsed', on ? '1' : '');
  };
  document.body.appendChild(picker);

  // Your own font files only exist on your Mac, so only show them if they load
  const local = document.createElement('link');
  local.rel = 'stylesheet';
  local.href = 'local-fonts.css';
  local.onload = () => picker.classList.add('has-local');
  document.head.appendChild(local);

  setCollapsed(!!sessionStorage.getItem('fontPickerCollapsed'));
  fontGroups.forEach(g => useFont(g, localStorage.getItem(g.key)));
}
