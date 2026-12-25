(() => {
 const P=window.Portfolio;
 const groups=Object.freeze({profile:['identity','profile'],education:['educationInfo','education'],skills:['skills'],experience:['experience'],awards:['awards'],certifications:['certification','cert'],projects:['projects'],settings:['website','stats','navigation']});
 const paths=Object.keys(groups).map(k=>`assets/data/${k}.json`);
 function split(data){return Object.fromEntries(Object.entries(groups).map(([k,keys])=>[`assets/data/${k}.json`,Object.fromEntries(keys.map(key=>[key,data[key]]))]));}
 function merge(parts){const result={};for(const [k,keys] of Object.entries(groups)){const part=parts[`assets/data/${k}.json`];for(const key of keys){if(!part||!Object.hasOwn(part,key))throw new Error('Data tidak lengkap: '+key);result[key]=part[key];}}return result;}
 async function loadPublic(){const entries=await Promise.all(paths.map(async path=>{const r=await fetch(path,{cache:'no-cache'});if(!r.ok)throw new Error('Gagal membaca '+path);return [path,await r.json()];}));return merge(Object.fromEntries(entries));}
 P.content={paths,split,merge,loadPublic};
})();
