
/* ==========================================================
   MAIN.JS
   Personal Portfolio — Admin Dashboard

   Architecture : Hybrid Modular Architecture
   Application  : Admin Entry Point
   Session      : Persistent Authentication
   Theme        : Modern Dark Navy
========================================================== */


/* ==========================================================
   01. MODULE IMPORTS
========================================================== */

import { groups, menus } from './schema.js';

import {
    el,
    button,
    renderGroups
} from './forms.js';

import * as auth from '../services/auth.js';

import * as storage from '../services/storage.js';

import { showLogin } from './components/login.js';

import { renderSecurity } from './components/security.js';

import { renderDashboard } from './components/dashboard.js';

import { createIcon } from './components/icons.js';


/* ==========================================================
   02. INITIALIZATION & DEPENDENCIES
========================================================== */

const P = window.Portfolio;

const app = document.querySelector('#app');

const status = document.querySelector('#status');

const security = P.backend.security;


/* ==========================================================
   03. ADMIN CONFIGURATION
========================================================== */

/* 03.1. Menu Configuration */

const MENU_CONFIG = Object.freeze({

    'Dashboard': {
        icon: 'home',
        scope: 'dashboard-view'
    },

    'Curriculum Vitae': {
        icon: 'document',
        scope: 'cv-view'
    },

    'Portofolio': {
        icon: 'briefcase',
        scope: 'portfolio-view'
    },

    'Pengaturan Website': {
        icon: 'settings',
        scope: 'settings-view'
    },

    'Keamanan': {
        icon: 'shield',
        scope: 'security-view'
    }

});


/* 03.2. Notification Configuration */

const STATUS_CONFIG = Object.freeze({

    success: {
        icon: 'checkCircle'
    },

    info: {
        icon: 'info'
    },

    warning: {
        icon: 'warning'
    },

    error: {
        icon: 'error'
    }

});


/* ==========================================================
   04. APPLICATION STATE
========================================================== */

let draft = null;

let revision = null;

let baseline = '';

let menu = 'Dashboard';

let tab = '';

let busy = false;

let lastActivity = Date.now();


/* ==========================================================
   05. APPLICATION UTILITIES
========================================================== */

/* 05.1. Global Notification */

function notify(message, type = 'info') {

    const text = String(message ?? '');

    status.replaceChildren();

    status.removeAttribute('data-type');

    if (!text.trim()) return;


    /* Validate Notification Type */

    const statusType = Object.hasOwn(
        STATUS_CONFIG,
        type
    ) ? type : 'info';


    /* Configure Status Bar */

    status.dataset.type = statusType;

    status.setAttribute('role', 'status');

    status.setAttribute(
        'aria-live',
        'polite'
    );


    /* Render Status Icon and Message */

    status.append(

        createIcon(
            STATUS_CONFIG[statusType].icon
        ),

        el('span', text)

    );

}


/* 05.2. Draft Change Detection */

function changed() {

    return (
        draft !== null &&
        JSON.stringify(draft) !== baseline
    );

}


/* 05.3. Error Notification */

function fail(error) {

    console.error(error);

    notify(

        error?.message || String(error),

        'error'

    );

}


/* ==========================================================
   06. GUARDED OPERATIONS
========================================================== */

async function guarded(fn) {

    if (busy) return;

    busy = true;


    /* 06.1. Preserve Control States */

    const controls = [

        ...app.querySelectorAll(
            'button,input,textarea,select'
        )

    ].map(node => [

        node,

        node.disabled

    ]);


    /* 06.2. Disable Controls */

    controls.forEach(([node]) => {

        node.disabled = true;

    });


    /* 06.3. Execute Operation */

    try {

        return await fn();

    } finally {

        busy = false;


        /* 06.4. Restore Control States */

        controls.forEach(([node, disabled]) => {

            node.disabled = disabled;

        });

    }

}


/* ==========================================================
   07. ADMINISTRATOR INITIALIZATION
========================================================== */

function initializeAdmin(

    result,

    message = 'Login berhasil.'

) {

    draft = result.content;

    revision = result.revision;

    baseline = JSON.stringify(draft);

    menu = 'Dashboard';

    tab = '';

    lastActivity = Date.now();


    /* Reset Authentication View */

    app.classList.remove('login-view');


    /* Display Success Notification */

    notify(message, 'success');


    /* Render Administrator Dashboard */

    render();

}


