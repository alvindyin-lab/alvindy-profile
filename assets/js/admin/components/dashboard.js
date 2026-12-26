import {el} from '../forms.js';
export function renderDashboard(body,draft,changed){
    const panel=el('section',null,{className:'panel'});
    panel.append(el('h2','Ringkasan Portfolio'),el('p',`${draft.experience.length} pengalaman · ${draft.projects.length} proyek · ${draft.awards.length} prestasi`),el('h2','Status Publikasi'),el('p',changed?'Terdapat perubahan yang belum dipublikasikan.':'Tidak ada perubahan draft.'),el('p','Draft berada dalam memori hingga Anda memilih Publikasikan.'),el('a','Buka website publik',{href:'../',target:'_blank',rel:'noopener noreferrer'}));body.append(panel);
}
