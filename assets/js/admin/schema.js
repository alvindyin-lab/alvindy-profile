
/* ==========================================================
   SCHEMA.JS
   Personal Portfolio — Admin Configuration

   Architecture : Schema-Driven UI
   Purpose      : Menu, Section & Field Configuration
========================================================== */


/* ==========================================================
   01. REUSABLE FIELD CONFIGURATION
========================================================== */

/* 01.1. Field Factory */

const f = (key, label, type = 'text', options) => ({
    key,
    label,
    type,
    options
});


/* 01.2. Reusable Media Field */

const media = f('images', 'Gambar', 'list-media');


/* ==========================================================
   02. CONTENT GROUP CONFIGURATION
========================================================== */

export const groups = {

    /* ======================================================
       02.1. CURRICULUM VITAE — DATA PRIBADI
    ====================================================== */

    'Data Pribadi': [

        /* A. Foto Profil */

        {
            path: 'identity',

            fields: [
                f('photo', 'Foto profil', 'media')
            ]
        },


        /* B. Tentang Saya */

        {
            path: '',

            fields: [
                f('profile', 'Tentang saya', 'textarea')
            ]
        },


        /* C. Identitas Pribadi */

        {
            path: 'identity',

            fields: [
                f('name', 'Nama lengkap'),
                f('role', 'Professional headline'),
                f('location', 'Domisili'),
                f('email', 'Email publik', 'email'),
                f('phone', 'Telepon'),
                f('linkedin', 'LinkedIn', 'url'),
                f('languages', 'Bahasa'),
                f('cv', 'CV PDF', 'media')
            ]
        },


        /* D. Konten Website */

        {
            path: 'website',

            fields: [
                f('heroIntro', 'Perkenalan beranda', 'textarea'),
                f('contactIntro', 'Deskripsi kontak', 'textarea')
            ]
        }

    ],


    /* ======================================================
       02.2. CURRICULUM VITAE — DATA AKADEMIK
    ====================================================== */

    'Data Akademik': [

        /* A. Informasi Pendidikan */

        {
            path: 'educationInfo',

            fields: [
                f('institution', 'Institusi'),
                f('degree', 'Jenjang dan program studi'),
                f('concentration', 'Konsentrasi'),
                f('period', 'Periode'),
                f('alternatePeriod', 'Periode alternatif (cadangan)'),
                f('gpa', 'IPK')
            ]
        },


        /* B. Mata Kuliah Relevan */

        {
            path: '',

            fields: [
                f('education', 'Mata kuliah relevan (pisahkan koma)', 'textarea')
            ]
        }

    ],


    /* ======================================================
       02.3. CURRICULUM VITAE — KEAHLIAN
    ====================================================== */

    'Keahlian': [

        /* A. Kategori Keahlian */

        {
            path: 'skills',

            repeat: true,

            fields: [
                f('title', 'Kategori'),
                f('items', 'Keahlian (satu per baris)', 'lines')
            ]
        }

    ],


    /* ======================================================
       02.4. CURRICULUM VITAE — PENGALAMAN
    ====================================================== */

    'Pengalaman': [

        /* A. Daftar Pengalaman */

        {
            path: 'experience',

            repeat: true,

            fields: [

                f('name', 'Perusahaan / organisasi'),
                f('org', 'Institusi induk'),
                f('role', 'Jabatan'),
                f('date', 'Periode'),
                f('abbr', 'Singkatan'),

                f('kind', 'Kategori', 'select', [
                    ['work', 'Profesional'],
                    ['org', 'Organisasi']
                ]),

                f('impact', 'Pencapaian (cadangan)'),
                f('details', 'Deskripsi (satu paragraf per baris)', 'lines')

            ]
        }

    ],


    /* ======================================================
       02.5. CURRICULUM VITAE — PRESTASI & SERTIFIKASI
    ====================================================== */

    'Prestasi & Sertifikasi': [

        /* A. Daftar Prestasi */

        {
            path: 'awards',

            repeat: true,

            fields: [
                f('title', 'Judul prestasi'),
                f('year', 'Tahun'),
                media
            ]
        },


        /* B. Informasi Sertifikasi */

        {
            path: 'certification',

            fields: [
                f('title', 'Judul sertifikasi'),
                f('institution', 'Penerbit'),
                f('period', 'Masa berlaku'),
                media,
                f('documents', 'Dokumen PDF', 'documents')
            ]
        },


        /* C. Kompetensi Sertifikasi */

        {
            path: '',

            fields: [
                f('cert', 'Kompetensi (pisahkan koma)', 'textarea')
            ]
        }

    ],


    /* ======================================================
       02.6. PORTOFOLIO — DAFTAR PROYEK
    ====================================================== */

    'Daftar Proyek': [

        /* A. Informasi Proyek */

        {
            path: 'projects',

            repeat: true,

            fields: [

                f('title', 'Judul'),
                f('cat', 'Kategori'),
                f('sub', 'Subjudul'),
                f('desc', 'Deskripsi', 'textarea'),
                f('result', 'Hasil'),
                f('idx', 'Pengalaman terkait', 'experience'),

                f(
                    'style',
                    'Ilustrasi',
                    'select',
                    [
                        'crm',
                        'growth',
                        'creative',
                        'web',
                        'journal',
                        'event',
                        'stage'
                    ].map(x => [x, x])
                )

            ]
        }

    ],


    /* ======================================================
       02.7. PENGATURAN WEBSITE — TAMPILAN
    ====================================================== */

    'Tampilan': [

        /* A. Website Configuration */

        {
            path: 'website',

            fields: [

                f('showProjects', 'Tampilkan portofolio', 'checkbox'),
                f('showStats', 'Tampilkan statistik', 'checkbox'),
                f('showAffiliations', 'Tampilkan afiliasi', 'checkbox'),

                f('affiliations', 'Afiliasi', 'lines'),

                f('title', 'Judul website'),
                f('description', 'Meta description', 'textarea')

            ]
        }

    ],


    /* ======================================================
       02.8. PENGATURAN WEBSITE — STATISTIK
    ====================================================== */

    'Statistik': [

        /* A. Daftar Statistik */

        {
            path: 'stats',

            repeat: true,

            tuple: true,

            fields: [
                f(0, 'Nilai'),
                f(1, 'Label')
            ]
        }

    ]

};


/* ==========================================================
   03. ADMIN MENU CONFIGURATION
========================================================== */

export const menus = {

    /* 03.1. Dashboard */

    'Dashboard': [],


    /* 03.2. Curriculum Vitae */

    'Curriculum Vitae': [

        'Data Pribadi',
        'Data Akademik',
        'Keahlian',
        'Pengalaman',
        'Prestasi & Sertifikasi'

    ],


    /* 03.3. Portofolio */

    'Portofolio': [

        'Daftar Proyek'

    ],


    /* 03.4. Pengaturan Website */

    'Pengaturan Website': [

        'Tampilan',
        'Statistik'

    ],


    /* 03.5. Keamanan */

    'Keamanan': []

};


/* ==========================================================
   END OF SCHEMA.JS
========================================================== */
