
// ==================================================
// PDF VIEWER COMPONENT
// ==================================================

(() => {

    "use strict";

    const P = window.Portfolio;

    const e = value => String(value ?? "").replace(
        /[&<>"']/g,
        char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]
    );

    // ==================================================
    // 01. CONFIGURATION & STATE
    // ==================================================

    const PDF_VERSION = "4.10.38";

    const PDF_CDN =
        `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${PDF_VERSION}`;

    let libraryPromise;

    let activePDF = null;
    let currentPage = 1;
    let totalPages = 0;

    let zoomLevel = 1;
    let isRendering = false;
    let viewerSession = 0;

    let previousFocus = null;
    let renderTask = null;

    let touchStartX = 0;
    let touchStartY = 0;


    // ==================================================
    // 02. LOAD PDF.JS LIBRARY
    // ==================================================

    function loadLibrary() {

        if (!libraryPromise) {

            libraryPromise = import(
                `${PDF_CDN}/pdf.min.mjs`
            ).then(pdfjs => {

                pdfjs.GlobalWorkerOptions.workerSrc =
                    `${PDF_CDN}/pdf.worker.min.mjs`;

                return pdfjs;

            }).catch(error => {

                libraryPromise = null;

                throw error;

            });

        }

        return libraryPromise;

    }


    // ==================================================
    // 03. LOAD PDF DOCUMENT
    // ==================================================

    async function loadPDF(src) {

        const pdfjs = await loadLibrary();

        return pdfjs.getDocument({

            url: src,
            isEvalSupported: false

        }).promise;

    }


    // ==================================================
    // 04. PDF THUMBNAIL COMPONENT
    // ==================================================

    function pdfCard(src, title = "Dokumen PDF") {

        return `

            <button
                type="button"
                class="pdf-thumbnail"
                data-pdf="${e(src)}"
                data-title="${e(title)}"
                aria-label="Lihat ${e(title)}"
            >

                <canvas
                    class="pdf-preview"
                    aria-hidden="true"
                ></canvas>

                <span class="pdf-badge">
                    PDF
                </span>

                <span class="pdf-expand">
                    ↗
                </span>

            </button>

        `;

    }


    // ==================================================
    // 05. RENDER PDF THUMBNAILS
    // ==================================================

    async function renderThumbnails() {

        const thumbnails = document.querySelectorAll(

            ".pdf-thumbnail:not([data-rendered])"

        );

        for (const thumbnail of thumbnails) {

            if (thumbnail.dataset.rendered) continue;

            thumbnail.dataset.rendered = "loading";

            let pdf;

            try {

                pdf = await loadPDF(
                    thumbnail.dataset.pdf
                );

                const page = await pdf.getPage(1);

                const canvas =
                    thumbnail.querySelector("canvas");

                const viewport =
                    page.getViewport({ scale: 0.7 });

                canvas.width =
                    Math.ceil(viewport.width);

                canvas.height =
                    Math.ceil(viewport.height);

                await page.render({

                    canvasContext:
                        canvas.getContext("2d"),

                    viewport

                }).promise;

                thumbnail.querySelector(".pdf-badge")
                    .textContent =
                    `PDF · ${pdf.numPages} Halaman`;

                thumbnail.dataset.rendered = "true";

                thumbnail.classList.remove("pdf-error");

            } catch (error) {

                thumbnail.classList.add("pdf-error");

                thumbnail.querySelector(".pdf-badge")
                    .textContent = "Lihat PDF";

                delete thumbnail.dataset.rendered;

                console.error(
                    "Gagal memuat preview PDF:",
                    error
                );

            } finally {

                if (pdf) {

                    try {

                        await pdf.destroy();

                    } catch (error) {

                        console.error(error);

                    }

                }

            }

        }

    }


    // ==================================================
    // 06. CREATE PDF LIGHTBOX
    // ==================================================

    function createLightbox() {

        if (
            document.querySelector("#pdf-lightbox")
        ) return;

        document.body.insertAdjacentHTML(

            "beforeend",

            `

            <dialog
                id="pdf-lightbox"
                class="pdf-lightbox"
                aria-labelledby="pdf-title"
            >

                <div class="pdf-dialog">

                    <!-- HEADER -->

                    <div class="pdf-header">

                        <div class="pdf-heading">

                            <span class="pdf-label">
                                DOCUMENT PREVIEW
                            </span>

                            <h3 id="pdf-title">
                                Dokumen PDF
                            </h3>

                        </div>

                        <button
                            type="button"
                            class="pdf-close"
                            aria-label="Tutup dokumen"
                        >
                            &times;
                        </button>

                    </div>


                    <!-- DOCUMENT CONTENT -->

                    <div class="pdf-content">

                        <p
                            id="pdf-status"
                            role="status"
                        ></p>

                        <canvas
                            id="pdf-canvas"
                            aria-label="Halaman dokumen PDF"
                        ></canvas>

                    </div>


                    <!-- TOOLBAR -->

                    <div class="pdf-toolbar">

                        <div class="pdf-navigation">

                            <button
                                type="button"
                                id="pdf-prev"
                                class="pdf-nav-btn"
                                aria-label="Halaman sebelumnya"
                                disabled
                            >
                                ←
                            </button>

                            <span
                                id="pdf-page-info"
                                aria-live="polite"
                            >
                                0 / 0
                            </span>

                            <button
                                type="button"
                                id="pdf-next"
                                class="pdf-nav-btn"
                                aria-label="Halaman selanjutnya"
                                disabled
                            >
                                →
                            </button>

                        </div>


                        <div class="pdf-zoom">

                            <button
                                type="button"
                                id="pdf-zoom-out"
                                class="pdf-nav-btn"
                                aria-label="Perkecil dokumen"
                            >
                                −
                            </button>

                            <span id="pdf-zoom-info">
                                100%
                            </span>

                            <button
                                type="button"
                                id="pdf-zoom-in"
                                class="pdf-nav-btn"
                                aria-label="Perbesar dokumen"
                            >
                                +
                            </button>

                        </div>

                    </div>

                </div>

            </dialog>

            `

        );

    }


    // ==================================================
    // 07. UPDATE NAVIGATION
    // ==================================================

    function updateNavigation() {

        const unavailable =
            !activePDF || isRendering;

        document.querySelector("#pdf-prev").disabled =
            unavailable || currentPage <= 1;

        document.querySelector("#pdf-next").disabled =
            unavailable || currentPage >= totalPages;

        document.querySelector("#pdf-zoom-out").disabled =
            unavailable || zoomLevel <= 1;

        document.querySelector("#pdf-zoom-in").disabled =
            unavailable || zoomLevel >= 3;

        document.querySelector("#pdf-page-info")
            .textContent =
            `${activePDF ? currentPage : 0} / ${totalPages}`;

        document.querySelector("#pdf-zoom-info")
            .textContent =
            `${Math.round(zoomLevel * 100)}%`;

    }


    // ==================================================
    // 08. RENDER PDF PAGE
    // ==================================================

    async function renderPage(pageNumber) {

        if (!activePDF || isRendering) return;

        if (
            pageNumber < 1 ||
            pageNumber > totalPages
        ) return;

        const session = viewerSession;

        const pdf = activePDF;

        isRendering = true;

        updateNavigation();

        const status =
            document.querySelector("#pdf-status");

        const canvas =
            document.querySelector("#pdf-canvas");

        const content =
            document.querySelector(".pdf-content");

        status.textContent = "Memuat halaman...";

        try {

            const page =
                await pdf.getPage(pageNumber);

            if (session !== viewerSession) return;

            const baseViewport =
                page.getViewport({ scale: 1 });

            const availableWidth =
                Math.max(content.clientWidth - 32, 1);

            const availableHeight =
                Math.max(content.clientHeight - 32, 1);

            const fitScale = Math.min(

                availableWidth / baseViewport.width,

                availableHeight / baseViewport.height

            );

            const displayScale =
                fitScale * zoomLevel;

            const pixelRatio = Math.min(

                window.devicePixelRatio || 1,

                2

            );

            const viewport = page.getViewport({

                scale: displayScale * pixelRatio

            });

            // Render pada canvas sementara untuk
            // mencegah konflik saat lightbox dibuka ulang.

            const tempCanvas =
                document.createElement("canvas");

            tempCanvas.width =
                Math.ceil(viewport.width);

            tempCanvas.height =
                Math.ceil(viewport.height);

            renderTask = page.render({

                canvasContext:
                    tempCanvas.getContext("2d"),

                viewport

            });

            await renderTask.promise;

            if (session !== viewerSession) return;

            canvas.width = tempCanvas.width;

            canvas.height = tempCanvas.height;

            canvas.style.width =
                `${viewport.width / pixelRatio}px`;

            canvas.style.height =
                `${viewport.height / pixelRatio}px`;

            canvas.getContext("2d").drawImage(

                tempCanvas,

                0,

                0

            );

            currentPage = pageNumber;

            status.textContent = "";

            content.scrollTop = 0;
            content.scrollLeft = 0;

        } catch (error) {

            if (session === viewerSession) {

                status.textContent =
                    "Halaman PDF gagal ditampilkan.";

                console.error(error);

            }

        } finally {

            if (session === viewerSession) {

                renderTask = null;

                isRendering = false;

                updateNavigation();

            }

        }

    }


    // ==================================================
    // 09. OPEN PDF LIGHTBOX
    // ==================================================

    async function openPDF(
        src,
        title = "Dokumen PDF"
    ) {

        initPDFViewer();

        const lightbox =
            document.querySelector("#pdf-lightbox");

        if (lightbox.open) return;

        const session = ++viewerSession;

        previousFocus = document.activeElement;

        activePDF = null;
        currentPage = 1;
        totalPages = 0;
        zoomLevel = 1;
        isRendering = false;

        const canvas =
            document.querySelector("#pdf-canvas");

        canvas.width = 0;
        canvas.height = 0;

        canvas.style.width = "0px";
        canvas.style.height = "0px";

        document.querySelector("#pdf-title")
            .textContent = title;

        const status =
            document.querySelector("#pdf-status");

        status.textContent = "Memuat dokumen...";

        lightbox.showModal();

        document.body.classList.add("pdf-open");

        updateNavigation();

        try {

            const pdf = await loadPDF(src);

            if (session !== viewerSession) {

                await pdf.destroy();

                return;

            }

            activePDF = pdf;

            totalPages = pdf.numPages;

            await renderPage(1);

        } catch (error) {

            if (session === viewerSession) {

                status.textContent =
                    "Dokumen PDF gagal dimuat.";

                console.error(error);

            }

        }

    }


    // ==================================================
    // 10. CLOSE PDF LIGHTBOX
    // ==================================================

    async function closePDF() {

        const lightbox =
            document.querySelector("#pdf-lightbox");

        if (!lightbox || !lightbox.open) return;

        viewerSession++;

        const pdf = activePDF;

        if (renderTask) {

            renderTask.cancel();

            renderTask = null;

        }

        activePDF = null;
        currentPage = 1;
        totalPages = 0;
        zoomLevel = 1;
        isRendering = false;

        lightbox.close();

        document.body.classList.remove("pdf-open");

        previousFocus?.focus();

        if (pdf) {

            try {

                await pdf.destroy();

            } catch (error) {

                console.error(error);

            }

        }

    }


    // ==================================================
    // 11. PAGE NAVIGATION
    // ==================================================

    function previousPage() {

        if (currentPage > 1) {

            renderPage(currentPage - 1);

        }

    }


    function nextPage() {

        if (currentPage < totalPages) {

            renderPage(currentPage + 1);

        }

    }


    // ==================================================
    // 12. ZOOM CONTROL
    // ==================================================

    function changeZoom(amount) {

        if (!activePDF || isRendering) return;

        const newZoom = Math.min(

            3,

            Math.max(1, zoomLevel + amount)

        );

        if (newZoom === zoomLevel) return;

        zoomLevel = newZoom;

        renderPage(currentPage);

    }


    // ==================================================
    // 13. INITIALIZE PDF VIEWER
    // ==================================================

    function initPDFViewer() {

        createLightbox();

        const lightbox =
            document.querySelector("#pdf-lightbox");

        if (lightbox.dataset.initialized) return;

        lightbox.dataset.initialized = "true";


        // Open Thumbnail

        document.addEventListener("click", event => {

            const thumbnail =
                event.target.closest(".pdf-thumbnail");

            if (!thumbnail) return;

            openPDF(

                thumbnail.dataset.pdf,

                thumbnail.dataset.title ||
                    "Dokumen PDF"

            );

        });


        // Close Button

        lightbox.querySelector(".pdf-close")
            .addEventListener("click", closePDF);


        // Page Navigation

        document.querySelector("#pdf-prev")
            .addEventListener("click", previousPage);

        document.querySelector("#pdf-next")
            .addEventListener("click", nextPage);


        // Zoom Controls

        document.querySelector("#pdf-zoom-in")
            .addEventListener("click", () => {

                changeZoom(0.25);

            });

        document.querySelector("#pdf-zoom-out")
            .addEventListener("click", () => {

                changeZoom(-0.25);

            });


        // Close Outside Dialog

        lightbox.addEventListener("click", event => {

            if (event.target === lightbox) {

                closePDF();

            }

        });


        // Escape Key

        lightbox.addEventListener("cancel", event => {

            event.preventDefault();

            closePDF();

        });


        // Keyboard Navigation

        document.addEventListener("keydown", event => {

            if (!lightbox.open) return;

            if (event.key === "ArrowLeft") {

                event.preventDefault();

                previousPage();

            }

            if (event.key === "ArrowRight") {

                event.preventDefault();

                nextPage();

            }

        });


        // Mobile Swipe Navigation

        const content =
            lightbox.querySelector(".pdf-content");

        content.addEventListener("touchstart", event => {

            touchStartX =
                event.changedTouches[0].clientX;

            touchStartY =
                event.changedTouches[0].clientY;

        }, { passive: true });


        content.addEventListener("touchend", event => {

            // Saat zoom aktif, gesture digunakan
            // untuk menggeser dokumen.

            if (zoomLevel > 1) return;

            const touchEndX =
                event.changedTouches[0].clientX;

            const touchEndY =
                event.changedTouches[0].clientY;

            const distanceX =
                touchStartX - touchEndX;

            const distanceY =
                touchStartY - touchEndY;

            if (
                Math.abs(distanceX) < 60 ||
                Math.abs(distanceX) <= Math.abs(distanceY)
            ) return;

            if (distanceX > 0) {

                nextPage();

            } else {

                previousPage();

            }

        }, { passive: true });


        // Responsive Rendering

        window.addEventListener("resize", () => {

            if (lightbox.open && activePDF) {

                renderPage(currentPage);

            }

        });

    }


    // ==================================================
    // 14. EXPORT REUSABLE COMPONENT
    // ==================================================

    P.pdfViewer = {

        loadPDF,
        pdfCard,
        renderThumbnails,
        initPDFViewer,
        openPDF,
        closePDF

    };

    console.log("PDF Viewer component siap digunakan.");

})();
