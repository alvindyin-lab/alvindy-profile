
/* ==========================================================
   SUPABASE.JS
   Personal Portfolio — Shared Supabase Client

   Architecture : Hybrid Modular Architecture
   Provider     : Supabase
   Session      : Persistent Authentication
   Configuration: Centralized Backend Configuration
========================================================== */

(() => {

    "use strict";


    /* ======================================================
       01. INITIALIZATION
    ====================================================== */

    const P = window.Portfolio;

    let client;


    /* ======================================================
       02. SHARED SUPABASE CLIENT
    ====================================================== */

    function getClient() {

        // Reuse existing client instance
        if (client) return client;


        /* 02.1. Backend Configuration */

        const {
            url,
            publishableKey
        } = P.backend.supabase;

        const security = P.backend.security;


        /* 02.2. Configuration Validation */

        if (
            !/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(url) ||
            !publishableKey.startsWith("sb_publishable_")
        ) {
            throw new Error(
                "Isi Project URL dan Publishable Key di backend.js."
            );
        }


        /* 02.3. SDK Validation */

        if (!window.supabase?.createClient) {
            throw new Error(
                "Supabase SDK gagal dimuat. Periksa koneksi internet."
            );
        }


        /* 02.4. Client Initialization */

        client = window.supabase.createClient(
            url,
            publishableKey,
            {

                /* Authentication Configuration */

                auth: {

                    // Persistent session configuration
                    persistSession:
                        security.persistSession === true,

                    // Automatic token refresh configuration
                    autoRefreshToken:
                        security.autoRefreshToken !== false,

                    // Disable session detection from URL
                    detectSessionInUrl: false

                },


                /* Database Configuration */

                db: {

                    schema: P.backend.database.schema

                }

            }
        );

        return client;

    }


    /* ======================================================
       03. SHARED DATABASE ACCESS
    ====================================================== */

    function getTable() {

        return getClient().from(
            P.backend.database.table
        );

    }


    /* ======================================================
       04. SHARED AUTHENTICATION ACCESS
    ====================================================== */

    function getAuth() {

        return getClient().auth;

    }


    /* ======================================================
       05. SHARED STORAGE ACCESS
    ====================================================== */

    function getStorage() {

        return getClient().storage.from(
            P.backend.storage.bucket
        );

    }


    /* ======================================================
       06. PUBLIC MODULE EXPORT
    ====================================================== */

    P.supabase = Object.freeze({

        getClient,
        getTable,
        getAuth,
        getStorage

    });

})();


/* ==========================================================
   END OF SUPABASE.JS
========================================================== */
