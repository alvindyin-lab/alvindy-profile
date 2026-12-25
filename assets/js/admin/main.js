
/* ==================================================
   ADMIN APPLICATION CONTROLLER
   Personal Portfolio — Admin Dashboard
================================================== */


/* ==================================================
   01. MODULE IMPORTS
================================================== */

// Schema & Form Components
import { groups, menus } from './schema.js';
import { el, button, renderGroups } from './forms.js';

// Services
import * as github from '../services/github.js';
import * as auth from '../services/auth.js';

// Authentication Components
import { showLogin } from './components/login.js';
import { renderSecurity } from './components/security.js';


/* ==================================================
   02. APPLICATION CONFIGURATION
================================================== */

const P = window.Portfolio;

const app = document.querySelector('#app');
const status = document.querySelector('#status');

const notify = t => status.textContent = t;


/* ==================================================
   03. APPLICATION STATE
================================================== */

let draft;
let menu = 'Dashboard';
let tab = '';
let busy = false;

let lastActivity = Date.now();


/* ==================================================
   04. ERROR HANDLING
================================================== */

function fail(e) {
    notify(e.message || String(e));
}


/* ==================================================
   05. AUTHENTICATION & SESSION MANAGEMENT
================================================== */

/* 05.1. Login */

function login() {

    showLogin(app, notify, data => {

        draft = data;
        menu = 'Dashboard';
        lastActivity = Date.now();

        notify('Login berhasil.');

        render();

    });

}


/* 05.2. Lock Session */

function lock(message) {

    auth.logout();

    draft = null;

    notify(message);

    login();

}


/* 05.3. Logout */

function logout() {

    if (
        busy ||
        !confirm(
            'Keluar? Draft yang belum dipublikasikan akan hilang.'
        )
    ) {
        return;
    }

    lock('Anda telah keluar.');

}


/* 05.4. Reset Credential */

async function resetCredential() {

    if (
        busy ||
        !confirm(
            'Hapus credential lokal dan draft? Token diperlukan kembali.'
        )
    ) {
        return;
    }

    try {

        await auth.reset();

        lock('Credential lokal dihapus.');

    } catch (e) {

        fail(e);

    }

}


/* ==================================================
   06. DATA VALIDATION
================================================== */

function validate() {

    /* 06.1. Media Validation */

    const media = v => {

        if (!v) return;

        if (
            /^assets\/[a-zA-Z0-9 _./%()–-]+$/.test(v) &&
            !v.split('/').includes('..') &&
            !/%(?:2e|2f|5c)/i.test(v)
        ) {
            return;
        }

        const u = new URL(v);

        if (
            u.protocol !== 'https:' ||
            u.username ||
            u.password
        ) {
            throw new Error(
                'Gunakan path assets/ atau URL HTTPS.'
            );
        }

    };


    /* 06.2. LinkedIn Validation */

    if (
        draft.identity.linkedin &&
        new URL(draft.identity.linkedin).protocol !== 'https:'
    ) {
        throw new Error('LinkedIn harus HTTPS.');
    }


    /* 06.3. Media Collection Validation */

    for (const v of [

        draft.identity.photo,
        draft.identity.cv,

        ...draft.awards.flatMap(x => x.images),

        ...draft.certification.images,

        ...draft.certification.documents.map(x => x.src)

    ]) {
        media(v);
    }


    /* 06.4. Required Field Validation */

    if (!draft.identity.name.trim()) {

        throw new Error('Nama wajib diisi.');

    }

}


/* ==================================================
   07. CONTENT PUBLICATION
================================================== */

async function publish() {

    /* 07.1. Publication Confirmation */

    if (
        busy ||
        !confirm(
            'Publikasikan seluruh draft dan media ke repository publik?'
        )
    ) {
        return;
    }


    /* 07.2. Disable Form Controls */

    busy = true;

    const controls = [
        ...app.querySelectorAll(
            'button,input,textarea,select'
        )
    ];

    controls.forEach(x => x.disabled = true);


    /* 07.3. Validate & Publish */

    try {

        validate();

        const sha = await github.publish(draft);

        notify(
            'Commit berhasil: ' +
            sha.slice(0, 8) +
            '. Tunggu deployment GitHub Pages.'
        );

    } catch (e) {

        fail(e);

    } finally {

        busy = false;

        controls.forEach(x => x.disabled = false);

    }

}


/* ==================================================
   08. APPLICATION RENDERING
================================================== */

function render() {

    /* 08.1. Reset Application Container */

    app.replaceChildren();


    /* 08.2. Header Navigation */

    const header = el('header', null, {
        className: 'top'
    });

    header.append(

        el('strong', 'Personal Admin'),

        button('Publikasikan', publish),

        button('Keluar', logout)

    );


    /* 08.3. Dashboard Layout */

    const shell = el('div', null, {
        className: 'shell'
    });

    const side = el('nav');
    const body = el('article');


    /* 08.4. Sidebar Navigation */

    for (const m of Object.keys(menus)) {

        const b = button(m, () => {

            menu = m;
            tab = menus[m][0] || '';

            render();

        });

        b.className = m === menu ? 'active' : '';

        side.append(b);

    }


    /* 08.5. Mount Application Layout */

    shell.append(side, body);

    app.append(header, shell);

    body.append(el('h1', menu));


    /* 08.6. Dashboard Content */

    if (menu === 'Dashboard') {

        body.append(

            el(
                'p',
                `${draft.experience.length} pengalaman · ` +
                `${draft.projects.length} proyek · ` +
                `${draft.awards.length} prestasi`
            ),

            el(
                'p',
                'Perubahan disimpan sebagai draft dalam sesi ini ' +
                'sampai Anda memilih Publikasikan.'
            ),

            el('a', 'Buka website publik', {
                href: '../',
                target: '_blank',
                rel: 'noopener'
            })

        );

        return;

    }


    /* 08.7. Security Content */

    if (menu === 'Keamanan') {

        renderSecurity(
            body,
            notify,
            resetCredential
        );

        return;

    }


    /* 08.8. Tab Navigation */

    const tabs = el('div', null, {
        className: 'row tabs'
    });

    for (const t of menus[menu]) {

        const b = button(t, () => {

            tab = t;

            render();

        });

        b.className = t === tab ? 'active' : '';

        tabs.append(b);

    }

    body.append(tabs);


    /* 08.9. Dynamic Form Rendering */

    renderGroups(

        body,
        groups[tab],
        draft,
        render,
        github.stage,
        notify

    );

}


/* ==================================================
   09. SESSION ACTIVITY MONITORING
================================================== */

/* 09.1. User Activity Detection */

for (const event of ['pointerdown', 'keydown', 'input']) {

    document.addEventListener(event, () => {

        if (draft) {

            lastActivity = Date.now();

        }

    });

}


/* 09.2. Automatic Session Lock */

setInterval(() => {

    if (
        draft &&
        !busy &&
        Date.now() - lastActivity >= 15 * 60 * 1000
    ) {

        lock(
            'Sesi terkunci karena tidak aktif. ' +
            'Draft belum dipublikasikan dihapus.'
        );

    }

}, 1000);


/* ==================================================
   10. BROWSER EVENT HANDLERS
================================================== */

/* 10.1. Prevent Accidental Page Exit */

window.addEventListener('beforeunload', e => {

    if (draft) {

        e.preventDefault();

        e.returnValue = '';

    }

});


/* ==================================================
   11. APPLICATION INITIALIZATION
================================================== */

login();


/* ==================================================
   END OF ADMIN APPLICATION CONTROLLER
================================================== */
