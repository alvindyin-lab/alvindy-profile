/* 01. Shared validation */
(() => {
    const P=window.Portfolio;
    function https(value) {
        if (!value) return '';
        const u=new URL(value);
        if(u.protocol!=='https:'||u.username||u.password) throw new Error('URL harus HTTPS tanpa kredensial.');
        return value;
    }
    function media(value) {
        if (!value) return '';
        if(typeof value!=='string') throw new Error('Path media tidak valid.');
        if(value.startsWith('assets/')) {
            const decoded=decodeURIComponent(value);
            if(/[\\?#\x00-\x1f\x7f]/.test(decoded)||/%(?:2e|2f|5c|25)/i.test(value)||decoded.split('/').some(s=>!s||s==='.'||s==='..')) throw new Error('Path media tidak valid.');
            return value;
        }
        return https(value);
    }
    P.utils=Object.freeze({https,media});
})();
