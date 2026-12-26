/* 01. Content mapping and validation */
(() => {
    const P=window.Portfolio;
    const groups=Object.freeze({profile:['identity','profile'],education:['educationInfo','education'],skills:['skills'],experience:['experience'],awards:['awards'],certifications:['certification','cert'],projects:['projects'],settings:['website','stats','navigation']});
    function split(data) {
        return Object.entries(groups).map(([section,keys])=>({section,data:Object.fromEntries(keys.map(key=>[key,data[key]]))}));
    }
    function merge(rows) {
        const result={};
        for(const [section,keys] of Object.entries(groups)) {
            const part=rows.find(row=>row.section===section)?.data;
            for(const key of keys) {
                if(!part||!Object.hasOwn(part,key)) throw new Error('Data tidak lengkap: '+key);
                result[key]=part[key];
            }
        }
        return result;
    }
    function validate(data) {
        if(typeof data.identity?.name!=='string'||!data.identity.name.trim()) throw new Error('Nama wajib diisi.');
        P.utils.https(data.identity.linkedin);
        for(const v of [data.identity.photo,data.identity.cv,...data.awards.flatMap(x=>x.images||[]),...(data.certification.images||[]),...(data.certification.documents||[]).map(x=>x.src)]) P.utils.media(v);
        for(const [key] of data.navigation) if(!/^[a-z][a-z0-9-]*$/.test(key)) throw new Error('ID navigasi tidak valid.');
        return data;
    }
    /* 02. Database access */
    async function load() {
        const {data,error}=await P.supabase.getTable().select('section,data,updated_at').order('section');
        if(error) throw error;
        return {content:validate(merge(data)),revision:Object.fromEntries(data.map(r=>[r.section,r.updated_at]))};
    }
    async function loadPublic(){return (await load()).content;}
    async function publish(data,revision){
        validate(data);
        const {error}=await P.supabase.getClient().rpc('publish_portfolio',{p_rows:split(data),p_revision:revision});
        if(error) throw error;
    }
    P.content=Object.freeze({split,merge,validate,load,loadPublic,publish});
})();
