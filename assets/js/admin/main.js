import {groups,menus} from './schema.js';
import {el,button,renderGroups} from './forms.js';
const P=window.Portfolio, app=document.querySelector('#app'), status=document.querySelector('#status');
const notify=t=>status.textContent=t;
import * as github from '../services/github.js';
let draft,menu='Dashboard',tab='',busy=false;
function fail(e){notify(e.message||String(e));}
import * as auth from '../services/auth.js';
import {showLogin} from './components/login.js';
import {renderSecurity} from './components/security.js';
let lastActivity=Date.now();
function login(){showLogin(app,notify,data=>{draft=data;menu='Dashboard';lastActivity=Date.now();notify('Login berhasil.');render();});}
function lock(message){auth.logout();draft=null;notify(message);login();}
function logout(){if(busy||!confirm('Keluar? Draft yang belum dipublikasikan akan hilang.'))return;lock('Anda telah keluar.');}
async function resetCredential(){if(busy||!confirm('Hapus credential lokal dan draft? Token diperlukan kembali.'))return;try{await auth.reset();lock('Credential lokal dihapus.');}catch(e){fail(e);}}
for(const event of ['pointerdown','keydown','input'])document.addEventListener(event,()=>{if(draft)lastActivity=Date.now();});
setInterval(()=>{if(draft&&!busy&&Date.now()-lastActivity>=15*60*1000)lock('Sesi terkunci karena tidak aktif. Draft belum dipublikasikan dihapus.');},1000);
function validate(){const media=v=>{if(!v)return;if(/^assets\/[a-zA-Z0-9 _./%()–-]+$/.test(v)&&!v.split('/').includes('..')&&!/%(?:2e|2f|5c)/i.test(v))return;const u=new URL(v);if(u.protocol!=='https:'||u.username||u.password)throw new Error('Gunakan path assets/ atau URL HTTPS.');};if(draft.identity.linkedin&&new URL(draft.identity.linkedin).protocol!=='https:')throw new Error('LinkedIn harus HTTPS.');for(const v of [draft.identity.photo,draft.identity.cv,...draft.awards.flatMap(x=>x.images),...draft.certification.images,...draft.certification.documents.map(x=>x.src)])media(v);if(!draft.identity.name.trim())throw new Error('Nama wajib diisi.');}
async function publish(){if(busy||!confirm('Publikasikan seluruh draft dan media ke repository publik?'))return;busy=true;const controls=[...app.querySelectorAll('button,input,textarea,select')];controls.forEach(x=>x.disabled=true);try{validate();const sha=await github.publish(draft);notify('Commit berhasil: '+sha.slice(0,8)+'. Tunggu deployment GitHub Pages.');}catch(e){fail(e);}finally{busy=false;controls.forEach(x=>x.disabled=false);}}
function render(){app.replaceChildren();const header=el('header',null,{className:'top'});header.append(el('strong','Personal Admin'),button('Publikasikan',publish),button('Keluar',logout));const shell=el('div',null,{className:'shell'}),side=el('nav'),body=el('article');for(const m of Object.keys(menus)){const b=button(m,()=>{menu=m;tab=menus[m][0]||'';render();});b.className=m===menu?'active':'';side.append(b);}shell.append(side,body);app.append(header,shell);body.append(el('h1',menu));if(menu==='Dashboard'){body.append(el('p',`${draft.experience.length} pengalaman · ${draft.projects.length} proyek · ${draft.awards.length} prestasi`),el('p','Perubahan disimpan sebagai draft dalam sesi ini sampai Anda memilih Publikasikan.'),el('a','Buka website publik',{href:'../',target:'_blank',rel:'noopener'}));return;}if(menu==='Keamanan'){renderSecurity(body,notify,resetCredential);return;}const tabs=el('div',null,{className:'row tabs'});for(const t of menus[menu]){const b=button(t,()=>{tab=t;render();});b.className=t===tab?'active':'';tabs.append(b);}body.append(tabs);renderGroups(body,groups[tab],draft,render,github.stage,notify);}
window.addEventListener('beforeunload',e=>{if(draft){e.preventDefault();e.returnValue='';}});
login();
