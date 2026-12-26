import {el} from '../forms.js';
export function renderSecurity(body,changePassword,notify){
    const form=el('form',null,{className:'panel'});
    const fields=['Password saat ini','Password baru','Konfirmasi password baru'].map((name,i)=>{const label=el('label',name),input=el('input',null,{type:'password',required:true,autocomplete:i?'new-password':'current-password'});label.append(input);form.append(label);return input;});
    const submit=el('button','Ubah password',{type:'submit'});
    form.prepend(el('h2','Ubah password'));
    form.append(submit);
    form.onsubmit=async e=>{e.preventDefault();if(fields[1].value!==fields[2].value){notify('Konfirmasi password tidak sama.');return;}try{await changePassword(fields[0].value,fields[1].value);notify('Password berhasil diubah.');}catch(error){notify(error.message||String(error));}finally{fields.forEach(f=>f.value='');}};
    body.append(el('p','Supabase Auth · RLS · Sesi dalam memori · Kunci otomatis setelah 15 menit tidak aktif.'),form);
}
