
/* ==========================================================
   AUTH.JS
   Personal Portfolio — Authentication Service

   Architecture : ES Module
   Provider     : Supabase Authentication
   Session      : Persistent Authentication
========================================================== */


/* ==========================================================
   01. INITIALIZATION
========================================================== */

const P = window.Portfolio;

let user = null;


/* ==========================================================
   02. AUTHENTICATION STATE
========================================================== */

export function isAuthenticated() {

    return Boolean(user);

}


export function getUser() {

    return user;

}


/* ==========================================================
   03. ADMINISTRATOR VALIDATION
========================================================== */

function validateAdministrator(account) {

    if (
        !account ||
        account.id !== P.backend.security.adminUid
    ) {
        throw new Error(
            "Akun bukan administrator. Periksa UID konfigurasi."
        );
    }

    return account;

}


/* ==========================================================
   04. INITIALIZE ADMINISTRATOR SESSION
========================================================== */

async function initializeSession(account) {

    // Validate administrator identity
    const administrator = validateAdministrator(account);

    // Load portfolio content from Supabase
    const result = await P.content.load();

    // Set authenticated administrator
    user = administrator;

    return result;

}


/* ==========================================================
   05. ADMINISTRATOR LOGIN
========================================================== */

export async function login(email, password) {

    const auth = P.supabase.getAuth();

    user = null;


    /* 05.1. Authenticate Account */

    const { data, error } = await auth.signInWithPassword({

        email: email.trim(),
        password

    });

    if (error) throw error;


    /* 05.2. Initialize Administrator */

    try {

        return await initializeSession(data.user);

    } catch (error) {

        user = null;

        await auth.signOut({
            scope: "local"
        });

        throw error;

    }

}


/* ==========================================================
   06. RESTORE PERSISTENT SESSION
========================================================== */

export async function restoreSession() {

    const auth = P.supabase.getAuth();

    user = null;


    /* 06.1. Retrieve Stored Session */

    const {
        data: sessionData,
        error: sessionError
    } = await auth.getSession();

    if (sessionError) throw sessionError;

    if (!sessionData.session) {

        return null;

    }


    /* 06.2. Verify User With Supabase */

    const {
        data: userData,
        error: userError
    } = await auth.getUser();

    if (userError) {

        throw userError;

    }

    if (!userData.user) {

        return null;

    }


    /* 06.3. Validate Administrator UID */

    try {

        validateAdministrator(userData.user);

    } catch (error) {

        await auth.signOut({
            scope: "local"
        });

        throw error;

    }


    /* 06.4. Restore Administrator Session */

    return await initializeSession(userData.user);

}


/* ==========================================================
   07. ADMINISTRATOR LOGOUT
========================================================== */

export async function logout() {

    const auth = P.supabase.getAuth();

    user = null;


    /* 07.1. Remove Current Browser Session */

    const { error } = await auth.signOut({

        scope: "local"

    });

    if (error) throw error;

}


/* ==========================================================
   08. CHANGE ADMINISTRATOR PASSWORD
========================================================== */

export async function changePassword(
    oldPassword,
    newPassword
) {

    /* 08.1. Validate Authentication */

    if (!user) {

        throw new Error("Silakan login.");

    }


    /* 08.2. Validate New Password */

    const minLength =
        P.backend.security.minPasswordLength;

    if (
        newPassword.length < minLength ||
        newPassword === oldPassword
    ) {

        throw new Error(
            `Password baru minimal ${minLength} karakter ` +
            "dan harus berbeda."
        );

    }


    /* 08.3. Verify Current Password */

    const auth = P.supabase.getAuth();

    const { data, error } =
        await auth.signInWithPassword({

            email: user.email,
            password: oldPassword

        });

    if (error) throw error;

    validateAdministrator(data.user);


    /* 08.4. Update Password */

    const result = await auth.updateUser({

        password: newPassword

    });

    if (result.error) throw result.error;


    /* 08.5. Update Administrator State */

    user = validateAdministrator(result.data.user);

}


/* ==========================================================
   END OF AUTH.JS
========================================================== */
