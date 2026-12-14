// CUSTOM INTERACTIVE FEATURES

// Back to top button

// Grab the HTML element that will be used for the button
const backToTopBtn = document.getElementById('backToTop');
// Tell the browser that when the screen is scrolled, do something
window.addEventListener('scroll', () => {
	// If the user has scrolled down at least 600px, show the button
	if (window.scrollY > 600) {
		// Show button by swapping d-none for d-flex
		backToTopBtn.classList.remove('d-none');
		backToTopBtn.classList.add('d-flex');
	} else {
		// Hide button when near the top
		backToTopBtn.classList.remove('d-flex');
		backToTopBtn.classList.add('d-none');
	}
});

//Below is for gallery and carosel setups

const html = document.querySelector('html');
html.setAttribute('data-bs-theme', 'dark');

document.addEventListener('DOMContentLoaded', () => {
  // --- Create LightBox
  const galleryGrid = document.querySelector(".gallery-grid");
  const links = galleryGrid.querySelectorAll("a");
  const imgs = galleryGrid.querySelectorAll("img");
  const lightboxModal = document.getElementById("lightbox-modal");
  const bsModal = new bootstrap.Modal(lightboxModal);
  const modalBody = lightboxModal.querySelector(".lightbox-content");

const carouselEl = document.querySelector('#lightboxCarousel');
if (carouselEl) {
  new bootstrap.Carousel(carouselEl, {
    touch: false
  });
}


  function createCaption (caption) {
    return `<div class="carousel-caption d-none d-md-block">
        <h4 class="m-0">${caption}</h4>
      </div>`;
  }

  function createIndicators (img) {
    let markup = "", i, len;

    const countSlides = links.length;
    const parentCol = img.closest('.col');
    const curIndex = [...parentCol.parentElement.children].indexOf(parentCol);

    for (i = 0, len = countSlides; i < len; i++) {
      markup += `
        <button type="button" data-bs-target="#lightboxCarousel"
          data-bs-slide-to="${i}"
          ${i === curIndex ? 'class="active" aria-current="true"' : ''}
          aria-label="Slide ${i + 1}">
        </button>`;
    }

    return markup;
  }

  function createSlides (img) {
    let markup = "";
    const currentImgSrc = img.closest('.gallery-item').getAttribute("href");

    for (const img of imgs) {
      const imgSrc = img.closest('.gallery-item').getAttribute("href");
      const imgAlt = img.getAttribute("alt");

      markup += `
        <div class="carousel-item${currentImgSrc === imgSrc ? " active" : ""}">
          <img class="d-block img-fluid w-100" src=${imgSrc} alt="${imgAlt}">
          ${imgAlt ? createCaption(imgAlt) : ""}
        </div>`;
    }

    return markup;
  }

  function createCarousel (img) {
    const markup = `
      <!-- Lightbox Carousel -->
      <div id="lightboxCarousel" class="carousel slide carousel-fade" data-bs-ride="true">
        <!-- Indicators/dots -->
        <div class="carousel-indicators">
          ${createIndicators(img)}
        </div>
        <!-- Wrapper for Slides -->
        <div class="carousel-inner justify-content-center mx-auto">
          ${createSlides(img)}
        </div>
        <!-- Controls/icons -->
        <button class="carousel-control-prev" type="button" data-bs-target="#lightboxCarousel" data-bs-slide="prev">
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#lightboxCarousel" data-bs-slide="next">
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div>
      `;

    modalBody.innerHTML = markup;
  }

  for (const link of links) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const currentImg = link.querySelector("img");
      const lightboxCarousel = document.getElementById("lightboxCarousel");

      if (lightboxCarousel) {
        const parentCol = link.closest('.col');
        const index = [...parentCol.parentElement.children].indexOf(parentCol);

        const bsCarousel = new bootstrap.Carousel(lightboxCarousel);
        bsCarousel.to(index);
      } else {
        createCarousel(currentImg);
      }

      bsModal.show();
    });
  }

  // --- Support Fullscreen
  const fsEnlarge = document.querySelector(".btn-fullscreen-enlarge");
  const fsExit = document.querySelector(".btn-fullscreen-exit");

  function enterFS () {
    lightboxModal.requestFullscreen().then({}).catch(err => {
      alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
    });
    fsEnlarge.classList.toggle("d-none");
    fsExit.classList.toggle("d-none");
  }

  function exitFS () {
    document.exitFullscreen();
    fsExit.classList.toggle("d-none");
    fsEnlarge.classList.toggle("d-none");
  }

  fsEnlarge.addEventListener("click", (e) => {
    e.preventDefault();
    enterFS();
  });

  fsExit.addEventListener("click", (e) => {
    e.preventDefault();
    exitFS();
  });
})