/* ==========================================================
   08. ADMINISTRATOR LOGIN
========================================================== */

function login() {

    app.classList.add('login-view');

    showLogin(

        app,

        async (email, password) => {

            const result = await auth.login(

                email,

                password

            );

            initializeAdmin(

                result,

                'Login berhasil.'

            );

        },

        notify

    );

}


/* ==========================================================
   09. PERSISTENT SESSION RECOVERY
========================================================== */

async function restoreAdminSession() {

    app.classList.remove('login-view');

    app.replaceChildren(

        el(

            'p',

            'Memeriksa sesi administrator...'

        )

    );

    notify(

        'Memulihkan sesi autentikasi...',

        'info'

    );

    try {


        /* 09.1. Retrieve Existing Session */

        const result = await auth.restoreSession();


        /* 09.2. No Active Session */

        if (!result) {

            notify(

                'Silakan login sebagai administrator.',

                'info'

            );

            login();

            return;

        }


        /* 09.3. Restore Administrator Dashboard */

        initializeAdmin(

            result,

            'Sesi berhasil dipulihkan.'

        );

    } catch (error) {

        console.error(

            'Session recovery failed:',

            error

        );

        draft = null;

        revision = null;

        baseline = '';

        notify(

            'Sesi tidak dapat dipulihkan. ' +

            (error.message || String(error)),

            'error'

        );

        login();

    }

}


/* ==========================================================
   10. SESSION LOCK & LOGOUT
========================================================== */

/* 10.1. Lock Administrator Session */

async function lock(message, type = 'info') {

    if (busy || !draft) return;

    await guarded(async () => {

        try {

            await auth.logout();

        } catch (error) {

            console.error(error);

            message =

                'Logout gagal. Sesi tersimpan mungkin masih aktif. ' +

                'Coba login dan keluar kembali.';

            type = 'error';

        } finally {

            draft = null;

            revision = null;

            baseline = '';

            storage.clear();

            notify(message, type);

            login();

        }

    });

}


/* 10.2. Administrator Logout */

async function logout() {

    if (busy) return;

    const message = changed()

        ? 'Keluar? Draft belum dipublikasikan akan hilang.'

        : 'Keluar dari Admin Dashboard?';

    if (!confirm(message)) return;

    await lock(

        'Anda telah keluar.',

        'success'

    );

}


/* ==========================================================
   11. CONTENT PUBLICATION
========================================================== */


async function publish() {

    /* 11.1. Busy State Validation */

    if (busy) return;


    /* 11.2. Authentication Validation */

    if (!auth.isAuthenticated()) {

        notify(
            'Sesi administrator tidak aktif.',
            'error'
        );

        return;

    }


    /* 11.3. Draft and Revision Validation */

    if (!changed()) {

        notify(
            'Tidak ada perubahan untuk dipublikasikan.',
            'info'
        );

        return;

    }

    if (
        typeof revision !== 'string' ||
        !/^[1-9][0-9]*$/.test(revision)
    ) {

        notify(
            'Revision tidak valid. Periksa sesi administrator.',
            'error'
        );

        return;

    }


    /* 11.4. Publication Confirmation */

    if (!confirm(
        'Publikasikan seluruh draft? ' +
        'Media yang diunggah akan menjadi publik.'
    )) return;


    /* 11.5. Execute Atomic Publication */

    try {

        await guarded(async () => {

            const snapshot = structuredClone(draft);

            P.content.validate(snapshot);

            notify(
                'Mengunggah media dan memublikasikan konten...',
                'info'
            );


            /* Upload Referenced Media */

            await storage.uploadReferenced(snapshot);


            /* Publish Content Through RPC */

            const result = await P.content.publish(
                snapshot,
                revision
            );


            /* Validate Publication Response */

            if (
                result?.success !== true ||
                typeof result.revision !== 'string' ||
                !/^[1-9][0-9]*$/.test(result.revision)
            ) {

                revision = null;

                throw new Error(
                    'Respons publikasi tidak valid. ' +
                    'Periksa status konten sebelum publikasi ulang.'
                );

            }


            /* Synchronize Application State */

            draft = snapshot;

            revision = result.revision;

            baseline = JSON.stringify(draft);


            /* Clear Pending Media */

            storage.clear();


            /* Publication Success */

            notify(
                'Publikasi berhasil. Muat ulang website publik.',
                'success'
            );

        });

    } catch (error) {


        /* 11.6. Revision Conflict Handling */

        if (error?.code === '40001') {

            console.warn('Publication conflict:', error);

            notify(
                'Konten telah berubah pada sesi lain. ' +
                'Draft Anda tetap tersimpan dalam sesi ini. ' +
                'Salin perubahan sebelum memuat ulang data.',
                'warning'
            );

        } else {

            fail(error);

        }

    }


    /* 11.7. Refresh Administrator Interface */

    render();

}



