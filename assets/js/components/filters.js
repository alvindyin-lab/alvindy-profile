
/* ==================================================
   FILTERS.JS
   Alvin Dwi Yunianto — Personal Portfolio

   Reusable Filter Components
   Experience & Portfolio Filtering
   ================================================== */

(() => {

    /* ==================================================
       01. INITIALIZATION & DEPENDENCIES
       ================================================== */

    const P = window.Portfolio;


    /* ==================================================
       02. REUSABLE FILTER COMPONENT
       ================================================== */

    function createFilter(node, items, onChange) {

        // Hentikan proses jika container tidak tersedia.

        if (!node) {
            return;
        }


        // Shortcut untuk escape karakter HTML.

        const e = P.components.escapeHtml;


        /* ==================================================
           03. FILTER BUTTON RENDERING
           ================================================== */

        // Membuat tombol filter berdasarkan data kategori.

        node.innerHTML = items
            .map(([value, label], i) => `
                <button
                    type="button"
                    class="tab"
                    data-value="${e(value)}"
                    aria-pressed="${i === 0}"
                >
                    ${e(label)}
                </button>
            `)
            .join('');


        /* ==================================================
           04. FILTER BUTTON INTERACTION
           ================================================== */

        // Menangani interaksi ketika tombol filter diklik.

        node.addEventListener('click', event => {

            // Identifikasi tombol filter yang dipilih.

            const button = event.target.closest(
                'button[data-value]'
            );


            // Hentikan proses jika bukan tombol filter.

            if (!button) {
                return;
            }


            /* ==================================================
               05. ACTIVE FILTER STATE
               ================================================== */

            // Perbarui status aktif seluruh tombol filter.

            node
                .querySelectorAll('button')
                .forEach(item => {

                    item.setAttribute(
                        'aria-pressed',
                        String(item === button)
                    );

                });


            /* ==================================================
               06. FILTER CALLBACK
               ================================================== */

            // Jalankan fungsi berdasarkan kategori yang dipilih.

            onChange(button.dataset.value);

        });

    }


    /* ==================================================
       07. EXPORT GLOBAL COMPONENT
       ================================================== */

    // Menyediakan fungsi filter agar dapat dipanggil main.js.

    P.createFilter = createFilter;

})();
