
/* ==========================================================
   ICONS.JS
   Personal Portfolio — Admin Icon Components

   Architecture : Reusable Component
   Type         : Inline SVG
   Dependency   : None
========================================================== */


/* ==========================================================
   01. SVG NAMESPACE
========================================================== */

const SVG_NS = 'http://www.w3.org/2000/svg';


/* ==========================================================
   02. ICON LIBRARY
========================================================== */

const ICONS = Object.freeze({

    /* 02.1. Brand */

    cube: `
        <path d="m12 2 9 5v10l-9 5-9-5V7z"/>
        <path d="m3 7 9 5 9-5"/>
        <path d="M12 12v10"/>
        <path d="m7.5 4.5 9 5"/>
    `,


    /* 02.2. Navigation */

    home: `
        <path d="m3 10 9-7 9 7"/>
        <path d="M5 9v12h14V9"/>
        <path d="M9 21v-8h6v8"/>
    `,

    dashboard: `
        <rect x="3" y="13" width="4" height="8" rx="1"
              fill="currentColor" stroke="none"/>
        <rect x="10" y="8" width="4" height="13" rx="1"
              fill="currentColor" stroke="none"/>
        <rect x="17" y="3" width="4" height="18" rx="1"
              fill="currentColor" stroke="none"/>
    `,

    document: `
        <path d="M14 2H6a2 2 0 0 0-2 2v16
                 a2 2 0 0 0 2 2h12
                 a2 2 0 0 0 2-2V8z"/>
        <path d="M14 2v6h6"/>
        <path d="M8 13h8"/>
        <path d="M8 17h8"/>
    `,

    briefcase: `
        <rect x="3" y="7" width="18" height="14" rx="2"/>
        <path d="M8 7V4a1 1 0 0 1 1-1h6
                 a1 1 0 0 1 1 1v3"/>
        <path d="M3 12a20 20 0 0 0 18 0"/>
        <path d="M12 12v3"/>
    `,

    settings: `
        <path d="M12 2h2l.7 3 2 .9 2.7-1.5
                 2.1 2.1-1.5 2.7.9 2 3 .8v2
                 l-3 .7-.9 2 1.5 2.7-2.1 2.1
                 -2.7-1.5-2 .9-.7 3h-2
                 l-.7-3-2-.9-2.7 1.5-2.1-2.1
                 1.5-2.7-.9-2-3-.7v-2
                 l3-.8.9-2-1.5-2.7 2.1-2.1
                 2.7 1.5 2-.9z"
              transform="translate(1 1) scale(.91)"/>
        <circle cx="12" cy="12" r="3"/>
    `,

    shield: `
        <path d="M12 2 3 6v6c0 5 4 8 9 10
                 5-2 9-5 9-10V6z"/>
        <path d="m8 12 3 3 5-6"/>
    `,


    /* 02.3. Dashboard Statistics */

    layers: `
        <path d="m12 3 10 5-10 5L2 8z"/>
        <path d="m2 12 10 5 10-5"/>
        <path d="m2 16 10 5 10-5"/>
    `,

    folder: `
        <path d="M3 7V5a2 2 0 0 1 2-2h5l3 3h6
                 a2 2 0 0 1 2 2v11
                 a2 2 0 0 1-2 2H5
                 a2 2 0 0 1-2-2z"/>
        <path d="M3 10h18"/>
    `,

    trophy: `
        <path d="M8 3h8v7a4 4 0 0 1-8 0z"/>
        <path d="M8 5H3v3a4 4 0 0 0 5 4"/>
        <path d="M16 5h5v3a4 4 0 0 1-5 4"/>
        <path d="M12 14v5"/>
        <path d="M7 22h10"/>
        <path d="M9 19h6v3H9z"/>
    `,


    /* 02.4. Publication */

    radio: `
        <circle cx="12" cy="12" r="2"
                fill="currentColor"/>
        <path d="M7 7a7 7 0 0 0 0 10"/>
        <path d="M17 7a7 7 0 0 1 0 10"/>
        <path d="M4 4a11 11 0 0 0 0 16"/>
        <path d="M20 4a11 11 0 0 1 0 16"/>
    `,

    upload: `
        <path d="M12 16V3"/>
        <path d="m7 8 5-5 5 5"/>
        <path d="M4 15v5a1 1 0 0 0 1 1h14
                 a1 1 0 0 0 1-1v-5"/>
    `,


    /* 02.5. Website */

    globe: `
        <circle cx="12" cy="12" r="10"/>
        <ellipse cx="12" cy="12" rx="4.5" ry="10"/>
        <path d="M2 12h20"/>
        <path d="M4 6.5h16"/>
        <path d="M4 17.5h16"/>
    `,

    externalLink: `
        <path d="M13 3h8v8"/>
        <path d="m21 3-11 11"/>
        <path d="M10 3H5a2 2 0 0 0-2 2v14
                 a2 2 0 0 0 2 2h14
                 a2 2 0 0 0 2-2v-5"/>
    `,

    chevronRight: `
        <path d="m9 5 7 7-7 7"/>
    `,


    /* 02.6. Authentication */

    mail: `
        <rect x="3" y="5" width="18" height="14" rx="2"/>
        <path d="m3 7 9 6 9-6"/>
    `,

    lock: `
        <rect x="4" y="10" width="16" height="12" rx="2"/>
        <path d="M8 10V6a4 4 0 0 1 8 0v4"/>
        <circle cx="12" cy="16" r="1"/>
    `,

    eye: `
        <path d="M2 12s3.5-7 10-7 10 7 10 7
                 -3.5 7-10 7S2 12 2 12z"/>
        <circle cx="12" cy="12" r="3"/>
    `,

    eyeOff: `
        <path d="m3 3 18 18"/>
        <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"/>
        <path d="M9.5 5.3A10.8 10.8 0 0 1 12 5
                 c6.5 0 10 7 10 7a15.7 15.7 0 0 1-3 3.7"/>
        <path d="M6.2 6.2C3.5 8.2 2 12 2 12
                 s3.5 7 10 7a10 10 0 0 0 5.8-1.8"/>
    `,

    login: `
        <path d="M14 3h5a2 2 0 0 1 2 2v14
                 a2 2 0 0 1-2 2h-5"/>
        <path d="M3 12h12"/>
        <path d="m10 7 5 5-5 5"/>
    `,

    arrowLeft: `
        <path d="M20 12H4"/>
        <path d="m11 5-7 7 7 7"/>
    `,

    logout: `
        <path d="M10 3H5a2 2 0 0 0-2 2v14
                 a2 2 0 0 0 2 2h5"/>
        <path d="M9 12h12"/>
        <path d="m16 7 5 5-5 5"/>
    `,


    /* 02.7. Semantic Status */

    checkCircle: `
        <circle cx="12" cy="12" r="10"/>
        <path d="m7.5 12 3 3 6-6"/>
    `,

    info: `
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 11v6"/>
        <circle cx="12" cy="7" r=".8"
                fill="currentColor" stroke="none"/>
    `,

    clock: `
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l4 2"/>
    `,

    warning: `
        <path d="m12 3 10 18H2z"/>
        <path d="M12 9v5"/>
        <circle cx="12" cy="17" r=".8"
                fill="currentColor" stroke="none"/>
    `,

    error: `
        <circle cx="12" cy="12" r="10"/>
        <path d="m8 8 8 8"/>
        <path d="m16 8-8 8"/>
    `

});


