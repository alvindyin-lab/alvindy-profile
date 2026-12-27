
/* ==========================================================
   DASHBOARD.JS
   Personal Portfolio — Admin Dashboard Component

   Architecture : Modular ES Module
   Scope        : Dashboard Menu
   Stylesheet   : dashboard.css
   Dependencies : forms.js, icons.js
========================================================== */


/* ==========================================================
   01. MODULE IMPORTS
========================================================== */

import { el } from '../forms.js';

import { createIcon } from './icons.js';


/* ==========================================================
   02. DASHBOARD CONFIGURATION
========================================================== */

const DASHBOARD_CONFIG = Object.freeze({

    title: 'Dashboard',

    summaryTitle: 'Ringkasan Portofolio',

    summaryDescription:
        'Ringkasan data portofolio yang dikelola.',

    publicationTitle: 'Status Publikasi',

    publicationNote:
        'Draft berada dalam memori hingga Anda memilih Publikasikan.',

    websiteTitle: 'Website Publik',

    websiteDescription:
        'Lihat hasil terbaru dari portofolio Anda.',

    websiteButtonLabel: 'Buka website publik',

    websiteUrl: '../'

});


/* ==========================================================
   03. STATISTICS CONFIGURATION
========================================================== */

const STATISTICS_CONFIG = Object.freeze([

    {
        key: 'experience',
        label: 'Pengalaman',
        icon: 'briefcase',
        variant: 'experience'
    },

    {
        key: 'projects',
        label: 'Proyek',
        icon: 'folder',
        variant: 'projects'
    },

    {
        key: 'awards',
        label: 'Prestasi',
        icon: 'trophy',
        variant: 'awards'
    }

]);


/* ==========================================================
   04. REUSABLE ICON CONTAINER
========================================================== */

function createIconContainer(iconName, className) {

    const container = el('span', null, {

        className

    });

    container.append(

        createIcon(iconName)

    );

    return container;

}


/* ==========================================================
   05. DASHBOARD PAGE HEADING
========================================================== */

function createDashboardHeading() {

    const heading = el('div', null, {

        className: 'dashboard-heading'

    });

    heading.append(

        createIcon('dashboard'),

        el('h1', DASHBOARD_CONFIG.title)

    );

    return heading;

}


/* ==========================================================
   06. REUSABLE SECTION HEADER
========================================================== */

function createSectionHeader({

    icon,
    title,
    description

}) {

    const header = el('div', null, {

        className: 'dashboard-section-header'

    });


    /* 06.1. Section Icon */

    const sectionIcon = createIconContainer(

        icon,

        'dashboard-section-icon'

    );


    /* 06.2. Section Text */

    const content = el('div', null, {

        className: 'dashboard-section-heading-content'

    });

    content.append(

        el('h2', title),

        el('p', description)

    );


    /* 06.3. Assemble Header */

    header.append(

        sectionIcon,

        content

    );

    return header;

}


/* ==========================================================
   07. STATISTICS DATA HELPER
========================================================== */

function getStatisticValue(draft, key) {

    const data = draft?.[key];

    if (!Array.isArray(data)) {

        throw new TypeError(
            `Data statistik "${key}" tidak valid.`
        );

    }

    return data.length;

}


/* ==========================================================
   08. REUSABLE STATISTICS CARD
========================================================== */

function createStatisticCard({

    label,
    value,
    icon,
    variant

}) {

    /* 08.1. Card Container */

    const card = el('div', null, {

        className:
            `dashboard-stat-card dashboard-stat-card--${variant}`

    });


    /* 08.2. Card Icon */

    const cardIcon = createIconContainer(

        icon,

        'dashboard-stat-icon'

    );


    /* 08.3. Card Content */

    const content = el('div', null, {

        className: 'dashboard-stat-content'

    });


    /* 08.4. Statistic Value */

    const statisticValue = el(

        'span',

        String(value),

        {
            className: 'dashboard-stat-value'
        }

    );


    /* 08.5. Statistic Label */

    const statisticLabel = el(

        'span',

        label,

        {
            className: 'dashboard-stat-label'
        }

    );


    /* 08.6. Assemble Card */

    content.append(

        statisticValue,

        statisticLabel

    );

    card.append(

        cardIcon,

        content

    );

    return card;

}


/* ==========================================================
   09. STATISTICS GRID
========================================================== */

function createStatisticsGrid(draft) {

    const grid = el('div', null, {

        className: 'dashboard-stats'

    });


    /* 09.1. Generate Statistics Dynamically */

    for (const statistic of STATISTICS_CONFIG) {

        const card = createStatisticCard({

            label: statistic.label,

            value: getStatisticValue(
                draft,
                statistic.key
            ),

            icon: statistic.icon,

            variant: statistic.variant

        });

        grid.append(card);

    }

    return grid;

}


/* ==========================================================
   10. PUBLICATION STATUS CONFIGURATION
========================================================== */

function getPublicationStatus(changed) {

    if (changed) {

        return {

            variant: 'pending',

            icon: 'clock',

            message:
                'Terdapat perubahan yang belum dipublikasikan.'

        };

    }

    return {

        variant: 'clean',

        icon: 'checkCircle',

        message:
            'Tidak ada perubahan draft.'

    };

}


