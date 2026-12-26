/* ==================================================
   GALLERY COMPONENT
   Horizontal Gallery & Image Lightbox
================================================== */

(() => {

    const P = window.Portfolio;

    const e = P.components.escapeHtml;

    const galleries = new Map();

    let galleryCounter = 0;

    let activeGallery = null;
    let activeIndex = 0;
    let lastTrigger = null;

    let lightbox;
    let lightboxImage;
    let lightboxTitle;
    let lightboxCounter;


    /* ==============================================
       01. GALLERY TEMPLATE
    ============================================== */

    function gallery(title, images = []) {

        if (!Array.isArray(images) || !images.length) {
            return "";
        }

        const id = `gallery-${galleryCounter++}`;

        galleries.set(id, {
            title,
            images
        });

        return `
            <div class="documentation-gallery"
                 data-gallery="${id}">

                <button
                    type="button"
                    class="gallery-arrow gallery-prev"
                    data-direction="-1"
                    aria-label="Geser ke kiri"
                    hidden>
                    &#10094;
                </button>

                <div class="gallery-track"
                     tabindex="0"
                     aria-label="Dokumentasi ${e(title)}">

                    ${images.map((src, index) => `
                        <button
                            type="button"
                            class="gallery-thumb"
                            data-image-index="${index}"
                            aria-label="Perbesar dokumentasi ${index + 1}">

                            <div class="gallery-image">

    <div class="gallery-placeholder">

        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
        >
            <rect x="3" y="3" width="18" height="18" rx="3"/>
            <circle cx="8.5" cy="8.5" r="1.5"/>
            <path d="m21 15-5-5L5 21"/>
        </svg>

    </div>

    <img
        src="${e(src)}"
        alt="${e(title)}"
        loading="lazy"
    >

</div>

                            <span class="gallery-zoom"
                                  aria-hidden="true">
                                ⤢
                            </span>

                        </button>
                    `).join("")}

                </div>

                <button
                    type="button"
                    class="gallery-arrow gallery-next"
                    data-direction="1"
                    aria-label="Geser ke kanan"
                    hidden>
                    &#10095;
                </button>

            </div>
        `;
    }


    /* ==============================================
       02. LIGHTBOX TEMPLATE
    ============================================== */

    function mountLightbox() {

        if (document.querySelector("#gallery-lightbox")) {
            return;
        }

        document.body.insertAdjacentHTML("beforeend", `
            <dialog
                class="gallery-lightbox"
                id="gallery-lightbox"
                aria-labelledby="lightbox-title">

                <div class="lightbox-content">

                    <div class="lightbox-header">

                        <div>
                            <div class="label">
                                DOCUMENTATION
                            </div>

                            <h3 id="lightbox-title"></h3>
                        </div>

                        <button
                            type="button"
                            class="lightbox-close"
                            aria-label="Tutup dokumentasi">
                            &times;
                        </button>

                    </div>

                    <div class="lightbox-stage">

                        <button
                            type="button"
                            class="lightbox-arrow lightbox-prev"
                            aria-label="Foto sebelumnya">
                            &#10094;
                        </button>

                        <img
                            id="lightbox-image"
                            src=""
                            alt="">

                        <button
                            type="button"
                            class="lightbox-arrow lightbox-next"
                            aria-label="Foto berikutnya">
                            &#10095;
                        </button>

                    </div>

                    <div class="lightbox-footer">

                        <span id="lightbox-counter"
                              aria-live="polite"></span>

                        <a
                            id="lightbox-original"
                            class="text-link"
                            target="_blank"
                            rel="noopener noreferrer">
                            Buka gambar asli ↗
                        </a>

                    </div>

                </div>

            </dialog>
        `);

        lightbox = document.querySelector("#gallery-lightbox");

        lightboxImage = document.querySelector("#lightbox-image");

        lightboxTitle = document.querySelector("#lightbox-title");

        lightboxCounter = document.querySelector("#lightbox-counter");


        /* Close button */

        lightbox.querySelector(".lightbox-close")
            .addEventListener("click", closeLightbox);


        /* Previous & next */

        lightbox.querySelector(".lightbox-prev")
            .addEventListener("click", () => changeImage(-1));

        lightbox.querySelector(".lightbox-next")
            .addEventListener("click", () => changeImage(1));


        /* Close when clicking outside */

        lightbox.addEventListener("click", event => {

            if (event.target === lightbox) {
                closeLightbox();
            }

        });


        /* Restore page after closing */

        lightbox.addEventListener("close", () => {

            document.body.classList.remove("gallery-open");

            lastTrigger?.focus();

            activeGallery = null;

        });


        /* Keyboard navigation */

        lightbox.addEventListener("keydown", event => {

            if (event.key === "ArrowLeft") {

                event.preventDefault();

                changeImage(-1);
            }

            if (event.key === "ArrowRight") {

                event.preventDefault();

                changeImage(1);
            }

        });
    }


    /* ==============================================
       03. OPEN & CLOSE LIGHTBOX
    ============================================== */

    function openLightbox(id, index, trigger) {

        activeGallery = galleries.get(id);

        if (!activeGallery) return;

        activeIndex = index;

        lastTrigger = trigger;

        renderLightbox();

        document.body.classList.add("gallery-open");

        lightbox.showModal();
    }


    function closeLightbox() {

        if (lightbox?.open) {
            lightbox.close();
        }

    }


    /* ==============================================
       04. RENDER ACTIVE IMAGE
    ============================================== */

    function renderLightbox() {

        if (!activeGallery) return;

        const { title, images } = activeGallery;

        const src = images[activeIndex];

        lightboxTitle.textContent = title;

        lightboxImage.src = src;

        lightboxImage.alt =
            `${title} - Dokumentasi ${activeIndex + 1}`;

        lightboxCounter.textContent =
            `${activeIndex + 1} / ${images.length}`;

        lightbox.querySelector("#lightbox-original").href = src;

        lightbox.querySelector(".lightbox-prev").hidden =
            images.length <= 1;

        lightbox.querySelector(".lightbox-next").hidden =
            images.length <= 1;
    }


    /* ==============================================
       05. CHANGE ACTIVE IMAGE
    ============================================== */

    function changeImage(direction) {

        if (!activeGallery) return;

        const total = activeGallery.images.length;

        activeIndex =
            (activeIndex + direction + total) % total;

        renderLightbox();
    }


    /* ==============================================
       06. HORIZONTAL GALLERY NAVIGATION
    ============================================== */

    function updateArrows(container) {

        const track = container.querySelector(".gallery-track");

        const prev = container.querySelector(".gallery-prev");

        const next = container.querySelector(".gallery-next");

        // Periksa apakah galeri melebihi lebar area yang tersedia.

        const hasOverflow =
            track.scrollWidth > track.clientWidth + 2;

        // Tampilkan tombol apabila galeri dapat digeser.

        prev.hidden = !hasOverflow;

        next.hidden = !hasOverflow;

        // Nonaktifkan tombol ketika mencapai batas galeri.

        prev.disabled =
            track.scrollLeft <= 2;

        next.disabled =
            track.scrollLeft + track.clientWidth
            >= track.scrollWidth - 2;

    }


    /* ==============================================
       07. INITIALIZE GALLERIES
    ============================================== */

    function initGallery() {

        mountLightbox();

        document.querySelectorAll(".documentation-gallery")
            .forEach(container => {

                if (container.dataset.initialized) return;

                container.dataset.initialized = "true";

                const track =
                    container.querySelector(".gallery-track");


                /* Image loading & fallback (CSP compatible) */

                container.querySelectorAll(".gallery-image img")
                    .forEach(image => {

                        image.addEventListener("error", () => {
                            image.hidden = true;
                        });

                        image.addEventListener("load", () => {
                            image.hidden = false;
                        });

                        if (image.complete) {
                            image.hidden = image.naturalWidth === 0;
                        }

                    });


                /* Thumbnail & arrow interactions */

                container.addEventListener("click", event => {

                    const arrow =
                        event.target.closest("[data-direction]");

                    const thumbnail =
                        event.target.closest("[data-image-index]");


                    if (arrow) {

                        const direction =
                            Number(arrow.dataset.direction);

                        const reducedMotion = window.matchMedia(
                            "(prefers-reduced-motion: reduce)"
                        ).matches;

                        track.scrollBy({
                            left: direction * track.clientWidth * 0.8,
                            behavior: reducedMotion ? "instant" : "smooth"
                        });

                    }


                    if (thumbnail) {

                        openLightbox(
                            container.dataset.gallery,
                            Number(thumbnail.dataset.imageIndex),
                            thumbnail
                        );

                    }

                });


                /* Update arrow visibility */

                track.addEventListener("scroll", () => {

                    updateArrows(container);

                }, {
                    passive: true
                });


                /* Responsive gallery */

                if ("ResizeObserver" in window) {

                    const observer = new ResizeObserver(() => {

                        updateArrows(container);

                    });

                    observer.observe(container);
                    observer.observe(track);

                } else {

                    window.addEventListener("resize", () => {

                        updateArrows(container);

                    });

                }

                updateArrows(container);

            });

    }


    /* ==============================================
       08. EXPORT REUSABLE COMPONENT
    ============================================== */

    P.gallery = {
        render: gallery,
        init: initGallery
    };

})();