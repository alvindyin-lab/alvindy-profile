
/* ==================================================
   CARDS.JS
   Alvin Dwi Yunianto — Personal Portfolio

   Reusable Card Components & SVG Illustrations
   ================================================== */

(() => {

    /* ==================================================
       01. INITIALIZATION & DEPENDENCIES
       ================================================== */

    const P = window.Portfolio;


    /* ==================================================
       02. HTML SECURITY UTILITIES
       ================================================== */

    // Mengubah karakter khusus menjadi HTML entities.

    const escapeHtml = value => String(value)
        .replace(/[&<>"']/g, char => ({

            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'

        })[char]);


    // Shortcut untuk fungsi escapeHtml.

    const e = escapeHtml;


    /* ==================================================
       03. TAG COMPONENT
       ================================================== */

    // Membuat kumpulan tag berdasarkan array data.

    const tags = items => items
        .map(item => `
            <span class="tag">${e(item)}</span>
        `)
        .join('');


    /* ==================================================
       04. STATISTICS COMPONENT
       ================================================== */

    // Menampilkan angka dan deskripsi pencapaian.

    const stat = ([value, label]) => `

        <div class="stat">

            <strong>${e(value)}</strong>

            <span>${e(label)}</span>

        </div>

    `;


    /* ==================================================
       05. EXPERIENCE CARD COMPONENT
       ================================================== */

    const experienceCard = (item, index) => `

        <details
            class="card experience"
            id="exp-${index}"
        >

            <summary>

                <!-- Organization Abbreviation -->

                <span
                    class="abbr"
                    aria-hidden="true"
                >
                    ${e(item.abbr)}
                </span>


                <!-- Experience Information -->

                <div>

                    <div class="label">
                        ${e(item.role)}
                    </div>

                    <h3>${e(item.name)}</h3>

                    <div class="role-line">
                        ${e(item.org)}
                    </div>

                </div>


                <!-- Period & Achievement -->

                <div class="exp-right">

                    <div class="small">
                        ${e(item.date)}
                    </div>

                    <!-- <strong>
                        ${e(item.impact)}
                    </strong> -->

                </div>


                <!-- Expand & Collapse Indicator -->

                <span
                    class="plus"
                    aria-hidden="true"
                >+</span>

            </summary>


            <!-- Experience Details -->

            <div class="exp-detail">

                <ul>
                    ${item.details
            .map(detail => `
                            <li>${e(detail)}</li>
                        `)
            .join('')
        }
                </ul>

            </div>

        </details>

    `;


    /* ==================================================
       06. PROJECT VECTOR ILLUSTRATIONS
       ================================================== */

    // Ilustrasi vektor untuk prototype.
    // Bukan dokumentasi pekerjaan atau karya asli.

    const artShapes = {

        /* Customer Relationship Management */

        crm: `
            <rect
                x="18"
                y="13"
                width="164"
                height="92"
                rx="5"
            />

            <path
                d="M18 33H182M58 33V105M18 54H182M18 75H182M18 90H182"
            />

            <path
                d="M70 69l27-12 25 5 35-18"
                stroke-width="3"
            />
        `,


        /* Marketing & Business Growth */

        growth: `
            <path d="M15 103H185M25 103V25"/>

            <rect
                x="42"
                y="75"
                width="25"
                height="28"
            />

            <rect
                x="82"
                y="53"
                width="25"
                height="50"
            />

            <rect
                x="122"
                y="25"
                width="25"
                height="78"
            />

            <path
                d="M40 56l45-27 30 5 42-23m-19 0h19v19"
            />
        `,


        /* Creative Media & Graphic Design */

        creative: `
            <rect
                x="29"
                y="8"
                width="83"
                height="105"
                rx="5"
            />

            <rect
                x="94"
                y="30"
                width="80"
                height="76"
                rx="4"
                fill="currentColor"
                fill-opacity=".13"
            />

            <circle
                cx="67"
                cy="41"
                r="16"
            />

            <path
                d="M43 83l21-25 15 14 16-20M42 98h48M107 89h51"
            />
        `,


        /* Website & Digital Development */

        web: `
            <rect
                x="15"
                y="12"
                width="170"
                height="96"
                rx="6"
            />

            <path d="M15 32h170"/>

            <circle cx="26" cy="22" r="2"/>

            <circle cx="36" cy="22" r="2"/>

            <circle cx="46" cy="22" r="2"/>

            <rect
                x="30"
                y="46"
                width="65"
                height="47"
            />

            <path
                d="M108 48h60m-60 13h45m-45 13h60m-60 13h30"
            />
        `,


        /* Journalism & Publication */

        journal: `
            <rect
                x="42"
                y="10"
                width="111"
                height="100"
                rx="4"
            />

            <path
                d="M56 28h83M56 43h37v30H56zM103 43h36m-36 10h36m-36 10h25M56 85h83M56 96h70"
            />
        `,


        /* Event Management */

        event: `
            <rect
                x="22"
                y="22"
                width="156"
                height="83"
                rx="5"
            />

            <path
                d="M22 43h156M53 12v20M147 12v20"
            />

            <circle
                cx="70"
                cy="66"
                r="11"
            />

            <circle
                cx="130"
                cy="66"
                r="11"
            />

            <path
                d="M47 94q23-26 46 0m14 0q23-26 46 0"
            />
        `,


        /* Theater & Performing Arts */

        stage: `
            <path
                d="M17 14h166v91H17zM17 14q30 65 65 0M183 14q-30 65-65 0M17 104h166M47 83h106"
            />

            <circle
                cx="100"
                cy="57"
                r="13"
            />

            <path
                d="M100 70v26M85 82h30"
            />
        `

    };


    /* ==================================================
       07. PROJECT CARD COMPONENT
       ================================================== */

    const projectCard = (project, index) => `

        <article class="card project">

            <!-- Project Illustration -->

            <div class="project-art ${e(project.style)}">

                <span class="art-num">
                    WORK / ${String(index + 1).padStart(2, '0')}
                </span>

                <svg
                    viewBox="0 0 200 120"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linejoin="round"
                    stroke-linecap="round"
                    aria-hidden="true"
                >
                    ${artShapes[project.style] || ''}
                </svg>

            </div>


            <!-- Project Content -->

            <div class="project-body">

                <div class="label">
                    ${e(project.cat)} · ${e(project.sub)}
                </div>

                <h3>${e(project.title)}</h3>

                <p>${e(project.desc)}</p>


                <!-- Project Result -->

                <div class="result">
                    ${e(project.result)}
                </div>


                <!-- Related Experience Button -->

                <button
                    type="button"
                    class="text-link"
                    data-exp="${project.idx}"
                >
                    Lihat pengalaman terkait ↗
                </button>

            </div>

        </article>

    `;


    /* ==================================================
       08. REUSABLE SVG ICON LIBRARY
       ================================================== */

    const iconPaths = {

        /* Target / Hard Skills */

        target: `
            <circle cx="12" cy="12" r="9"/>

            <circle cx="12" cy="12" r="5"/>

            <circle cx="12" cy="12" r="1"/>
        `,


        /* Users / Soft Skills */

        users: `
            <circle cx="9" cy="8" r="3"/>

            <path
                d="M3 20v-2a6 6 0 0 1 12 0v2M17 5a3 3 0 0 1 0 6m1 3a5 5 0 0 1 3 4v2"
            />
        `,


        /* Software & Tools */

        tools: `
            <rect
                x="3"
                y="4"
                width="18"
                height="13"
                rx="2"
            />

            <path
                d="M8 21h8m-4-4v4M7 9l3 3-3 3m6 0h4"
            />
        `,


        /* Globe / Languages */

        globe: `
            <circle cx="12" cy="12" r="9"/>

            <ellipse
                cx="12"
                cy="12"
                rx="4"
                ry="9"
            />

            <path d="M3 12h18"/>
        `,


        /* Location Pin */

        pin: `
            <path
                d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0z"
            />

            <circle
                cx="12"
                cy="10"
                r="2.5"
            />
        `,


        /* Email */

        mail: `
            <rect
                x="3"
                y="5"
                width="18"
                height="14"
                rx="2"
            />

            <path d="m3 7 9 6 9-6"/>
        `,


        /* Phone */

        phone: `
            <path
                d="M5 3h4l2 5-3 2a14 14 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2z"
            />
        `,


        /* External Link */

        link: `
            <path
                d="M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2m0 6a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2"
            />
        `

    };


    /* ==================================================
       09. SVG ICON COMPONENT
       ================================================== */

    // Mengambil ikon berdasarkan nama pada iconPaths.

    const icon = name => `

        <svg
            class="icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            ${iconPaths[name] || ''}
        </svg>

    `;


    /* ==================================================
       10. INFORMATION ROW COMPONENT
       ================================================== */

    // Menampilkan informasi profil dan kontak.
    // Mendukung teks biasa maupun hyperlink.

    const infoRow = (name, label, value, href) => `

        <div class="info-row">

            ${icon(name)}

            <div>

                <strong>${e(label)}</strong>

                ${href

            ? `
                        <a
                            href="${e(href)}"
                            ${href.startsWith('https:')
                ? 'target="_blank" rel="noopener noreferrer"'
                : ''}
                        >
                            ${e(value)}
                        </a>
                    `

            : `
                        <span>${e(value)}</span>
                    `

        }

            </div>

        </div>

    `;


    /* ==================================================
       11. SKILL CARD COMPONENT
       ================================================== */

    const skillCard = (skill, index) => `

        <article class="card">

            <!-- Skill Category Icon -->

            <div class="icon-tile">

                ${icon(
        ['target', 'users', 'tools', 'globe'][index]
    )}

            </div>


            <!-- Skill Category Heading -->

            <h3>${e(skill.title)}</h3>


            <!-- Skill Items -->

            <div class="tag-row">
                ${tags(skill.items)}
            </div>

        </article>

    `;


    /* ==================================================
       12. AWARD CARD COMPONENT
       ================================================== */

    const awardCard = award => {

        const title =
            typeof award === "string"
                ? award
                : award.title;

        const images =
            typeof award === "string"
                ? []
                : award.images || [];

        return `
        <div class="award">

            <div class="award-heading">

    <span class="award-icon" aria-hidden="true">
        ✧
    </span>

    <div class="award-info">

        <strong class="award-title">
            ${e(award.title.replace(/\s*\(\d{4}\)\.?\s*$/, ''))}
        </strong>

        <span class="award-year">
            ${e(award.year || award.title.match(/\((\d{4})\)/)?.[1] || '')}
        </span>

    </div>

</div>

            <div class="award-documentation">

                ${P.gallery.render(title, images)}

            </div>

        </div>
    `;

    };


    /* ==================================================
       13. EXPORT REUSABLE COMPONENTS
       ================================================== */

    // Menyediakan seluruh komponen agar dapat
    // digunakan oleh main.js dan modul lainnya.

    P.components = {

        escapeHtml,

        tags,

        stat,

        experienceCard,

        projectCard,

        skillCard,

        awardCard,

        icon,

        infoRow

    };

})();