const lightboxModal = document.getElementById("lightbox-modal");
const enlargeBtn = lightboxModal?.querySelector(".btn-fullscreen-enlarge");
const exitBtn = lightboxModal?.querySelector(".btn-fullscreen-exit");

function syncFullscreenButtons() {
  const isFullscreen = Boolean(document.fullscreenElement);
  enlargeBtn?.classList.toggle("d-none", isFullscreen);
  exitBtn?.classList.toggle("d-none", !isFullscreen);
}

lightboxModal?.addEventListener("hide.bs.modal", () => {
  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  }
});

lightboxModal?.addEventListener("hidden.bs.modal", () => {
  syncFullscreenButtons();
});

document.addEventListener("fullscreenchange", syncFullscreenButtons);

document.addEventListener("DOMContentLoaded", function () {
  // Configuration - dynamic based on screen size
  let itemsPerSlide = window.innerWidth < 720 ? 1 : 3; // Responsive items per slide
  const totalItems = 9; // Total real items (without clones)
  let slideBy = window.innerWidth < 720 ? 1 : 1; // How many items to advance/retreat per click

  // DOM elements
  const carousel = document.getElementById("multiCarousel");
  const carouselInner = document.getElementById("carouselInner");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  // Function to update configuration based on screen size
  function updateConfig() {
    const isMobile = window.innerWidth < 720;
    itemsPerSlide = isMobile ? 1 : 3;
    slideBy = isMobile ? 1 : 1;
  }

  // Dynamically add clone elements
  function initializeClones() {
    const originalItems = Array.from(
      document.querySelectorAll(".multi-carousel-item:not(.clone)")
    );

    // Clear existing clones
    document.querySelectorAll(".clone").forEach((clone) => clone.remove());

    // Prepend clones of last items
    const lastClones = originalItems
      .slice(-itemsPerSlide)
      .map((item) => {
        const clone = item.cloneNode(true);
        clone.classList.add("clone");
        return clone;
      })
      .reverse();
    lastClones.forEach((clone) => carouselInner.prepend(clone));

    // Append clones of first items
    const firstClones = originalItems.slice(0, itemsPerSlide).map((item) => {
      const clone = item.cloneNode(true);
      clone.classList.add("clone");
      return clone;
    });
    firstClones.forEach((clone) => carouselInner.append(clone));
  }

  // Calculate and set the height for carousel items (without heading dependency)
  function setCarouselHeight() {
    // Calculate available height without depending on heading element
    const windowHeight = window.innerHeight;
    const carouselContainer = carousel.closest(".container-fluid");

    // Get the carousel container's offset from top
    const containerRect = carouselContainer
      ? carouselContainer.getBoundingClientRect()
      : { top: 0 };
    const availableHeight = windowHeight - containerRect.top - 100; // 100px for padding/margins

    // Set a minimum height to ensure carousel is always visible
    const carouselHeight = Math.max(availableHeight, 300);

    document.documentElement.style.setProperty(
      "--carousel-height",
      `${carouselHeight}px`
    );
  }

  // Initial setup
  updateConfig();
  initializeClones();
  setCarouselHeight();

  // Start with the first real set of images
  let currentIndex = 0; // Index of current visible center image (0 to totalItems-1)
  let position = itemsPerSlide; // Real position considering clones
  let isAnimating = false;

  // Update carousel position
  function updateCarouselPosition(animate = true) {
    if (animate) {
      carouselInner.style.transition = "transform 0.5s ease";
    } else {
      carouselInner.style.transition = "none";
    }

    const translateX = (position * -100) / itemsPerSlide;
    carouselInner.style.transform = `translateX(${translateX}%)`;
  }

  // Initialize position
  updateCarouselPosition(false);

  // Handle transition end
  carouselInner.addEventListener("transitionend", function () {
    isAnimating = false;

    // Handle infinite loop logic
    if (position >= totalItems + itemsPerSlide) {
      position = itemsPerSlide + (position - (totalItems + itemsPerSlide));
      updateCarouselPosition(false);
    } else if (position < itemsPerSlide) {
      position = totalItems + position;
      updateCarouselPosition(false);
    }

    currentIndex = (position - itemsPerSlide) % totalItems;
  });

  // Navigation functions
  function next() {
    if (isAnimating) return;
    isAnimating = true;
    position += slideBy;
    updateCarouselPosition();
  }

  function prev() {
    if (isAnimating) return;
    isAnimating = true;
    position -= slideBy;
    updateCarouselPosition();
  }

  // Event listeners for buttons
  nextBtn.addEventListener("click", next);
  prevBtn.addEventListener("click", prev);

  // Mouse drag functionality
  let isDragging = false;
  let startX = 0;
  let startPosition = 0;

  // Prevent image drag
  const carouselImages = document.querySelectorAll("#carouselInner img");
  carouselImages.forEach((img) => {
    img.addEventListener("dragstart", (e) => {
      e.preventDefault();
    });
    img.style.pointerEvents = "none";
  });

  carousel.addEventListener("mousedown", startDrag);
  carousel.addEventListener("touchstart", startDrag, { passive: true });

  carousel.addEventListener("mousemove", drag);
  carousel.addEventListener("touchmove", drag, { passive: true });

  carousel.addEventListener("mouseup", endDrag);
  carousel.addEventListener("touchend", endDrag);
  carousel.addEventListener("mouseleave", endDrag);

  function startDrag(e) {
    if (e.target.tagName === "IMG") {
      e.preventDefault();
    }

    if (isAnimating) return;

    isDragging = true;
    startX = e.type.includes("mouse") ? e.clientX : e.touches[0].clientX;
    startPosition = position;
    carousel.classList.add("dragging");
    carouselInner.style.transition = "none";
    document.body.style.cursor = "grabbing";
    document.body.style.userSelect = "none";
    registerUserActivity();
  }

  function drag(e) {
    if (!isDragging) return;

    const x = e.type.includes("mouse") ? e.clientX : e.touches[0].clientX;
    const walk = ((x - startX) / carousel.offsetWidth) * itemsPerSlide;
    const newPosition = startPosition - walk;
    const translateX = (newPosition * -100) / itemsPerSlide;
    carouselInner.style.transform = `translateX(${translateX}%)`;
  }

  function endDrag(e) {
    if (!isDragging) return;

    isDragging = false;
    carousel.classList.remove("dragging");
    document.body.style.cursor = "";
    document.body.style.userSelect = "";
    carouselInner.style.transition = "transform 0.5s ease";

    const x = e.type?.includes("mouse")
      ? e.clientX
      : e.changedTouches
      ? e.changedTouches[0].clientX
      : startX;
    const walk = ((x - startX) / carousel.offsetWidth) * itemsPerSlide;

    if (walk > 0.2) {
      prev();
    } else if (walk < -0.2) {
      next();
    } else {
      updateCarouselPosition();
    }

    registerUserActivity();
  }

  // Keyboard navigation
  document.addEventListener("keydown", function (e) {
    if (
      carousel.offsetParent === null ||
      document.activeElement.tagName === "INPUT" ||
      document.activeElement.tagName === "TEXTAREA" ||
      document.activeElement.isContentEditable
    ) {
      return;
    }

    switch (e.key) {
      case "ArrowLeft":
        e.preventDefault();
        prev();
        registerUserActivity();
        break;
      case "ArrowRight":
        e.preventDefault();
        next();
        registerUserActivity();
        break;
    }
  });

  // Auto-advance system
  let autoAdvanceInterval;
  let userActivityTimeout;

  function startAutoAdvance() {
    clearInterval(autoAdvanceInterval);
    autoAdvanceInterval = setInterval(next, 5000);
  }

  function resetAutoAdvanceTimer() {
    clearTimeout(userActivityTimeout);
    clearInterval(autoAdvanceInterval);
    userActivityTimeout = setTimeout(startAutoAdvance, 10000);
  }

  function registerUserActivity() {
    resetAutoAdvanceTimer();
  }

  startAutoAdvance();

  carousel.addEventListener("mouseenter", () => {
    clearInterval(autoAdvanceInterval);
  });

  carousel.addEventListener("mouseleave", () => {
    resetAutoAdvanceTimer();
  });

  carousel.addEventListener("click", registerUserActivity);
  carousel.addEventListener("wheel", registerUserActivity);

  // Handle window resize
  window.addEventListener("resize", function () {
    const wasMobile = itemsPerSlide === 1;
    updateConfig();
    setCarouselHeight();

    // Only reinitialize if mobile state changed
    if (
      (wasMobile && itemsPerSlide > 1) ||
      (!wasMobile && itemsPerSlide === 1)
    ) {
      initializeClones();
      position = itemsPerSlide; // Reset position
      updateCarouselPosition(false);
    }
  });
});

