const params = new URLSearchParams(location.search);
const MANIFEST_URL = params.get("manifest");

let pages = [];
let index = 0;
let scale = 1;

const viewer = document.getElementById("viewer");

/* LOAD MANIFEST */
fetch(MANIFEST_URL)
  .then(r => r.json())
  .then(m => {
    pages = m.pages.map(p => m.baseUrl + p);
    restore();
    render();
  });

function render() {
  viewer.innerHTML = "";

  if (isDesktop()) {
    renderSpread();
  } else {
    renderSingle();
  }
}

function renderSingle() {
  viewer.appendChild(img(pages[index]));
}

function renderSpread() {
  viewer.appendChild(img(pages[index]));
  if (pages[index + 1]) viewer.appendChild(img(pages[index + 1]));
}

function img(src) {
  const i = document.createElement("img");
  i.className = "page";
  i.src = src;
  i.style.transform = `scale(${scale})`;
  return i;
}

function isDesktop() {
  return window.innerWidth >= 900;
}

window.addEventListener("resize", render);

/* NAV */
function next() {
  index += isDesktop() ? 2 : 1;
  if (index >= pages.length) index = pages.length - 1;
  save();
  render();
}

function prev() {
  index -= isDesktop() ? 2 : 1;
  if (index < 0) index = 0;
  save();
  render();
}

/* ZOOM */
function zoomIn() {
  scale = Math.min(2, scale + 0.1);
  render();
}
function zoomOut() {
  scale = Math.max(0.6, scale - 0.1);
  render();
}

/* SWIPE MOBILE */
let startX = 0;
viewer.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
});
viewer.addEventListener("touchend", e => {
  const dx = e.changedTouches[0].clientX - startX;
  if (dx < -50) next();
  if (dx > 50) prev();
});

/* SAVE POSITION */
function save() {
  localStorage.setItem(MANIFEST_URL, index);
}
function restore() {
  const i = localStorage.getItem(MANIFEST_URL);
  if (i) index = parseInt(i);
}
