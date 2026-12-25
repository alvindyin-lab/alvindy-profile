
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
    try { data = P.data = await P.content.loadPublic(); } catch (error) { console.error(error); document.querySelector("main").textContent = "Konten belum dapat dimuat. Silakan muat ulang halaman."; return; }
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

    // Memanggil komponen layout navbar dan footer.
    const site = data.website;
    const setText = (selector, value) => { const el = $(selector); if(el) el.textContent = value; };
    document.title = site.title;
    $('meta[name="description"]').content = site.description;
    const nameParts = data.identity.name.trim().split(/\s+/);
    const surname = nameParts.length > 1 ? nameParts.pop() : '';
    $('.hero h1').innerHTML = c.escapeHtml(nameParts.join(' ')) + (surname ? '<br><span>'+c.escapeHtml(surname)+'</span>' : '');
    setText('.hero .role', data.identity.role);
    setText('.hero .intro', site.heroIntro);
    setText('.contact-description', site.contactIntro);
    $('#about a[download]').href = data.identity.cv;
    $('#portfolio').hidden = !site.showProjects;
    $('#stats').hidden = !site.showStats;
    $('.hero-affiliations').hidden = !site.showAffiliations;
    $('#hero-project-link').hidden = !site.showProjects;
    data.navigation = data.navigation.filter(([key]) => key !== 'portfolio');
    if(site.showProjects) data.navigation.splice(data.navigation.length-2,0,['portfolio','Portofolio']);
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
                    category === 'all' || item.cat === category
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

    // Membentuk tautan telepon dan email.
    const tel = 'tel:+' + id.phone.replace(/\D/g, '');
    const mail = 'mailto:' + id.email;


    /* ==================================================
       09. PROFILE PORTRAIT
       ================================================== */

    // Tampilkan foto profil jika tersedia.
    // Jika tidak tersedia, gunakan monogram ADY.

    render(
        '#portrait',
        id.photo
            ? `<img src="${e(id.photo)}" alt="Foto ${e(id.name)}">`
            : '<div class="portrait-monogram" aria-label="Monogram Alvin Dwi Yunianto">ADY</div><span class="small">Personal portfolio</span>'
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
            data.education
                .replace('Mata kuliah yang relevan: ', '')
                .replace(/\.$/, '')
                .split(', ')
        )}
            </div>

        </div>
        `
    );

    // ==================================================
    // PDF DOCUMENT RENDERER
    // ==================================================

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

    render("#certification", `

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
        data.cert
            .replace("Kompetensi: ", "")
            .replace(/\.$/, "")
            .replace(", dan ", ", ")
            .split(", ")
    )}

        </div>

    </div>

    
<!-- Dokumentasi sertifikasi - sisi kanan -->
<div class="cert-media">

    ${cert.documents?.some(doc => doc.type === "pdf")

            ? `<div class="pdf-document-list">
                ${renderPDFDocuments(cert.documents)}
               </div>`

            : P.gallery.render(
                cert.title,
                cert.images || []
            )
        }

</div>


`);


    /* ==================================================
       14. CONTACT SECTION
       ================================================== */

    // Render tombol kontak profesional.

    render(
        '#contact-actions',
        `
        <a
            class="btn btn-primary"
            href="${e(mail)}"
        >
            Kirim email ↗
        </a>

        <a
            class="btn btn-outline"
            href="${e(tel)}"
        >
            Telepon
        </a>

        <a
            class="btn btn-outline"
            href="${e(id.linkedin)}"
            target="_blank"
            rel="noopener noreferrer"
        >
            LinkedIn ↗
        </a>
        `
    );

    // Render informasi lokasi.

    if ($('#contact-location')) {
        $('#contact-location').textContent = id.location;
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
                ).length
                })`
            ],

            [
                'org',
                `Organisasi (${data.experience.filter(
                    x => x.kind === 'org'
                ).length
                })`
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

    // Render seluruh pengalaman.
    renderExperience();

    // Render seluruh portofolio.
    renderProjects();

    // Render keahlian.
    render(
        '#skill-list',
        data.skills.map(c.skillCard).join('')
    );

    // Render penghargaan dan prestasi.

    render(
        "#award-list",
        data.awards.map(c.awardCard).join("")
    );



    /* Initialize documentation gallery */

    P.gallery.init();


    /* Initialize PDF Viewer */

    pdf.initPDFViewer();

    pdf.renderThumbnails();



    /* ==================================================
       18. PORTFOLIO CARD INTERACTION
       ================================================== */

    // Membuka pengalaman yang relevan ketika
    // tombol pada kartu portofolio diklik.

    $('#project-list')?.addEventListener('click', event => {

        // Identifikasi tombol pengalaman terkait.
        const button = event.target.closest('[data-exp]');

        if (!button) {
            return;
        }

        // Aktifkan filter semua pengalaman.
        $('#experience-tabs button[data-value="all"]')?.click();

        // Cari kartu pengalaman berdasarkan ID.
        const target = $(`#exp-${button.dataset.exp}`);

        if (!target) {
            return;
        }

        // Periksa preferensi animasi pengguna.
        const reduceMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        // Scroll menuju pengalaman terkait.
        target.scrollIntoView({
            behavior: reduceMotion ? 'auto' : 'smooth',
            block: 'start'
        });

        // Pindahkan fokus tanpa melakukan scroll tambahan.
        target.setAttribute('tabindex', '-1');

        target.focus({
            preventScroll: true
        });

    });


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

                            const active =
                                link.hash === '#' + entry.target.id;

                            // Tambahkan atau hapus class aktif.
                            link.classList.toggle(
                                'active',
                                active
                            );

                            // Aksesibilitas navigasi.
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

        // Daftarkan seluruh section ke observer.
        document
            .querySelectorAll('main section[id]')
            .forEach(section => observer.observe(section));

    }


    /* ==================================================
       20. PRINT STATE MANAGEMENT
       ================================================== */

    // Menyimpan kondisi website sebelum dicetak.
    let printState;


    /* Before Print */

    window.addEventListener('beforeprint', () => {

        if (printState) {
            return;
        }

        // Simpan filter dan kartu pengalaman yang terbuka.
        printState = {

            experienceFilter,

            projectFilter,

        };

        // Tampilkan seluruh pengalaman dan portofolio.
        renderExperience();
        renderProjects();

    });


    /* After Print */

    window.addEventListener('afterprint', () => {

        if (!printState) {
            return;
        }

        // Kembalikan filter sebelumnya.
        renderExperience(printState.experienceFilter);
        renderProjects(printState.projectFilter);

        // Bersihkan print state.
        printState = undefined;

    });

})();
