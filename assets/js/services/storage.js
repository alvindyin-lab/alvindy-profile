/* 01. Stage files in memory; upload only during publication */
const P=window.Portfolio;
const pending=new Map();
export function stage(file){
    const cfg=P.backend.storage, ext=cfg.allowedMimeTypes[file.type];
    if(!ext||!file.size||file.size>cfg.maxFileSize) throw new Error('Gunakan JPG, PNG, WebP atau PDF maksimal 10 MB.');
    const path=`${ext==='pdf'?'documents':'images'}/${crypto.randomUUID()}.${ext}`;
    const url=P.supabase.getStorage().getPublicUrl(path).data.publicUrl;
    pending.set(url,{path,file,uploaded:false});
    return url;
}
export async function uploadReferenced(data){
    const strings=new Set();
    function visit(v){if(typeof v==='string') strings.add(v);else if(v&&typeof v==='object') Object.values(v).forEach(visit);}
    visit(data);
    for(const [url,item] of pending){
        if(!strings.has(url)||item.uploaded) continue;
        const {error}=await P.supabase.getStorage().upload(item.path,item.file,{contentType:item.file.type,upsert:false});
        if(error) throw error;
        item.uploaded=true;
    }
}
export function clear(){pending.clear();}
