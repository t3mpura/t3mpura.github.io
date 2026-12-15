/* Add every gallery photo to this one list. No event labels are needed. */
const GALLERY_IMAGES = [
  "assets/gallery/1.jpg",
  "assets/gallery/2.jpg",
  "assets/gallery/3.jpg",
  "assets/gallery/9.jpg",
  "assets/gallery/4.jpg",
  "assets/gallery/15.jpg",
  "assets/gallery/5.jpg",
  "assets/gallery/6.jpg",
  "assets/gallery/7.jpg",
  "assets/gallery/14.jpg",
  "assets/gallery/8.jpg",
  "assets/gallery/11.jpg",
  "assets/gallery/12.jpg",
  "assets/gallery/13.jpg",
  "assets/gallery/10.jpg",
  "assets/gallery/16.jpg",
  "assets/gallery/17.jpg",
  "assets/gallery/18.jpg",
  "assets/gallery/19.jpg",
  "assets/gallery/20.jpg",
];

(function () {
  const gridEl = document.querySelector(".gallery-grid");
  const emptyEl = document.querySelector(".gallery-empty");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  if (!gridEl) return;

  const activeImages = [...GALLERY_IMAGES];
  let lightboxImages = activeImages;
  for (let i = activeImages.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [activeImages[i], activeImages[j]] = [activeImages[j], activeImages[i]];
  }
  let activeIndex = 0;

  function renderGrid() {
    gridEl.innerHTML = "";

    if (activeImages.length === 0) {
      emptyEl.hidden = false;
      return;
    }
    emptyEl.hidden = true;

    activeImages.forEach((src, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("aria-label", `Open photo ${i + 1}`);
      const img = document.createElement("img");
      img.src = src.replace("assets/gallery/", "assets/gallery/thumbs/");
      img.loading = "lazy";
      img.decoding = "async";
      img.alt = `Gallery photo ${i + 1}`;
      btn.appendChild(img);
      btn.addEventListener("click", () => openLightbox(activeImages, i));
      gridEl.appendChild(btn);
    });
  }

  function openLightbox(images, index) {
    stopAboutSlideshow();
    lightboxImages = images;
    activeIndex = index;
    lightboxImg.src = lightboxImages[activeIndex];
    lightbox.hidden = false;
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    startAboutSlideshow();
  }

  function step(delta) {
    if (lightboxImages.length === 0) return;
    activeIndex = (activeIndex + delta + lightboxImages.length) % lightboxImages.length;
    lightboxImg.src = lightboxImages[activeIndex];
  }

  const aboutPhoto = document.querySelector(".about-photo-trigger");
  const aboutSlides = aboutPhoto ? [...aboutPhoto.querySelectorAll(".about-photo-slide")] : [];
  for (let i = aboutSlides.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [aboutSlides[i], aboutSlides[j]] = [aboutSlides[j], aboutSlides[i]];
  }
  aboutSlides.forEach((slide, i) => {
    aboutPhoto.appendChild(slide);
    slide.classList.toggle("is-active", i === 0);
  });
  const aboutImages = aboutSlides.map((slide) => slide.src);
  let aboutIndex = 0;
  let aboutTimer;

  function stopAboutSlideshow() {
    clearInterval(aboutTimer);
    aboutTimer = undefined;
  }

  function startAboutSlideshow() {
    if (!aboutPhoto || aboutTimer || document.hidden || lightbox && !lightbox.hidden ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    aboutTimer = setInterval(() => {
      aboutSlides[aboutIndex].classList.remove("is-active");
      aboutIndex = (aboutIndex + 1) % aboutSlides.length;
      aboutSlides[aboutIndex].classList.add("is-active");
    }, 5000);
  }

  if (aboutPhoto) {
    aboutPhoto.addEventListener("click", () => openLightbox(aboutImages, aboutIndex));
    aboutPhoto.addEventListener("pointerenter", stopAboutSlideshow);
    aboutPhoto.addEventListener("pointerleave", startAboutSlideshow);
    aboutPhoto.addEventListener("focus", stopAboutSlideshow);
    aboutPhoto.addEventListener("blur", startAboutSlideshow);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopAboutSlideshow();
      else startAboutSlideshow();
    });
    startAboutSlideshow();
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => step(-1));
  lightboxNext.addEventListener("click", () => step(1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  renderGrid();
})();
