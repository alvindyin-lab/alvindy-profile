
/* ==========================================================
   AUTH.JS
   Personal Portfolio — Authentication Service

   Architecture  : ES Module
   Provider      : Supabase Authentication
   Session       : Persistent Authentication
   Authorization : Database RPC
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

function validateAccount(account) {

    if (!account?.id) {

        throw new Error(
            "Akun pengguna tidak valid."
        );

    }

    return account;

}


async function authorizeAdministrator(account) {

    validateAccount(account);

    // Server-side administrator authorization
    return await P.content.load();

}


/* ==========================================================
   04. INITIALIZE ADMINISTRATOR SESSION
========================================================== */

async function initializeSession(account) {

    const result = await authorizeAdministrator(account);

    // Set local state only after authorization succeeds
    user = account;

    return result;

}


async function rejectSession(auth) {

    user = null;

    const { error } = await auth.signOut({

        scope: "local"

    });

    if (error) {

        console.warn(
            "Gagal membersihkan sesi:",
            error.message
        );

    }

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


    /* 05.2. Authorize Administrator */

    try {

        return await initializeSession(data.user);

    } catch (error) {

        await rejectSession(auth);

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


    /* 06.3. Authorize and Restore Session */

    try {

        return await initializeSession(userData.user);

    } catch (error) {

        if (error.code === "42501") {

            await rejectSession(auth);

        }

        throw error;

    }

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
        typeof newPassword !== "string" ||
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

    const currentUserId = user.id;

    const { data, error } =
        await auth.signInWithPassword({

            email: user.email,
            password: oldPassword

        });

    if (error) throw error;


    /* 08.4. Revalidate Administrator Authorization */

    try {

        const account = validateAccount(data.user);

        if (account.id !== currentUserId) {

            throw new Error(
                "Identitas sesi tidak sesuai."
            );

        }

        await authorizeAdministrator(account);

    } catch (error) {

        await rejectSession(auth);

        throw error;

    }


    /* 08.5. Update Password */

    const result = await auth.updateUser({

        password: newPassword

    });

    if (result.error) throw result.error;


    /* 08.6. Update Administrator State */

    user = validateAccount(result.data.user);

}


/* ==========================================================
   END OF AUTH.JS
========================================================== */
