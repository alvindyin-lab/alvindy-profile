
/* ==========================================================
   LOGIN.JS
   Personal Portfolio — Admin Authentication Component

   Architecture : Modular ES Module
   Scope        : Login View
   Stylesheet   : login.css
   Dependencies : forms.js, icons.js
========================================================== */


/* ==========================================================
   01. MODULE IMPORTS
========================================================== */

import { el } from '../forms.js';

import { createIcon } from './icons.js';


/* ==========================================================
   02. LOGIN CONFIGURATION
========================================================== */

const LOGIN_CONFIG = Object.freeze({

    title: 'Personal Admin',

    description:
        'Masuk dengan akun administrator Supabase.',

    emailLabel: 'Email',

    emailPlaceholder: 'Masukkan alamat email',

    passwordLabel: 'Password',

    passwordPlaceholder: 'Masukkan password',

    submitLabel: 'Masuk',

    loadingLabel: 'Memproses login...',

    backLabel: 'Kembali ke website',

    websiteUrl: '../',

    securityNote: 'Autentikasi Administrator'

});


/* ==========================================================
   03. LOGIN BRAND COMPONENT
========================================================== */

function createLoginBrand() {

    /* 03.1. Brand Container */

    const brand = el('div', null, {

        className: 'login-brand'

    });


    /* 03.2. Brand Icon */

    const brandIcon = el('span', null, {

        className: 'login-brand-icon'

    });

    brandIcon.append(

        createIcon('cube', {

            size: 40,

            strokeWidth: 1.8

        })

    );


    /* 03.3. Brand Content */

    const content = el('div');

    content.append(

        el('h1', LOGIN_CONFIG.title),

        el('p', LOGIN_CONFIG.description)

    );


    /* 03.4. Assemble Brand */

    brand.append(

        brandIcon,

        content

    );

    return brand;

}


/* ==========================================================
   04. REUSABLE INPUT ICON
========================================================== */

function createInputIcon(iconName) {

    const icon = el('span', null, {

        className: 'login-input-icon'

    });

    icon.append(

        createIcon(iconName, {

            size: 20

        })

    );

    return icon;

}


/* ==========================================================
   05. REUSABLE INPUT FIELD
========================================================== */

function createLoginField({

    id,

    name,

    type,

    label,

    placeholder,

    autocomplete,

    icon,

    passwordField = false

}) {


    /* 05.1. Field Container */

    const field = el('label');

    field.setAttribute('for', id);


    /* 05.2. Field Label */

    const fieldLabel = el('span', label);


    /* 05.3. Input Wrapper */

    const wrapper = el('span', null, {

        className: [

            'login-input-wrapper',

            passwordField

                ? 'login-input-wrapper--password'

                : ''

        ].filter(Boolean).join(' ')

    });


    /* 05.4. Input Element */

    const input = el('input', null, {

        id,

        name,

        type,

        placeholder,

        autocomplete,

        required: true

    });

    input.setAttribute('spellcheck', 'false');

    input.setAttribute('autocapitalize', 'none');


    /* 05.5. Assemble Input Wrapper */

    wrapper.append(

        createInputIcon(icon),

        input

    );


    /* 05.6. Assemble Field */

    field.append(

        fieldLabel,

        wrapper

    );

    return {

        field,

        wrapper,

        input

    };

}


/* ==========================================================
   06. EMAIL FIELD COMPONENT
========================================================== */

function createEmailField() {

    return createLoginField({

        id: 'admin-email',

        name: 'email',

        type: 'email',

        label: LOGIN_CONFIG.emailLabel,

        placeholder: LOGIN_CONFIG.emailPlaceholder,

        autocomplete: 'username',

        icon: 'mail'

    });

}


/* ==========================================================
   07. PASSWORD VISIBILITY COMPONENT
========================================================== */

function createPasswordToggle(input) {


    /* 07.1. Toggle Button */

    const toggle = el('button', null, {

        type: 'button',

        className: 'login-password-toggle'

    });

    toggle.setAttribute(

        'aria-controls',

        input.id

    );


    /* 07.2. Update Toggle Appearance */

    function updateToggle() {

        const visible = input.type === 'text';

        const label = visible

            ? 'Sembunyikan password'

            : 'Tampilkan password';

        toggle.setAttribute('aria-label', label);

        toggle.setAttribute('title', label);

        toggle.replaceChildren(

            createIcon(

                visible ? 'eyeOff' : 'eye',

                { size: 20 }

            )

        );

    }


    /* 07.3. Toggle Password Visibility */

    toggle.addEventListener('click', () => {

        input.type = input.type === 'password'

            ? 'text'

            : 'password';

        updateToggle();

    });


    /* 07.4. Reset Password Visibility */

    function reset() {

        input.type = 'password';

        updateToggle();

    }


    /* 07.5. Initialize Toggle */

    updateToggle();

    return {

        toggle,

        reset

    };

}


/* ==========================================================
   08. PASSWORD FIELD COMPONENT
========================================================== */

function createPasswordField() {


    /* 08.1. Create Password Input */

    const password = createLoginField({

        id: 'admin-password',

        name: 'password',

        type: 'password',

        label: LOGIN_CONFIG.passwordLabel,

        placeholder: LOGIN_CONFIG.passwordPlaceholder,

        autocomplete: 'current-password',

        icon: 'lock',

        passwordField: true

    });


    /* 08.2. Create Visibility Toggle */

    const visibility = createPasswordToggle(

        password.input

    );


    /* 08.3. Mount Visibility Toggle */

    password.wrapper.append(

        visibility.toggle

    );

    return {

        ...password,

        toggle: visibility.toggle,

        resetVisibility: visibility.reset

    };

}