function renderSlide(item, isActive) {
  const activeClass = isActive ? "active" : "";

  if (item.type === "youtube") {
    return `
      <div class="carousel-item ${activeClass}">
        <div class="ratio ratio-16x9">
          <iframe
            data-src="https://www.youtube-nocookie.com{item.youtubeId}?rel=0"
            title="${item.title || "YouTube video"}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen></iframe>
        </div>
      </div>`;
  }

  return `
    <div class="carousel-item ${activeClass}">
      <img src="${item.src}" class="d-block w-100" alt="${item.caption || ""}">
    </div>`;
}

//For project gallery page

const GALLERIES = {
  stagnation: {
    title: "Stagnation",
    items: [
      { type: "image", src: "./img/projects/stagnation/Stagnation_MediaPost.jpg", caption: "Media Post & Background Art"  },
      { type: "image", src: "./img/projects/stagnation/level_01.png", caption: "Level 1"  },
      { type: "image", src: "./img/projects/stagnation/level2.png", caption: "Level 2" },
      { type: "image", src: "./img/projects/stagnation/level3.png", caption: "Level 3" },
      { type: "image", src: "./img/projects/stagnation/bosslevel.png", caption: "Boss Fight" },
      { type: "image", src: "./img/projects/stagnation/spritesheets.png", caption: "Spritesheets"  },
      { type: "image", src: "./img/projects/stagnation/tilesets.png", caption: "Tileset" },
      { type: "youtube", youtubeId: "FHzIM2Do2sk", title: "Trailer", caption: "Trailer" }
    ]
  },
  bygonebugs: {
    title: "Bygone Bugs",
    items: [
      { type: "image", src: "./img/projects/bygonebugs/scene1.png", caption: "Animation" },
      { type: "image", src: "./img/projects/bygonebugs/scene2.png", caption: "Animation" },
      { type: "image", src: "./img/projects/bygonebugs/scene3.png", caption: "Animation & VFX" },
      { type: "image", src: "./img/projects/bygonebugs/BygoneBugs.jpg", caption: "Cleanup & VFX" },
      { type: "image", src: "./img/projects/bygonebugs/scene4.png", caption: "VFX" },
      { type: "image", src: "./img/projects/bygonebugs/paintedlayout.jpg", caption: "Layout Painting" },
      { type: "youtube", youtubeId: "afAHVH5-ZYc", title: "Bygone Bug Samples", caption: "Bygone Bug Work" }
    ]
  },
  strandedonlingas: {
    title: "Stranded On Lingas",
    items: [
      { type: "image", src: "./img/projects/lingas/scene1.png", caption: "Main Map" },
      { type: "image", src: "./img/projects/lingas/scene2.png", caption: "Outside House" },
      { type: "image", src: "./img/projects/lingas/scene3.png", caption: "Inside House" },
      { type: "image", src: "./img/projects/lingas/tilesets.png", caption: "Tilesets and Sprites" }
    ]
  },
  spoopfest: {
    title: "Spoopfest 2019",
    items: [
      { type: "image", src: "./img/projects/spoopfest/shot1.png" },
      { type: "image", src: "./img/projects/spoopfest/shot2.png" },
      { type: "image", src: "./img/projects/spoopfest/shot3.png" },
      { type: "image", src: "./img/projects/spoopfest/layouts.png", caption: "Layout Design" },
      { type: "image", src: "./img/projects/spoopfest/Ghost.jpg", caption: "Character Turnaround" },
      { type: "youtube", youtubeId: "zp3-ATk5ghc", title: "Spoopfest Trailer", caption: "Spoopfest Trailer" }
    ]
  },
  bbo: {
    title: "Buried Beyond Orbit",
    items: [
      { type: "image", src: "./img/projects/bbo/player-arms.png", caption: "Tesseract model & material" },
      { type: "image", src: "./img/projects/bbo/cube.png", caption: "Player model & animations" },
      { type: "image", src: "./img/projects/bbo/sentry-enemy.png", caption: "Sentry Enemy Model & animations" },
      { type: "image", src: "./img/projects/bbo/holomaterial.png", caption: "Hologram & light material" },
      { type: "image", src: "./img/projects/bbo/turbineset.png", caption: "Turbine fan puzzle models" },
      { type: "image", src: "./img/projects/bbo/wormmaterial.png", caption: "Worm Material" }
    ]
  }

};

