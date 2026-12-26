
/* ==================================================
   LAYOUT.JS
   Alvin Dwi Yunianto — Personal Portfolio

   Reusable Global Layout Components
   Header, Footer & Mobile Navigation
   ================================================== */

(() => {

    /* ==================================================
       01. INITIALIZATION & DEPENDENCIES
       ================================================== */

    const P = window.Portfolio;


    /* ==================================================
       02. NAVIGATION UTILITIES
       ================================================== */

    // Mengambil path halaman utama.
    const home = () => document.body.dataset.home || '';

    // Membentuk tautan menuju section website.
    const link = id => `${home()}#${id}`;


    /* ==================================================
       03. GLOBAL LAYOUT FUNCTION
       ================================================== */

    function mountLayout() {

        // Mengambil container header dan footer.
        const header = document.querySelector(
            '[data-layout="header"]'
        );

        const footer = document.querySelector(
            '[data-layout="footer"]'
        );


        /* ==================================================
           04. HEADER & NAVIGATION COMPONENT
           ================================================== */

        if (header) {

            header.outerHTML = `
                <header class="nav">

                    <div class="wrap nav-inner">

                        <!-- Brand Identity -->

                        <a
                            class="brand"
                            href="${link('home')}"
                        >
                            <span>
                                ${P.components.escapeHtml(P.data.identity.name)}
                                <small>
                                    PERSONAL PROFILE
                                </small>
                            </span>
                        </a>


                        <!-- Mobile Menu Toggle -->

                        <button
                            type="button"
                            class="menu-toggle"
                            aria-expanded="false"
                            aria-controls="navigation"
                        >
                            Menu ☰
                        </button>


                        <!-- Main Navigation -->

                        <nav
                            id="navigation"
                            class="nav-links"
                            aria-label="Navigasi utama"
                        >

                            ${P.data.navigation
                                .map(([id, label], i) => `
                                    <a
                                        href="${P.components.escapeHtml(link(id))}"
                                        ${i === 0 && !home()
                                            ? 'class="active"'
                                            : ''}
                                    >
                                        ${P.components.escapeHtml(label)}
                                    </a>
                                `)
                                .join('')
                            }

                        </nav>


                        <!-- Contact Button -->

                        <a
                            class="btn btn-dark"
                            href="${link('contact')}"
                        >
                            Hubungi saya ↗
                        </a>

                    </div>

                </header>
            `;


            /* Mobile Contact Navigation */

            // Kontak tetap dapat diakses melalui menu mobile.
            // Desktop menggunakan tombol CTA terpisah.

            document
                .querySelector('#navigation a:last-child')
                ?.classList.add('mobile-contact');

        }


        /* ==================================================
           05. FOOTER COMPONENT
           ================================================== */

        if (footer) {

            footer.outerHTML = `
                <footer class="footer">

                    <div class="wrap">

                        <!-- Copyright Information -->

                        <span>
                            © ${new Date().getFullYear()}
                            ${P.components.escapeHtml(P.data.identity.name)} · Personal portfolio
                        </span>


                        <!-- Footer Navigation -->

                        <div class="footer-links">

                            <!-- LinkedIn -->

                            <a
                                href="${P.components.escapeHtml(P.data.identity.linkedin)}"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                LinkedIn
                            </a>


                            <!-- Print Profile -->

                            <button
                                type="button"
                                data-print
                            >
                                Cetak profil
                            </button>


                            <!-- Back to Top -->

                            <a href="${link('home')}">
                                Ke atas ↑
                            </a>

                        </div>

                    </div>

                </footer>
            `;


            /* Print Button Interaction */

            document
                .querySelector('[data-print]')
                .addEventListener('click', () => window.print());

        }


        /* ==================================================
           06. MOBILE NAVIGATION INITIALIZATION
           ================================================== */

        const menu = document.querySelector('.menu-toggle');

        const navigation = document.querySelector('#navigation');


        // Hentikan proses jika komponen navigasi tidak tersedia.

        if (!menu || !navigation) {
            return;
        }


        /* ==================================================
           07. MOBILE MENU STATE
           ================================================== */

        const setMenu = open => {

            // Perbarui status aksesibilitas menu.

            menu.setAttribute(
                'aria-expanded',
                String(open)
            );


            // Tambahkan atau hapus class open.

            navigation.classList.toggle(
                'open',
                open
            );

        };


        /* ==================================================
           08. MOBILE MENU TOGGLE
           ================================================== */

        // Membuka atau menutup menu ketika tombol diklik.

        menu.addEventListener('click', () => {

            setMenu(
                menu.getAttribute('aria-expanded') !== 'true'
            );

        });


        /* ==================================================
           09. NAVIGATION LINK INTERACTION
           ================================================== */

        // Tutup menu setelah pengguna memilih tautan navigasi.

        navigation.addEventListener('click', event => {

            if (event.target.closest('a')) {
                setMenu(false);
            }

        });


        /* ==================================================
           10. KEYBOARD ACCESSIBILITY
           ================================================== */

        // Tutup menu ketika pengguna menekan tombol Escape.

        document.addEventListener('keydown', event => {

            if (
                event.key === 'Escape' &&
                menu.getAttribute('aria-expanded') === 'true'
            ) {

                // Tutup navigasi mobile.
                setMenu(false);

                // Kembalikan fokus ke tombol menu.
                menu.focus();

            }

        });

    }


    /* ==================================================
       11. EXPORT GLOBAL COMPONENT
       ================================================== */

    // Menyediakan fungsi layout agar dapat dipanggil main.js.

    P.mountLayout = mountLayout;

})();