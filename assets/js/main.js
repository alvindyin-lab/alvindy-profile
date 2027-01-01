
/* ==================================================
   MAIN.JS
   Alvin Dwi Yunianto — Personal Portfolio

   Application Entry Point
   Data Rendering, Components & Interactions
   ================================================== */

(async () => {

    /* ==================================================
       01. INITIALIZATION & DEPENDENCIES
    ================================================== */

    const P = window.Portfolio;

    let data;

    try {

        data = P.data = await P.content.loadPublic();

    } catch (error) {

        console.error(error);

        document.querySelector("main").textContent =
            "Konten belum dapat dimuat. Silakan muat ulang halaman.";

        return;

    }

    const c = P.components;
    const pdf = P.pdfViewer;


    /* ==================================================
       02. DOM UTILITIES
    ================================================== */

    // Shortcut untuk memilih elemen HTML.

    const $ = selector => document.querySelector(selector);


    // Render HTML ke dalam elemen yang ditentukan.

    const render = (selector, html) => {

        const node = $(selector);

        if (node) {

            node.innerHTML = html;

        }

    };


    /* ==================================================
       03. GLOBAL LAYOUT
    ================================================== */

    const site = data.website;

    const setText = (selector, value) => {

        const el = $(selector);

        if (el) el.textContent = value;

    };


    /* 03.1. Website Metadata */

    document.title = site.title;

    $('meta[name="description"]').content =
        site.description;


    /* 03.2. Hero Identity */

    const nameParts =
        data.identity.name.trim().split(/\s+/);

    const surname =
        nameParts.length > 1 ? nameParts.pop() : '';

    $('.hero h1').innerHTML =
        c.escapeHtml(nameParts.join(' ')) +
        (
            surname
                ? '<br><span>' +
                  c.escapeHtml(surname) +
                  '</span>'
                : ''
        );

    setText('.hero .role', data.identity.role);

    setText('.hero .intro', site.heroIntro);

    setText('.contact-description', site.contactIntro);


    /* 03.3. Curriculum Vitae Download */

    const cvLink = $('#about a[download]');

    if (cvLink) {

        cvLink.hidden = !data.identity.cv;

        if (data.identity.cv) {

            cvLink.href = data.identity.cv;

        } else {

            cvLink.removeAttribute('href');

        }

    }


    /* 03.4. Section Visibility */

    $('#portfolio').hidden = !site.showProjects;

    $('#stats').hidden = !site.showStats;

    $('.hero-affiliations').hidden =
        !site.showAffiliations;

    $('#hero-project-link').hidden =
        !site.showProjects;


    /* 03.5. Navigation Configuration */

    data.navigation = data.navigation.filter(
        ([key]) => key !== 'portfolio'
    );

    if (site.showProjects) {

        data.navigation.splice(
            data.navigation.length - 2,
            0,
            ['portfolio', 'Portofolio']
        );

    }


    /* 03.6. Mount Global Layout */

    P.mountLayout();


    /* ==================================================
       04. APPLICATION STATE
    ================================================== */

    let experienceFilter = 'all';

    let projectFilter = 'all';


    /* ==================================================
       05. EXPERIENCE RENDERING
    ================================================== */

    function renderExperience(kind = 'all') {

        // Simpan kategori pengalaman yang aktif.

        experienceFilter = kind;


        // Render kartu pengalaman berdasarkan kategori.

        render(
            '#experience-list',

            data.experience
                .map((item, index) =>

                    kind === 'all' || item.kind === kind

                        ? c.experienceCard(item, index)

                        : ''

                )
                .join('')
        );

    }


    /* ==================================================
       06. PORTFOLIO RENDERING
    ================================================== */

    function renderProjects(category = 'all') {

        // Simpan kategori portofolio yang aktif.

        projectFilter = category;


        // Render kartu portofolio berdasarkan kategori.

        render(
            '#project-list',

            data.projects
                .map((item, index) =>

                    category === 'all' ||
                    item.cat === category

                        ? c.projectCard(item, index)

                        : ''

                )
                .join('')
        );

    }


    /* ==================================================
       07. STATISTICS & PROFILE
    ================================================== */

    // Render statistik pencapaian.

    render(
        '#stats',
        data.stats.map(c.stat).join('')
    );


    // Render deskripsi profil profesional.

    if ($('#profile')) {

        $('#profile').textContent = data.profile;

    }


    /* ==================================================
       08. PERSONAL DATA & CONTACT UTILITIES
    ================================================== */

    // Shortcut untuk escape karakter HTML.

    const e = c.escapeHtml;


    // Mengambil informasi dari centralized data.

    const id = data.identity;

    const edu = data.educationInfo;

    const cert = data.certification;


    /* 08.1. Telephone Link */

    const phoneDigits = String(id.phone ?? '')
        .replace(/\D/g, '');

    const tel = phoneDigits

        ? 'tel:+' + phoneDigits

        : '';


    /* 08.2. Email Link */

    const mail = id.email

        ? 'mailto:' + id.email

        : '';


    /* ==================================================
       09. PROFILE PORTRAIT
    ================================================== */

    // Tampilkan foto profil jika tersedia.
    // Jika tidak tersedia, gunakan monogram ADY.

    render(
        '#portrait',

        id.photo

            ? `<img
                src="${e(id.photo)}"
                alt="Foto ${e(id.name)}"
               >`

            : `
                <div
                    class="portrait-monogram"
                    aria-label="Monogram Alvin Dwi Yunianto"
                >
                    ADY
                </div>

                <span class="small">
                    Personal portfolio
                </span>
              `
    );


    /* ==================================================
       10. PROFESSIONAL AFFILIATIONS
    ================================================== */

    render(
        '#affiliations',

        site.affiliations
            .map(x => `<span>${e(x)}</span>`)
            .join('')
    );


    /* ==================================================
       11. PROFILE CONTACT INFORMATION
    ================================================== */

    render(
        '#profile-contact',

        c.infoRow(
            'pin',
            'Lokasi',
            id.location
        ) +

        c.infoRow(
            'mail',
            'Email',
            id.email,
            mail
        ) +

        c.infoRow(
            'phone',
            'Telepon',
            id.phone,
            tel
        ) +

        c.infoRow(
            'link',
            'LinkedIn',
            id.linkedin,
            id.linkedin
        ) +

        c.infoRow(
            'globe',
            'Bahasa',
            id.languages
        )
    );


    /* ==================================================
       12. EDUCATION SECTION
    ================================================== */

    render(
        '#education',

        `
        <div>

            <div class="label">
                Pendidikan · ${e(edu.period)}
            </div>

            <h3>
                ${e(edu.institution)}
            </h3>

            <p>
                ${e(edu.degree)} · ${e(edu.concentration)}
            </p>

            <div class="grade">
                IPK ${e(edu.gpa)}
            </div>

        </div>

        <div>

            <div class="label">
                Mata kuliah relevan
            </div>

            <div class="tag-row">

                ${c.tags(

                    String(data.education ?? '')

                        .replace(
                            'Mata kuliah yang relevan: ',
                            ''
                        )

                        .replace(/\.$/, '')

                        .split(', ')

                        .map(item => item.trim())

                        .filter(Boolean)

                )}

            </div>

        </div>
        `
    );


    /* ==================================================
       PDF DOCUMENT RENDERER
    ================================================== */

    function renderPDFDocuments(documents = []) {

        return documents

            .filter(doc => doc.type === "pdf")

            .map(doc => pdf.pdfCard(
                doc.src,
                doc.title
            ))

            .join("");

    }


    /* ==================================================
       13. CERTIFICATION SECTION
    ================================================== */

    render(
        "#certification",

        `

        <!-- Informasi sertifikasi - sisi kiri -->

        <div class="cert-info">

            <div class="label">
                ${e(cert.period)}
            </div>

            <h3>
                ${e(cert.title)}
            </h3>

            <p>
                ${e(cert.institution)}
            </p>

            <div class="tag-row">

                ${c.tags(

                    String(data.cert ?? '')

                        .replace('Kompetensi: ', '')

                        .replace(/\.$/, '')

                        .replace(', dan ', ', ')

                        .split(', ')

                        .map(item => item.trim())

                        .filter(Boolean)

                )}

            </div>

        </div>


        <!-- Dokumentasi sertifikasi - sisi kanan -->

        <div class="cert-media">

            ${cert.documents?.some(
                doc => doc.type === "pdf"
            )

                ? `
                    <div class="pdf-document-list">

                        ${renderPDFDocuments(cert.documents)}

                    </div>
                  `

                : P.gallery.render(
                    cert.title,
                    cert.images || []
                )

            }

        </div>

        `
    );


    /* ==================================================
       14. CONTACT SECTION
    ================================================== */

    /* 14.1. Contact Actions */

    render(
        '#contact-actions',

        `

        ${mail ? `

            <a
                class="btn btn-primary"
                href="${e(mail)}"
            >
                Kirim email ↗
            </a>

        ` : ''}


        ${tel ? `

            <a
                class="btn btn-outline"
                href="${e(tel)}"
            >
                Telepon
            </a>

        ` : ''}


        ${id.linkedin ? `

            <a
                class="btn btn-outline"
                href="${e(id.linkedin)}"
                target="_blank"
                rel="noopener noreferrer"
            >
                LinkedIn ↗
            </a>

        ` : ''}

        `
    );


    /* 14.2. Contact Location */

    if ($('#contact-location')) {

        $('#contact-location').textContent =
            id.location;

    }


    /* ==================================================
       15. EXPERIENCE FILTER
    ================================================== */

    P.createFilter(

        $('#experience-tabs'),

        [

            [
                'all',
                `Semua (${data.experience.length})`
            ],

            [
                'work',

                `Profesional (${data.experience.filter(
                    x => x.kind === 'work'
                ).length})`
            ],

            [
                'org',

                `Organisasi (${data.experience.filter(
                    x => x.kind === 'org'
                ).length})`
            ]

        ],

        renderExperience

    );


    /* ==================================================
       16. PORTFOLIO FILTER
    ================================================== */

    P.createFilter(

        $('#project-tabs'),

        [

            ['all', 'Semua'],

            ...[
                ...new Set(
                    data.projects.map(x => x.cat)
                )
            ]

                .sort()

                .map(cat => [cat, cat])

        ],

        renderProjects

    );


    /* ==================================================
       17. INITIAL CONTENT RENDERING
    ================================================== */

    /* 17.1. Experience */

    renderExperience();


    /* 17.2. Portfolio */

    renderProjects();


    /* 17.3. Skills */

    render(
        '#skill-list',
        data.skills.map(c.skillCard).join('')
    );


    /* 17.4. Awards */

    render(
        "#award-list",
        data.awards.map(c.awardCard).join("")
    );


    /* 17.5. Initialize Documentation Gallery */

    P.gallery.init();


    /* 17.6. Initialize PDF Viewer */

    pdf.initPDFViewer();

    pdf.renderThumbnails();


    /* ==================================================
       18. PORTFOLIO CARD INTERACTION
    ================================================== */

    // Membuka pengalaman yang relevan ketika
    // tombol pada kartu portofolio diklik.

    $('#project-list')?.addEventListener(
        'click',
        event => {


            /* 18.1. Identify Related Experience */

            const button = event.target.closest(
                '[data-exp]'
            );

            if (!button) {

                return;

            }


            /* 18.2. Activate All Experience Filter */

            $('#experience-tabs button[data-value="all"]')
                ?.click();


            /* 18.3. Locate Experience Card */

            const target = $(
                `#exp-${button.dataset.exp}`
            );

            if (!target) {

                return;

            }


            /* 18.4. Reduced Motion Preference */

            const reduceMotion = window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches;


            /* 18.5. Scroll to Related Experience */

            target.scrollIntoView({

                behavior: reduceMotion
                    ? 'auto'
                    : 'smooth',

                block: 'start'

            });


            /* 18.6. Accessibility Focus */

            target.setAttribute(
                'tabindex',
                '-1'
            );

            target.focus({

                preventScroll: true

            });

        }
    );


    /* ==================================================
       19. ACTIVE NAVIGATION / SCROLL SPY
    ================================================== */

    // Menandai menu navigasi berdasarkan section
    // yang sedang terlihat pada layar.

    if ('IntersectionObserver' in window) {

        const observer = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) {

                        return;

                    }


                    document

                        .querySelectorAll('.nav-links a')

                        .forEach(link => {


                            /* Identify Active Navigation */

                            const active =

                                link.hash ===
                                '#' + entry.target.id;


                            /* Update Active Class */

                            link.classList.toggle(
                                'active',
                                active
                            );


                            /* Accessibility State */

                            if (active) {

                                link.setAttribute(
                                    'aria-current',
                                    'location'
                                );

                            } else {

                                link.removeAttribute(
                                    'aria-current'
                                );

                            }

                        });

                });

            },

            {

                rootMargin: '-15% 0px -65% 0px'

            }

        );


        /* Register Website Sections */

        document

            .querySelectorAll('main section[id]')

            .forEach(
                section => observer.observe(section)
            );

    }


    /* ==================================================
       20. PRINT STATE MANAGEMENT
    ================================================== */

    // Menyimpan kondisi website sebelum dicetak.

    let printState;


    /* 20.1. Before Print */

    window.addEventListener('beforeprint', () => {

        if (printState) {

            return;

        }


        /* Preserve Current Filter State */

        printState = {

            experienceFilter,

            projectFilter

        };


        /* Render All Experience and Portfolio */

        renderExperience();

        renderProjects();

    });


    /* 20.2. After Print */

    window.addEventListener('afterprint', () => {

        if (!printState) {

            return;

        }


        /* Restore Previous Filter State */

        renderExperience(
            printState.experienceFilter
        );

        renderProjects(
            printState.projectFilter
        );


        /* Clear Print State */

        printState = undefined;

    });

})();


/* ==================================================
   END OF MAIN.JS
================================================== */
