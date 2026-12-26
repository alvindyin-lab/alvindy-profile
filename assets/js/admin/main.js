import {groups,menus} from './schema.js';
import {el,button,renderGroups} from './forms.js';
import * as auth from '../services/auth.js';
import * as storage from '../services/storage.js';
import {showLogin} from './components/login.js';
import {renderSecurity} from './components/security.js';
import {renderDashboard} from './components/dashboard.js';
const P=window.Portfolio,app=document.querySelector('#app'),status=document.querySelector('#status');
let draft=null,revision=null,baseline='',menu='Dashboard',tab='',busy=false,lastActivity=Date.now();
const notify=t=>status.textContent=String(t??'');
const changed=()=>draft!==null&&JSON.stringify(draft)!==baseline;
function fail(e){notify(e.message||String(e));}
async function guarded(fn){
    if(busy) return;
    busy=true;
    const controls=[...app.querySelectorAll('button,input,textarea,select')].map(n=>[n,n.disabled]);
    controls.forEach(([n])=>n.disabled=true);
    try{return await fn();}finally{busy=false;controls.forEach(([n,disabled])=>n.disabled=disabled);}
}
function login(){showLogin(app,async(email,password)=>{
    const result=await auth.login(email,password);
    draft=result.content;revision=result.revision;baseline=JSON.stringify(draft);menu='Dashboard';tab='';lastActivity=Date.now();notify('Login berhasil.');render();
},notify);}
async function lock(message){
    if(busy||!draft)return;
    await guarded(async()=>{try{await auth.logout();}catch(e){message+=' Logout server gagal; muat ulang halaman.';}finally{draft=null;revision=null;baseline='';storage.clear();notify(message);login();}});
}
async function logout(){if(!busy&&confirm(changed()?'Keluar? Draft belum dipublikasikan akan hilang.':'Keluar dari Admin Dashboard?')) await lock('Anda telah keluar.');}
async function publish(){
    if(busy||!auth.isAuthenticated()||!changed()) {if(!busy)notify('Tidak ada perubahan untuk dipublikasikan.');return;}
    if(!confirm('Publikasikan seluruh draft? Media yang diunggah akan menjadi publik.'))return;
    let committed=false;
    try{await guarded(async()=>{
        const snapshot=structuredClone(draft);P.content.validate(snapshot);
        notify('Mengunggah media dan memublikasikan konten...');
        await storage.uploadReferenced(snapshot);
        await P.content.publish(snapshot,revision);committed=true;
        baseline=JSON.stringify(snapshot);storage.clear();
        const result=await P.content.load();draft=result.content;revision=result.revision;baseline=JSON.stringify(draft);
        notify('Publikasi berhasil. Muat ulang website publik.');
    });}catch(e){if(committed){await lock('Publikasi berhasil, tetapi pemuatan ulang gagal. Silakan login kembali.');return;}fail(e);}render();
}
function render(){
    if(!draft||busy)return;
    const header=el('header',null,{className:'top'}),shell=el('div',null,{className:'shell'}),side=el('nav'),body=el('article');
    header.append(el('strong','Personal Admin'),button('Publikasikan',publish),button('Keluar',logout));
    for(const m of Object.keys(menus)){const b=button(m,()=>{menu=m;tab=menus[m][0]||'';render();});b.className=m===menu?'active':'';side.append(b);}
    body.append(el('h1',menu));
    if(menu==='Dashboard')renderDashboard(body,draft,changed());
    else if(menu==='Keamanan')renderSecurity(body,(a,b)=>guarded(()=>auth.changePassword(a,b)),notify);
    else{const tabs=el('div',null,{className:'row tabs'});for(const t of menus[menu]){const b=button(t,()=>{tab=t;render();});b.className=t===tab?'active':'';tabs.append(b);}body.append(tabs);renderGroups(body,groups[tab],draft,render,file=>{if(busy||!auth.isAuthenticated())throw new Error('Sesi tidak aktif.');return storage.stage(file);},notify);}
    shell.append(side,body);app.replaceChildren(header,shell);
}
function checkSession(){if(draft&&!busy&&Date.now()-lastActivity>=P.backend.security.sessionTimeout)lock('Sesi terkunci. Draft yang belum dipublikasikan dihapus.');}
for(const event of ['pointerdown','keydown','input'])document.addEventListener(event,e=>{if(!draft||!e.isTrusted)return;if(Date.now()-lastActivity>=P.backend.security.sessionTimeout){checkSession();return;}lastActivity=Date.now();},true);
setInterval(checkSession,1000);window.addEventListener('focus',checkSession);document.addEventListener('visibilitychange',checkSession);
window.addEventListener('beforeunload',e=>{if(changed()||busy){e.preventDefault();e.returnValue='';}});
login();
