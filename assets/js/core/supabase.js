/* 01. Shared client — initialized once per page */
(() => {
    const P = window.Portfolio;
    let client;
    function getClient() {
        if (client) return client;
        const {url,publishableKey} = P.backend.supabase;
        if (!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(url) || !publishableKey.startsWith('sb_publishable_'))
            throw new Error('Isi Project URL dan Publishable Key di backend.js.');
        if (!window.supabase?.createClient) throw new Error('Supabase SDK gagal dimuat. Periksa koneksi internet.');
        client = window.supabase.createClient(url,publishableKey,{auth:{persistSession:false,autoRefreshToken:true,detectSessionInUrl:false},db:{schema:P.backend.database.schema}});
        return client;
    }
    P.supabase = Object.freeze({getClient,getTable:()=>getClient().from(P.backend.database.table),getAuth:()=>getClient().auth,getStorage:()=>getClient().storage.from(P.backend.storage.bucket)});
})();
