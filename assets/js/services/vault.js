const cfg=window.Portfolio.backend, name=`portfolio-vault:${cfg.owner}/${cfg.repo}`;
async function access(mode,operation){const db=await new Promise((resolve,reject)=>{const r=indexedDB.open(name,1);r.onupgradeneeded=()=>r.result.createObjectStore('credentials');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});try{return await new Promise((resolve,reject)=>{const tx=db.transaction('credentials',mode),r=operation(tx.objectStore('credentials'));tx.oncomplete=()=>resolve(r.result);tx.onabort=tx.onerror=()=>reject(tx.error||r.error);});}finally{db.close();}}
export const read=()=>access('readonly',s=>s.get('admin'));
export const save=value=>access('readwrite',s=>s.put(value,'admin'));
export const clear=()=>access('readwrite',s=>s.delete('admin'));
