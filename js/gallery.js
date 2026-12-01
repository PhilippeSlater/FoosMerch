/*
  Galerie de photos fixes (pas de rotation) : affiche product.photos une par
  une, avec des flèches précédent/suivant. Le premier élément peut être le
  design plat seul (wrap.*), ajouté tel quel par generate-catalog.ps1.
  Une vidéo (.mp4/.webm/.mov) dans photos/ s'affiche avec un lecteur.
*/

function isVideo(src) {
  return /\.(mp4|webm|mov)$/i.test(src);
}

const Gallery = (function () {
  let stageEl, imgEl, videoEl, prevBtn, nextBtn, dotsEl;
  let photos = [];
  let currentIndex = 0;
  let zoomed = false;

  const ZOOM_SCALE = 2.4;

  function init(stage, img, video, prev, next, dots) {
    stageEl = stage;
    imgEl = img;
    videoEl = video;
    prevBtn = prev;
    nextBtn = next;
    dotsEl = dots;

    prevBtn.addEventListener("click", () => step(-1));
    nextBtn.addEventListener("click", () => step(1));
    document.addEventListener("keydown", (e) => {
      if (stageEl.closest(".modal").classList.contains("hidden")) return;
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "Escape" && zoomed) setZoom(false);
    });

    imgEl.addEventListener("click", (e) => {
      if (!zoomed) {
        setZoomOrigin(e);
        setZoom(true);
      } else {
        setZoom(false);
      }
    });
    imgEl.addEventListener("pointermove", (e) => {
      if (zoomed) setZoomOrigin(e);
    });
  }

  function setZoomOrigin(e) {
    const rect = imgEl.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    imgEl.style.transformOrigin = `${Math.max(0, Math.min(100, x))}% ${Math.max(0, Math.min(100, y))}%`;
  }

  function setZoom(on) {
    zoomed = on;
    imgEl.classList.toggle("zoomed", zoomed);
    imgEl.style.transform = zoomed ? `scale(${ZOOM_SCALE})` : "";
  }

  function step(delta) {
    if (photos.length < 2) return;
    currentIndex = (currentIndex + delta + photos.length) % photos.length;
    render();
  }

  function render() {
    setZoom(false);
    const src = photos[currentIndex];
    const video = isVideo(src);
    videoEl.pause();
    imgEl.hidden = video;
    videoEl.hidden = !video;
    if (video) {
      if (videoEl.getAttribute("src") !== src) videoEl.src = src;
      videoEl.play().catch(() => {});
    } else {
      imgEl.src = src;
    }

    const multi = photos.length > 1;
    prevBtn.hidden = !multi;
    nextBtn.hidden = !multi;

    dotsEl.innerHTML = multi
      ? photos.map((_, i) => `<span class="dot${i === currentIndex ? " active" : ""}"></span>`).join("")
      : "";
  }

  function show(product) {
    photos = product.photos && product.photos.length ? product.photos : [];
    currentIndex = 0;
    if (photos.length) render();
    else imgEl.removeAttribute("src");
  }

  // Arrête la vidéo quand on ferme la fenêtre.
  function stop() {
    videoEl.pause();
  }

  return { init, show, stop };
})();