/* ==========================================================
   11. PUBLICATION STATUS COMPONENT
========================================================== */

function createPublicationStatus(changed) {

    const state = getPublicationStatus(changed);


    /* 11.1. Status Container */

    const status = el('div', null, {

        className:

            'dashboard-publication-status ' +

            `dashboard-publication-status--${state.variant}`

    });

    status.setAttribute('role', 'status');


    /* 11.2. Status Icon and Message */

    status.append(

        createIcon(state.icon),

        el('span', state.message)

    );

    return status;

}


/* ==========================================================
   12. PUBLICATION INFORMATION NOTE
========================================================== */

function createPublicationNote() {

    const note = el('div', null, {

        className: 'dashboard-publication-note'

    });

    note.append(

        createIcon('info'),

        el(

            'span',

            DASHBOARD_CONFIG.publicationNote

        )

    );

    return note;

}


/* ==========================================================
   13. PUBLICATION SECTION
========================================================== */

function createPublicationSection(changed) {

    /* 13.1. Section Container */

    const section = el('section', null, {

        className: 'dashboard-publication'

    });


    /* 13.2. Section Icon */

    const sectionIcon = createIconContainer(

        'radio',

        'dashboard-section-icon'

    );


    /* 13.3. Section Content */

    const content = el('div', null, {

        className: 'dashboard-section-content'

    });


    /* 13.4. Assemble Content */

    content.append(

        el(

            'h2',

            DASHBOARD_CONFIG.publicationTitle

        ),

        createPublicationStatus(changed),

        createPublicationNote()

    );


    /* 13.5. Assemble Section */

    section.append(

        sectionIcon,

        content

    );

    return section;

}


/* ==========================================================
   14. PUBLIC WEBSITE BUTTON
========================================================== */

function createWebsiteButton() {

    /* 14.1. Anchor Element */

    const link = el('a', null, {

        className: 'dashboard-website-button',

        href: DASHBOARD_CONFIG.websiteUrl,

        target: '_blank',

        rel: 'noopener noreferrer'

    });


    /* 14.2. Button Content */

    link.append(

        createIcon('externalLink'),

        el(

            'span',

            DASHBOARD_CONFIG.websiteButtonLabel

        ),

        createIcon('chevronRight')

    );

    return link;

}


/* ==========================================================
   15. PUBLIC WEBSITE SECTION
========================================================== */

function createWebsiteSection() {

    /* 15.1. Section Container */

    const section = el('section', null, {

        className: 'dashboard-public-website'

    });


    /* 15.2. Section Icon */

    const sectionIcon = createIconContainer(

        'globe',

        'dashboard-section-icon'

    );


    /* 15.3. Section Content */

    const content = el('div', null, {

        className: 'dashboard-section-content'

    });


    /* 15.4. Assemble Content */

    content.append(

        el(

            'h2',

            DASHBOARD_CONFIG.websiteTitle

        ),

        el(

            'p',

            DASHBOARD_CONFIG.websiteDescription

        ),

        createWebsiteButton()

    );


    /* 15.5. Assemble Section */

    section.append(

        sectionIcon,

        content

    );

    return section;

}


/* ==========================================================
   16. SECONDARY CONTENT GRID
========================================================== */

function createSecondaryGrid(changed) {

    const grid = el('div', null, {

        className: 'dashboard-secondary-grid'

    });

    grid.append(

        createPublicationSection(changed),

        createWebsiteSection()

    );

    return grid;

}


/* ==========================================================
   17. MAIN DASHBOARD PANEL
========================================================== */

function createDashboardPanel(draft, changed) {

    /* 17.1. Panel Container */

    const panel = el('section', null, {

        className: 'dashboard-panel'

    });


    /* 17.2. Summary Header */

    const header = createSectionHeader({

        icon: 'layers',

        title: DASHBOARD_CONFIG.summaryTitle,

        description: DASHBOARD_CONFIG.summaryDescription

    });


    /* 17.3. Statistics */

    const statistics = createStatisticsGrid(draft);


    /* 17.4. Section Divider */

    const divider = el('hr', null, {

        className: 'dashboard-divider'

    });


    /* 17.5. Secondary Information */

    const secondary = createSecondaryGrid(changed);


    /* 17.6. Assemble Panel */

    panel.append(

        header,

        statistics,

        divider,

        secondary

    );

    return panel;

}


/* ==========================================================
   18. MAIN DASHBOARD RENDERER
========================================================== */

export function renderDashboard(body, draft, changed) {

    /* 18.1. Validate Render Container */

    if (!(body instanceof HTMLElement)) {

        throw new TypeError(
            'Dashboard render container tidak valid.'
        );

    }


    /* 18.2. Validate Draft */

    if (!draft || typeof draft !== 'object') {

        throw new TypeError(
            'Data draft Dashboard tidak tersedia.'
        );

    }


    /* 18.3. Create Dashboard Components */

    const heading = createDashboardHeading();

    const panel = createDashboardPanel(

        draft,

        Boolean(changed)

    );


    /* 18.4. Apply Dashboard CSS Scope */

    body.classList.add('dashboard-view');


    /* 18.5. Render Dashboard */

    body.replaceChildren(

        heading,

        panel

    );

}


/* ==========================================================
   END OF DASHBOARD.JS
========================================================== */