const modalEl = document.getElementById("galleryModal");
const modalTitle = document.getElementById("galleryModalLabel");
const carouselEl = document.getElementById("galleryCarousel");
const carouselInner = document.getElementById("galleryCarouselInner");
const galleryModal = bootstrap.Modal.getOrCreateInstance(modalEl);


const galleryModalEl = document.getElementById('galleryModal');
const fullscreenBtn = document.getElementById('galleryFullscreenBtn');

if (galleryModalEl && fullscreenBtn) {
  fullscreenBtn.addEventListener('click', async () => {
    try {
      if (!document.fullscreenElement) {
        await galleryModalEl.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.error('Fullscreen request failed:', err);
    }
  });


  document.addEventListener('fullscreenchange', () => {
    const isFullscreen = document.fullscreenElement === galleryModalEl;
    fullscreenBtn.textContent = isFullscreen ? '🗗' : '⛶';
    fullscreenBtn.setAttribute(
      'aria-label',
      isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'
    );
  });

  galleryModalEl.addEventListener('hidden.bs.modal', () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  });
}


function stopVideos() {
  carouselInner.querySelectorAll("iframe").forEach((iframe) => {
    iframe.removeAttribute("src");
  });
}

function loadActiveVideo(slideEl) {
  const iframe = slideEl?.querySelector("iframe[data-src]");
  if (iframe && !iframe.getAttribute("src")) {
    iframe.src = iframe.dataset.src;
  }
}