/* ==========================================================
   12. REUSABLE ICON BUTTON
========================================================== */

function createIconButton({

    label,

    icon,

    onClick,

    className = ''

}) {

    const control = button(

        label,

        onClick

    );

    if (className) {

        control.className = className;

    }


    /* Replace Text with Icon and Label */

    control.replaceChildren(

        createIcon(icon),

        el('span', label)

    );

    return control;

}


/* ==========================================================
   13. ADMIN BRAND COMPONENT
========================================================== */

function createAdminBrand() {


    /* 13.1. Brand Container */

    const brand = el('div', null, {

        className: 'admin-brand'

    });


    /* 13.2. Brand Icon */

    const brandIcon = el('span', null, {

        className: 'admin-brand-icon'

    });

    brandIcon.append(

        createIcon('cube', {

            size: 34,

            strokeWidth: 1.8

        })

    );


    /* 13.3. Brand Name */

    const brandName = el(

        'strong',

        'Personal Admin'

    );


    /* 13.4. Assemble Brand */

    brand.append(

        brandIcon,

        brandName

    );

    return brand;

}


/* ==========================================================
   14. ADMIN HEADER COMPONENT
========================================================== */

function createAdminHeader() {


    /* 14.1. Header Container */

    const header = el('header', null, {

        className: 'top'

    });


    /* 14.2. Header Action Container */

    const actions = el('div', null, {

        className: 'admin-header-actions'

    });


    /* 14.3. Publish Button */

    const publishButton = createIconButton({

        label: 'Publikasikan',

        icon: 'upload',

        onClick: publish,

        className: 'admin-publish-button'

    });


    /* 14.4. Logout Button */

    const logoutButton = createIconButton({

        label: 'Keluar',

        icon: 'logout',

        onClick: logout,

        className: 'admin-logout-button'

    });


    /* 14.5. Assemble Header Actions */

    actions.append(

        publishButton,

        logoutButton

    );


    /* 14.6. Assemble Header */

    header.append(

        createAdminBrand(),

        actions

    );

    return header;

}


/* ==========================================================
   15. ADMIN SIDEBAR COMPONENT
========================================================== */

function createAdminSidebar() {


    /* 15.1. Navigation Container */

    const sidebar = el('nav', null, {

        className: 'admin-sidebar'

    });

    sidebar.setAttribute(

        'aria-label',

        'Navigasi administrator'

    );


    /* 15.2. Generate Navigation Items */

    for (const item of Object.keys(menus)) {

        const config = MENU_CONFIG[item];

        const isActive = item === menu;


        /* 15.3. Navigation Button */

        const navButton = createIconButton({

            label: item,

            icon: config?.icon || 'document',

            className: isActive ? 'active' : '',

            onClick: () => {

                if (busy) return;

                menu = item;

                tab = menus[item][0] || '';

                render();

            }

        });


        /* 15.4. Accessibility State */

        if (isActive) {

            navButton.setAttribute(

                'aria-current',

                'page'

            );

        }


        /* 15.5. Mount Navigation Item */

        sidebar.append(navButton);

    }

    return sidebar;

}


/* ==========================================================
   16. ADMIN TAB COMPONENT
========================================================== */

function createAdminTabs() {


    /* 16.1. Tab Container */

    const tabs = el('div', null, {

        className: 'row tabs'

    });

    tabs.setAttribute('role', 'group');

    tabs.setAttribute(

        'aria-label',

        `Submenu ${menu}`

    );


    /* 16.2. Generate Tab Buttons */

    for (const item of menus[menu]) {

        const isActive = item === tab;

        const tabButton = button(item, () => {

            if (busy) return;

            tab = item;

            render();

        });

        tabButton.className =

            isActive ? 'active' : '';


        /* 16.3. Accessibility State */

        tabButton.setAttribute(

            'aria-pressed',

            String(isActive)

        );

        tabs.append(tabButton);

    }

    return tabs;

}


