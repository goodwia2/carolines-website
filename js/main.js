// Builds the gallery from the `artworks` list and handles filters + lightbox.

const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");

let visible = [];     // artworks currently shown (after filtering)
let current = 0;      // index into `visible` for the lightbox

function renderGallery(filter) {
  visible = artworks.filter((a) => filter === "all" || a.type === filter);
  gallery.innerHTML = "";

  visible.forEach((art, i) => {
    const item = document.createElement("button");
    item.className = "gallery-item";
    item.setAttribute("aria-label", `View ${art.title}`);
    item.innerHTML = `
      <img src="${art.image}" alt="${art.title}" loading="lazy">
      ${art.sold ? '<span class="sold">Sold</span>' : ""}
      <span class="caption">
        <strong>${art.title}</strong>
        <small>${art.details}</small>
      </span>`;
    item.addEventListener("click", () => openLightbox(i));
    gallery.appendChild(item);
  });
}

// Filter buttons
document.querySelectorAll(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    btn.classList.add("active");
    renderGallery(btn.dataset.filter);
  });
});

// Lightbox
function showInLightbox(i) {
  current = (i + visible.length) % visible.length;
  const art = visible[current];
  lightboxImg.src = art.image;
  lightboxImg.alt = art.title;
  lightboxCaption.innerHTML = `<strong>${art.title}</strong> ${art.details}${art.sold ? " · Sold" : ""}`;
}

function openLightbox(i) {
  showInLightbox(i);
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showInLightbox(current - 1));
lightbox.querySelector(".lightbox-next").addEventListener("click", () => showInLightbox(current + 1));
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") showInLightbox(current - 1);
  if (e.key === "ArrowRight") showInLightbox(current + 1);
});

document.getElementById("year").textContent = new Date().getFullYear();
renderGallery("all");