document.querySelectorAll(".card-gallery-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const gallery = GALLERIES[trigger.dataset.gallery];
    if (!gallery || !Array.isArray(gallery.items)) return;

    modalTitle.textContent = gallery.title;
    carouselInner.replaceChildren(
      ...gallery.items.map((item, i) => {
        const slide = document.createElement("div");
        slide.className = "carousel-item" + (i === 0 ? " active" : "");

        if (item.type === "youtube") {
          const wrap = document.createElement("div");
          wrap.className = "ratio ratio-16x9";

          const iframe = document.createElement("iframe");
          iframe.dataset.src =
            "https://www.youtube.com/embed/" +
            encodeURIComponent(item.youtubeId) +
            "?rel=0";
          iframe.title = item.title || gallery.title;
          iframe.allow =
            "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
          iframe.referrerPolicy = "strict-origin-when-cross-origin";
          iframe.allowFullscreen = true;

          wrap.appendChild(iframe);
          slide.appendChild(wrap);
        } else {
          const img = document.createElement("img");
          img.src = item.src;
          img.alt = item.alt || "";
          img.className = "d-block mx-auto img-fluid";
          slide.appendChild(img);
        }

        if (item.caption && item.type !== "youtube") {
          const cap = document.createElement("div");
          cap.className =
            "carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded px-2 py-1";
          cap.textContent = item.caption;
          slide.appendChild(cap);
        }

        return slide;
      })
    );

    const carousel = bootstrap.Carousel.getOrCreateInstance(carouselEl, {
      interval: false,
      ride: false
    });
    carousel.to(0);
    loadActiveVideo(carouselInner.querySelector(".carousel-item.active"));
    galleryModal.show();
  });
});

carouselEl.addEventListener("slide.bs.carousel", () => {
  stopVideos();
});

carouselEl.addEventListener("slid.bs.carousel", (event) => {
  loadActiveVideo(event.relatedTarget);
});

modalEl.addEventListener("hidden.bs.modal", () => {
  stopVideos();
});