/* ==========================================================
   17. CONTENT MANAGEMENT RENDERER
========================================================== */

function renderContentManagement(body) {


    /* 17.1. Mount Tabs */

    body.append(

        createAdminTabs()

    );


    /* 17.2. Render Content Forms */

    renderGroups(

        body,

        groups[tab],

        draft,

        render,


        /* Media Staging Handler */

        file => {

            if (

                busy ||

                !auth.isAuthenticated()

            ) {

                throw new Error(

                    'Sesi tidak aktif.'

                );

            }

            return storage.stage(file);

        },


        /* Notification Handler */

        notify

    );

}


/* ==========================================================
   18. ADMIN PAGE CONTENT RENDERER
========================================================== */

function createAdminContent() {


    /* 18.1. Page Container */

    const config = MENU_CONFIG[menu];

    const body = el('article', null, {

        className: [

            'admin-content',

            config?.scope || ''

        ].filter(Boolean).join(' ')

    });


    /* 18.2. Dashboard Component */

    if (menu === 'Dashboard') {

        renderDashboard(

            body,

            draft,

            changed()

        );

        return body;

    }


    /* 18.3. Shared Page Heading */

    body.append(

        el('h1', menu)

    );


    /* 18.4. Security Component */

    if (menu === 'Keamanan') {

        renderSecurity(

            body,

            (oldPassword, newPassword) => guarded(

                () => auth.changePassword(

                    oldPassword,

                    newPassword

                )

            ),

            notify

        );

        return body;

    }


    /* 18.5. Content Management Component */

    renderContentManagement(body);

    return body;

}


/* ==========================================================
   19. MAIN ADMIN APPLICATION RENDERER
========================================================== */

function render() {

    if (!draft || busy) return;


    /* 19.1. Reset Login Scope */

    app.classList.remove('login-view');


    /* 19.2. Create Layout Container */

    const shell = el('div', null, {

        className: 'shell'

    });


    /* 19.3. Create Reusable Layout Components */

    const header = createAdminHeader();

    const sidebar = createAdminSidebar();

    const content = createAdminContent();


    /* 19.4. Assemble Application Shell */

    shell.append(

        sidebar,

        content

    );


    /* 19.5. Mount Application */

    app.replaceChildren(

        header,

        shell

    );

}


/* ==========================================================
   20. IDLE SESSION MANAGEMENT
========================================================== */

function isIdleTimeoutEnabled() {

    return (

        security.enableIdleTimeout === true &&

        Number.isFinite(security.sessionTimeout) &&

        security.sessionTimeout > 0

    );

}


function checkSession() {

    if (!isIdleTimeoutEnabled()) return;

    if (!draft || busy) return;

    const idleDuration =

        Date.now() - lastActivity;

    if (idleDuration >= security.sessionTimeout) {

        void lock(

            'Sesi terkunci. ' +

            'Draft yang belum dipublikasikan dihapus.',

            'warning'

        );

    }

}


/* ==========================================================
   21. USER ACTIVITY MONITORING
========================================================== */

function trackActivity(event) {

    if (!draft || !event.isTrusted) return;

    if (

        Date.now() - lastActivity >=

        security.sessionTimeout

    ) {

        checkSession();

        return;

    }

    lastActivity = Date.now();

}


function initializeIdleMonitoring() {

    if (!isIdleTimeoutEnabled()) return;


    /* 21.1. User Activity Events */

    const events = [

        'pointerdown',

        'keydown',

        'input'

    ];

    for (const event of events) {

        document.addEventListener(

            event,

            trackActivity,

            true

        );

    }


    /* 21.2. Periodic Session Validation */

    setInterval(checkSession, 1000);


    /* 21.3. Browser Focus Validation */

    window.addEventListener(

        'focus',

        checkSession

    );

    document.addEventListener(

        'visibilitychange',

        checkSession

    );

}


/* ==========================================================
   22. UNSAVED DRAFT PROTECTION
========================================================== */

window.addEventListener('beforeunload', event => {

    if (changed() || busy) {

        event.preventDefault();

        event.returnValue = '';

    }

});


/* ==========================================================
   23. APPLICATION BOOTSTRAP
========================================================== */

async function initializeApplication() {

    initializeIdleMonitoring();

    await restoreAdminSession();

}


void initializeApplication();


/* ==========================================================
   END OF ADMIN MAIN.JS
========================================================== */
