
/* ==================================================
   BACKEND CONFIGURATION
   Personal Portfolio — Supabase

   Architecture : Hybrid Modular Architecture
   Session      : Persistent Authentication
================================================== */


/* ==================================================
   01. GLOBAL NAMESPACE
================================================== */

window.Portfolio = window.Portfolio || {};


/* ==================================================
   02. BACKEND CONFIGURATION
================================================== */

window.Portfolio.backend = Object.freeze({

    /* 02.1. Backend Provider */

    provider: 'supabase',


    /* 02.2. Supabase Connection */

    supabase: Object.freeze({

        url: 'https://dkacokgwpsfroolwvcjv.supabase.co',

        publishableKey: 'sb_publishable_TS6Jv8pWU6I7OE4wBkJNEA_hvy0_xIK'

    }),


    /* 02.3. Database Configuration */

    database: Object.freeze({

        schema: 'public',

        table: 'portfolio_content'

    }),


    /* 02.4. Storage Configuration */

    storage: Object.freeze({

        bucket: 'portfolio-media',

        maxFileSize: 10 * 1024 * 1024,

        allowedMimeTypes: Object.freeze({

            'image/jpeg': 'jpg',

            'image/png': 'png',

            'image/webp': 'webp',

            'application/pdf': 'pdf'

        })

    }),


    /* 02.5. Security Configuration */

    security: Object.freeze({

        // Authorized Administrator

        adminUid: '2229b40a-1efd-4144-bbc2-e319062eefa5',


        // Password Requirements

        minPasswordLength: 8,


        // Persistent Authentication

        persistSession: true,

        autoRefreshToken: true,


        // Idle Session Management

        enableIdleTimeout: false,

        sessionTimeout: 15 * 60 * 1000

    })

});


/* ==================================================
   END OF BACKEND CONFIGURATION
================================================== */
