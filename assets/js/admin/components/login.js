import {el} from '../forms.js';
export function showLogin(app,login,notify){
    const form=el('form',null,{className:'login panel'});
    const email=el('input',null,{type:'email',required:true,autocomplete:'username'});
    const password=el('input',null,{type:'password',required:true,autocomplete:'current-password'});
    const submit=el('button','Masuk',{type:'submit'});
    const label=(text,input)=>{const node=el('label',text);node.append(input);return node;};
    form.append(el('h1','Personal Admin'),el('p','Masuk dengan akun administrator Supabase.'),label('Email',email),label('Password',password),submit,el('a','Kembali ke website',{href:'../'}));
    form.onsubmit=async e=>{e.preventDefault();submit.disabled=email.disabled=password.disabled=true;try{await login(email.value,password.value);}catch(error){notify(error.message||String(error));}finally{password.value='';submit.disabled=email.disabled=password.disabled=false;}};
    app.replaceChildren(form);
}