/* ==========================================================
   03. REUSABLE SVG FACTORY
========================================================== */

export function createIcon(name, options = {}) {

    const {
        size = 24,
        strokeWidth = 1.8,
        className = ''
    } = options;


    /* 03.1. Validate Icon */

    if (!Object.hasOwn(ICONS, name)) {

        throw new Error(`Icon "${name}" tidak tersedia.`);

    }


    /* 03.2. Create SVG Element */

    const svg = document.createElementNS(
        SVG_NS,
        'svg'
    );


    /* 03.3. SVG Configuration */

    const attributes = {

        xmlns: SVG_NS,

        width: size,

        height: size,

        viewBox: '0 0 24 24',

        fill: 'none',

        stroke: 'currentColor',

        'stroke-width': strokeWidth,

        'stroke-linecap': 'round',

        'stroke-linejoin': 'round',

        'aria-hidden': 'true',

        focusable: 'false'

    };


    for (const [key, value] of Object.entries(attributes)) {

        svg.setAttribute(key, String(value));

    }


    /* 03.4. Optional CSS Class */

    if (className) {

        svg.setAttribute('class', className);

    }


    /* 03.5. Insert Static Icon Geometry */

    svg.innerHTML = ICONS[name];


    return svg;

}


/* ==========================================================
   04. ICON AVAILABILITY
========================================================== */

export function hasIcon(name) {

    return Object.hasOwn(ICONS, name);

}


/* ==========================================================
   END OF ICONS.JS
========================================================== */