/* ==========================================================
   09. LOGIN SUBMIT BUTTON
========================================================== */

function createSubmitButton() {


    /* 09.1. Submit Element */

    const submit = el('button', null, {

        type: 'submit',

        className: 'login-submit'

    });


    /* 09.2. Default Button State */

    function setDefault() {

        submit.replaceChildren(

            createIcon('login'),

            el('span', LOGIN_CONFIG.submitLabel)

        );

    }


    /* 09.3. Loading Button State */

    function setLoading() {

        const spinner = el('span', null, {

            className: 'login-spinner'

        });

        spinner.setAttribute(

            'aria-hidden',

            'true'

        );

        submit.replaceChildren(

            spinner,

            el('span', LOGIN_CONFIG.loadingLabel)

        );

    }


    /* 09.4. Initialize Button */

    setDefault();

    return {

        submit,

        setDefault,

        setLoading

    };

}


/* ==========================================================
   10. RETURN TO WEBSITE COMPONENT
========================================================== */

function createBackLink() {

    const link = el('a', null, {

        className: 'login-back-link',

        href: LOGIN_CONFIG.websiteUrl

    });

    link.append(

        createIcon('arrowLeft', {

            size: 18

        }),

        el('span', LOGIN_CONFIG.backLabel)

    );

    return link;

}


/* ==========================================================
   11. SECURITY INFORMATION COMPONENT
========================================================== */

function createSecurityNote() {

    const note = el('div', null, {

        className: 'login-security-note'

    });

    note.append(

        createIcon('shield', {

            size: 16

        }),

        el('span', LOGIN_CONFIG.securityNote)

    );

    return note;

}


/* ==========================================================
   12. LOGIN FORM COMPONENT
========================================================== */

function createLoginForm() {


    /* 12.1. Form Container */

    const form = el('form', null, {

        className: 'login panel'

    });


    /* 12.2. Form Fields Container */

    const fields = el('div', null, {

        className: 'login-fields'

    });


    /* 12.3. Authentication Components */

    const email = createEmailField();

    const password = createPasswordField();

    const submit = createSubmitButton();


    /* 12.4. Assemble Fields */

    fields.append(

        email.field,

        password.field

    );


    /* 12.5. Assemble Login Form */

    form.append(

        createLoginBrand(),

        fields,

        submit.submit,

        el('hr', null, {

            className: 'login-divider'

        }),

        createBackLink(),

        createSecurityNote()

    );

    return {

        form,

        email,

        password,

        submit

    };

}


/* ==========================================================
   13. FORM LOADING STATE
========================================================== */

function setFormLoading(components, loading) {

    const {

        form,

        email,

        password,

        submit

    } = components;


    /* 13.1. Control Availability */

    email.input.disabled = loading;

    password.input.disabled = loading;

    password.toggle.disabled = loading;

    submit.submit.disabled = loading;


    /* 13.2. Accessibility State */

    form.setAttribute(

        'aria-busy',

        String(loading)

    );


    /* 13.3. Submit Button Appearance */

    if (loading) {

        submit.setLoading();

    } else {

        submit.setDefault();

    }

}


/* ==========================================================
   14. AUTHENTICATION EVENT HANDLER
========================================================== */

function bindLoginEvents(components, login, notify) {

    const {

        form,

        email,

        password

    } = components;

    let submitting = false;


    /* 14.1. Form Submission */

    form.addEventListener('submit', async event => {

        event.preventDefault();

        if (submitting) return;


        /* 14.2. Retrieve Credentials */

        const emailValue = email.input.value.trim();

        const passwordValue = password.input.value;


        /* 14.3. Validate Credentials */

        if (!emailValue || !passwordValue) {

            notify(

                'Email dan password wajib diisi.',

                'warning'

            );

            return;

        }


        /* 14.4. Activate Loading State */

        submitting = true;

        password.resetVisibility();

        setFormLoading(components, true);


        /* 14.5. Authentication Notification */

        notify(

            'Memverifikasi akun administrator...',

            'info'

        );


        /* 14.6. Execute Authentication */

        try {

            await login(

                emailValue,

                passwordValue

            );

        } catch (error) {

            notify(

                error?.message || String(error),

                'error'

            );

        } finally {


            /* 14.7. Clear Password */

            password.input.value = '';

            password.resetVisibility();


            /* 14.8. Restore Form State */

            submitting = false;

            setFormLoading(components, false);


            /* 14.9. Restore Focus on Failed Login */

            if (form.isConnected) {

                password.input.focus();

            }

        }

    });

}


/* ==========================================================
   15. MAIN LOGIN RENDERER
========================================================== */

export function showLogin(app, login, notify) {


    /* 15.1. Create Authentication Components */

    const components = createLoginForm();


    /* 15.2. Bind Authentication Events */

    bindLoginEvents(

        components,

        login,

        notify

    );


    /* 15.3. Apply Login Scope */

    app.classList.add('login-view');


    /* 15.4. Mount Login Form */

    app.replaceChildren(

        components.form

    );

}


/* ==========================================================
   END OF LOGIN.JS
========================================================== */
